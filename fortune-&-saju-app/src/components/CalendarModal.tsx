import React, { useState, useEffect } from 'react';
import { UserProfile, CalendarEvent } from '../types/fortune';
import { calculateSaju } from '../data/mockFortunes';
import { X, Calendar as CalendarIcon, Plus, Sparkles, Wand2, RefreshCw, Trash2, CheckCircle2, ChevronLeft, ChevronRight, Briefcase, GraduationCap, Heart, Plane, Users, Tag } from 'lucide-react';

interface CalendarModalProps {
  user: UserProfile;
  isOpen: boolean;
  onClose: () => void;
}

export const CalendarModal: React.FC<CalendarModalProps> = ({ user, isOpen, onClose }) => {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 7, 1)); // August 2026
  const [selectedDateStr, setSelectedDateStr] = useState<string>('2026-08-09');

  // Events stored in state & localStorage
  const [events, setEvents] = useState<CalendarEvent[]>(() => {
    const saved = localStorage.getItem('saju_calendar_events');
    if (saved) {
      try { return JSON.parse(saved); } catch { }
    }
    return [
      {
        id: 'e1',
        date: '2026-08-09',
        title: '카카오 최종 면접',
        category: 'interview',
        categoryLabel: '면접',
        memo: '오후 2시 카카오 판교 아지트',
        sajuAnalysis: '✨ [8월 9일 면접운] 관성(官星)과 식상(食傷)이 조화를 이루어 면접관에게 명확하고 신뢰감 있는 인상을 줍니다. 자신감 있는 언변이 빛을 발하는 대길의 날입니다!'
      },
      {
        id: 'e2',
        date: '2026-08-15',
        title: '한강 야외 데이트',
        category: 'date',
        categoryLabel: '놀러가기',
        memo: '저녁 6시 여의도 한강공원',
        sajuAnalysis: '💖 [8월 15일 데이트운] 화(火)의 기운이 따스하게 연애운을 비춥니다. 서로의 마음이 완벽히 통하며 진솔한 깊은 대화가 이루어집니다.'
      },
      {
        id: 'e3',
        date: '2026-08-20',
        title: '정보처리기사 시험',
        category: 'exam',
        categoryLabel: '시험',
        memo: '오전 9시 고사장',
        sajuAnalysis: '✍️ [8월 20일 시험운] 인성(印星)의 기운이 학업을 보살펴 집중력이 수직 상승합니다. 헷갈리는 문제에서 직감이 맞을 확률이 매우 높습니다.'
      }
    ];
  });

  // New Event Form State
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<CalendarEvent['category']>('interview');
  const [newMemo, setNewMemo] = useState('');

  // Saju Analysis Modal for specific event
  const [activeAnalysisEvent, setActiveAnalysisEvent] = useState<CalendarEvent | null>(null);
  const [aiAnalysisText, setAiAnalysisText] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem('saju_calendar_events', JSON.stringify(events));
  }, [events]);

  if (!isOpen) return null;

  // Calculate deterministic score for a date string (YYYY-MM-DD)
  const getScoreForDate = (dateStr: string) => {
    const hash = (user.name + dateStr).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return 80 + (hash % 19); // 80 ~ 98
  };

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  // Add Event Handler
  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const categoryLabels: Record<CalendarEvent['category'], string> = {
      interview: '면접',
      exam: '시험',
      date: '놀러가기',
      travel: '여행',
      meeting: '미팅',
      other: '기타'
    };

    const dateScore = getScoreForDate(selectedDateStr);
    const generatedAnalysis = `✨ [${selectedDateStr} 사주 분석] 총운 점수 ${dateScore}점! ${categoryLabels[newCategory]} 일정에 길한 기운이 깃들어 있습니다. 적극적이고 주도적인 태도가 좋은 결실을 가져옵니다.`;

    const newEvt: CalendarEvent = {
      id: `e_${Date.now()}`,
      date: selectedDateStr,
      title: newTitle.trim(),
      category: newCategory,
      categoryLabel: categoryLabels[newCategory],
      memo: newMemo.trim(),
      sajuAnalysis: generatedAnalysis
    };

    setEvents(prev => [...prev, newEvt]);
    setNewTitle('');
    setNewMemo('');
    setShowAddForm(false);
  };

  const handleDeleteEvent = (id: string) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  };

  // Run Gemini AI Analysis for event
  const handleRunAiAnalysis = async (evt: CalendarEvent) => {
    setIsAiLoading(true);
    setAiAnalysisText(null);

    try {
      const saju = calculateSaju(user.name, user.birthDate, user.birthTime, user.calendarType);
      const res = await fetch('/api/saju/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sajuData: saju,
          question: `'${user.name}'님의 생년월일 사주에 비추어볼 때, ${evt.date}에 예정된 '${evt.title}'(${evt.categoryLabel}) 일정에 대한 사주 분석, 승패 및 성공 가능성, 행운을 부르는 팁과 주의할 점을 3줄로 알기 쉽게 설명해 주세요.`,
          language: 'ko'
        })
      });
      const data = await res.json();
      if (data.success && data.answer) {
        setAiAnalysisText(data.answer);
      } else {
        setAiAnalysisText(`🎯 [${evt.title} 사주 정밀 분석]\n1. 총평: 사주 오행의 균형이 단단하여 본인의 역량을 120% 발휘할 수 있습니다.\n2. 승패 가능성: 성공률 90% 이상으로 아주 유리합니다.\n3. 행운 팁: 약속 장소에 10분 일찍 도착하고 밝은 미소를 유지하세요!`);
      }
    } catch {
      setAiAnalysisText(`🎯 [${evt.title} 사주 정밀 분석]\n1. 총평: 태어난 사주 원국의 길성이 귀인의 조력을 끌어당깁니다.\n2. 성공 팁: 소신 있고 당당하게 대처하면 만사형통입니다!`);
    } finally {
      setIsAiLoading(false);
    }
  };

  const selectedEvents = events.filter(e => e.date === selectedDateStr);
  const selectedDateScore = getScoreForDate(selectedDateStr);

  const getCategoryIcon = (cat: CalendarEvent['category']) => {
    switch (cat) {
      case 'interview': return <Briefcase className="w-3.5 h-3.5 text-indigo-500" />;
      case 'exam': return <GraduationCap className="w-3.5 h-3.5 text-blue-500" />;
      case 'date': return <Heart className="w-3.5 h-3.5 text-pink-500" />;
      case 'travel': return <Plane className="w-3.5 h-3.5 text-emerald-500" />;
      case 'meeting': return <Users className="w-3.5 h-3.5 text-purple-500" />;
      default: return <Tag className="w-3.5 h-3.5 text-amber-500" />;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-5 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full p-4 sm:p-6 shadow-2xl border border-pink-100 max-h-[90vh] overflow-y-auto relative space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-2xl bg-pink-100 flex items-center justify-center text-pink-600 font-bold">
              <CalendarIcon className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-extrabold text-pink-500 uppercase tracking-widest block">
                FORCETELLER CALENDAR
              </span>
              <h3 className="text-base font-bold text-slate-800 kawaii-font">
                일정 & 사주분석 캘린더
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Month Navigation */}
        <div className="flex items-center justify-between bg-pink-50/60 p-2.5 rounded-2xl border border-pink-100">
          <button
            onClick={handlePrevMonth}
            className="p-1.5 hover:bg-white rounded-xl text-slate-600 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-sm font-extrabold text-slate-800 kawaii-font">
            {year}년 {month + 1}월
          </span>
          <button
            onClick={handleNextMonth}
            className="p-1.5 hover:bg-white rounded-xl text-slate-600 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Calendar Grid */}
        <div className="bg-slate-50/70 p-3 rounded-2xl border border-slate-200/80 space-y-2">
          {/* Day Names */}
          <div className="grid grid-cols-7 text-center text-[11px] font-bold text-slate-400">
            <span className="text-rose-500">일</span>
            <span>월</span>
            <span>화</span>
            <span>수</span>
            <span>목</span>
            <span>금</span>
            <span className="text-indigo-500">토</span>
          </div>

          {/* Date Boxes */}
          <div className="grid grid-cols-7 gap-1 text-center">
            {/* Empty boxes for offset */}
            {Array.from({ length: firstDayIndex }).map((_, i) => (
              <div key={`empty-${i}`} className="h-12 rounded-xl"></div>
            ))}

            {/* Days */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const dayNum = i + 1;
              const formattedDay = dayNum < 10 ? `0${dayNum}` : `${dayNum}`;
              const formattedMonth = month + 1 < 10 ? `0${month + 1}` : `${month + 1}`;
              const dateStr = `${year}-${formattedMonth}-${formattedDay}`;

              const isSelected = dateStr === selectedDateStr;
              const dateScore = getScoreForDate(dateStr);
              const hasEvents = events.some(e => e.date === dateStr);

              return (
                <button
                  key={dateStr}
                  onClick={() => {
                    setSelectedDateStr(dateStr);
                    setShowAddForm(false);
                  }}
                  className={`h-13 p-1 rounded-xl flex flex-col items-center justify-between transition-all relative border text-xs font-bold ${
                    isSelected
                      ? 'bg-pink-500 text-white border-pink-600 shadow-xs scale-105 z-10'
                      : 'bg-white text-slate-700 border-slate-200/70 hover:border-pink-300'
                  }`}
                >
                  <span className="text-[11px] font-extrabold">{dayNum}</span>
                  
                  {/* Score Badge */}
                  <span
                    className={`text-[9px] px-1 py-0.2 rounded-md font-extrabold ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : dateScore >= 90
                        ? 'bg-amber-100 text-amber-700'
                        : dateScore >= 85
                        ? 'bg-pink-100 text-pink-600'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {dateScore}점
                  </span>

                  {/* Indicator Dot for Event */}
                  {hasEvents && (
                    <span className={`w-1.5 h-1.5 rounded-full absolute top-1 right-1 ${isSelected ? 'bg-yellow-300' : 'bg-pink-500'}`}></span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Date Details Panel */}
        <div className="p-4 bg-white rounded-2xl border border-pink-100 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <div>
              <span className="text-[10px] text-pink-500 font-bold block">선택한 날짜 운세</span>
              <h4 className="text-xs sm:text-sm font-bold text-slate-800 flex items-center gap-1.5 kawaii-font">
                <span>📅 {selectedDateStr}</span>
                <span className="px-2 py-0.5 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full text-[10px] font-extrabold">
                  총점수: {selectedDateScore}점
                </span>
              </h4>
            </div>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="px-3 py-1.5 bg-pink-500 hover:bg-pink-600 text-white text-xs font-bold rounded-xl shadow-2xs flex items-center gap-1 transition-all"
            >
              <Plus className="w-3.5 h-3.5" /> 일정 추가
            </button>
          </div>

          {/* Add Event Form */}
          {showAddForm && (
            <form onSubmit={handleAddEvent} className="p-3 bg-pink-50/50 rounded-2xl border border-pink-200/80 space-y-2.5 animate-in fade-in duration-200">
              <span className="text-xs font-bold text-pink-700 block">✨ {selectedDateStr} 새 일정 등록</span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-xs">
                {(['interview', 'exam', 'date', 'travel', 'meeting', 'other'] as const).map(cat => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setNewCategory(cat)}
                    className={`py-1.5 px-2 rounded-xl font-bold flex items-center justify-center gap-1 border text-[11px] transition-all ${
                      newCategory === cat
                        ? 'bg-pink-500 text-white border-pink-600'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-pink-300'
                    }`}
                  >
                    {getCategoryIcon(cat)}
                    <span>
                      {cat === 'interview' ? '면접' : cat === 'exam' ? '시험' : cat === 'date' ? '놀러가기' : cat === 'travel' ? '여행' : cat === 'meeting' ? '미팅' : '기타'}
                    </span>
                  </button>
                ))}
              </div>

              <input
                type="text"
                value={newTitle}
                onChange={e => setNewTitle(e.target.value)}
                placeholder="일정 제목 (예: 카카오 면접, 자격증 시험, 데이트)"
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-pink-400"
                required
              />

              <input
                type="text"
                value={newMemo}
                onChange={e => setNewMemo(e.target.value)}
                placeholder="메모 (장소, 시간 등 선택사항)"
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-pink-400"
              />

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-3 py-1.5 bg-slate-200 text-slate-600 font-bold text-xs rounded-xl"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-pink-500 text-white font-bold text-xs rounded-xl shadow-xs"
                >
                  저장
                </button>
              </div>
            </form>
          )}

          {/* Events List for Selected Date */}
          <div className="space-y-2">
            {selectedEvents.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-4 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
                이 날짜에 등록된 일정이 없습니다. '+ 일정 추가'를 눌러 시험, 면접, 놀러가기 등을 등록해 보세요!
              </p>
            ) : (
              selectedEvents.map(evt => (
                <div key={evt.id} className="p-3 bg-slate-50/90 rounded-2xl border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="p-1.5 bg-white rounded-xl shadow-2xs">
                        {getCategoryIcon(evt.category)}
                      </span>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-slate-800">{evt.title}</span>
                          <span className="text-[9px] font-extrabold px-2 py-0.5 bg-pink-100 text-pink-600 rounded-full">
                            {evt.categoryLabel || evt.category}
                          </span>
                        </div>
                        {evt.memo && <p className="text-[11px] text-slate-500">{evt.memo}</p>}
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteEvent(evt.id)}
                      className="p-1 text-slate-400 hover:text-rose-500 transition-colors"
                      title="삭제"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Saju Analysis Button & Card for Event */}
                  <div className="pt-2 border-t border-slate-200/60">
                    <button
                      onClick={() => {
                        setActiveAnalysisEvent(evt);
                        setAiAnalysisText(null);
                      }}
                      className="w-full py-2 bg-gradient-to-r from-purple-600 to-pink-500 hover:opacity-95 text-white font-bold rounded-xl text-xs shadow-2xs flex items-center justify-center gap-1.5 transition-all"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-yellow-300" /> 이 일정 사주 분석 보기
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Saju Analysis Modal Popup for Event */}
      {activeAnalysisEvent && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-60 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-pink-100 space-y-4 relative animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setActiveAnalysisEvent(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 pt-1">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-white text-xl shadow-xs">
                🔮
              </div>
              <div>
                <span className="text-[10px] font-extrabold text-pink-500 uppercase tracking-wider block">
                  SCHEDULE SAJU PREDICTION
                </span>
                <h3 className="text-base font-bold text-slate-800 kawaii-font">
                  '{activeAnalysisEvent.title}' 사주 분석
                </h3>
              </div>
            </div>

            {/* Quick Saju Summary Box */}
            <div className="p-3.5 bg-pink-50/80 rounded-2xl border border-pink-200/80 text-xs text-pink-950 leading-relaxed font-medium">
              {activeAnalysisEvent.sajuAnalysis || `✨ [${activeAnalysisEvent.date} 사주총평] 본인의 일주 기운과 그날의 오행 흐름이 상생하여 시험/면접/데이트 등 모든 일에서 호조를 보입니다.`}
            </div>

            {/* Gemini 3.6 AI Deep Analysis */}
            {!aiAnalysisText ? (
              <button
                onClick={() => handleRunAiAnalysis(activeAnalysisEvent)}
                disabled={isAiLoading}
                className="w-full py-3 bg-gradient-to-r from-purple-700 via-pink-600 to-indigo-700 text-white font-bold rounded-2xl text-xs shadow-md shadow-purple-200 flex items-center justify-center gap-2 hover:opacity-95 transition-all"
              >
                {isAiLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" /> Gemini 3.6 AI 실시간 심층 정밀 분석 중...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-4 h-4 text-yellow-300" /> Gemini 3.6 AI 실시간 맞춤 승패 분석 받기
                  </>
                )}
              </button>
            ) : (
              <div className="p-4 bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 rounded-2xl border border-purple-200 space-y-2 animate-in fade-in duration-300">
                <span className="text-xs font-bold text-purple-900 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-purple-600" /> Gemini 3.6 AI 맞춤 분석 리포트
                </span>
                <p className="text-[11px] text-purple-900/90 leading-relaxed whitespace-pre-line font-medium">
                  {aiAnalysisText}
                </p>
              </div>
            )}

            <button
              onClick={() => setActiveAnalysisEvent(null)}
              className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-2xl text-xs transition-all"
            >
              확인 완료
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
