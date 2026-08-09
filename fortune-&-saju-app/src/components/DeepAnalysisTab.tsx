import React, { useState, useEffect } from 'react';
import { UserProfile } from '../types/fortune';
import {
  SajuCalculationResult,
  BirthInfo,
  ReadingType
} from '../types/saju';
import {
  Sparkles,
  Send,
  Bot,
  RefreshCw,
  Globe,
  Heart,
  DollarSign,
  Briefcase,
  Calendar as CalendarIcon,
  User,
  ShieldAlert,
  Flame,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';

interface DeepAnalysisTabProps {
  user: UserProfile;
}

export const DeepAnalysisTab: React.FC<DeepAnalysisTabProps> = ({ user }) => {
  const [language, setLanguage] = useState<'ko' | 'ja'>('ko');
  const [sajuResult, setSajuResult] = useState<SajuCalculationResult | null>(null);
  const [isCalculating, setIsCalculating] = useState<boolean>(true);
  const [calcError, setCalcError] = useState<string | null>(null);

  // Selected AI Reading
  const [activeReadingType, setActiveReadingType] = useState<ReadingType>('personality');
  const [readingContent, setReadingContent] = useState<string>('');
  const [isReadingLoading, setIsReadingLoading] = useState<boolean>(false);

  // Q&A AI Chat
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiHistory, setAiHistory] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Calculate Saju from Server API on load or profile change
  useEffect(() => {
    fetchSajuCalculation();
  }, [user]);

  const fetchSajuCalculation = async () => {
    setIsCalculating(true);
    setCalcError(null);

    const birthInfo: BirthInfo = {
      date: user.birthDate || '1998-05-18',
      time: user.birthTime || '14:30',
      calendar: user.calendarType || 'solar',
      isLeapMonth: false,
      timezone: language === 'ja' ? 'Asia/Tokyo' : 'Asia/Seoul',
      gender: user.gender || 'female',
      name: user.name || '미코'
    };

    try {
      const response = await fetch('/api/saju/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(birthInfo)
      });

      const data = await response.json();
      if (data.success) {
        setSajuResult(data.saju);
        // Automatically fetch basic personality reading
        fetchAiReading(data.saju, activeReadingType, language);
        setAiHistory([
          {
            sender: 'ai',
            text: language === 'ja'
              ? `${user.name}様、こんにちは！決定論的四柱推命エンジンで算出された鑑定結果です。気になることがあればお気軽に質問してください！`
              : `안녕하세요 ${user.name}님! 검증된 만세력 엔진으로 정밀 계산된 사주 원국입니다. 사주나 운세에 대해 궁금한 점을 물어보세요!`
          }
        ]);
      } else {
        setCalcError(data.error || '사주 계산 중 오류가 발생했습니다.');
      }
    } catch (err: any) {
      console.error(err);
      setCalcError('서버 연결 실패');
    } finally {
      setIsCalculating(false);
    }
  };

  const fetchAiReading = async (
    saju: SajuCalculationResult,
    type: ReadingType,
    lang: 'ko' | 'ja'
  ) => {
    setIsReadingLoading(true);
    try {
      const response = await fetch('/api/saju/reading', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          calculationHash: saju.calculationHash,
          readingType: type,
          language: lang,
          sajuData: saju
        })
      });

      const data = await response.json();
      if (data.success) {
        setReadingContent(data.content);
      } else {
        setReadingContent(data.content || 'AI 해석을 불러오는 데 실패했습니다.');
      }
    } catch (err: any) {
      setReadingContent('서버 응답 오류: Gemini AI 해석 요청에 실패했습니다.');
    } finally {
      setIsReadingLoading(false);
    }
  };

  const handleSelectReadingType = (type: ReadingType) => {
    setActiveReadingType(type);
    if (sajuResult) {
      fetchAiReading(sajuResult, type, language);
    }
  };

  const handleLanguageToggle = (lang: 'ko' | 'ja') => {
    setLanguage(lang);
    if (sajuResult) {
      fetchAiReading(sajuResult, activeReadingType, lang);
    }
  };

  const handleAskAi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuestion.trim() || isAiLoading || !sajuResult) return;

    const qText = aiQuestion;
    setAiQuestion('');
    setAiHistory(prev => [...prev, { sender: 'user', text: qText }]);
    setIsAiLoading(true);

    try {
      const response = await fetch('/api/saju/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sajuData: sajuResult,
          question: qText,
          language
        })
      });

      const data = await response.json();
      if (data.success) {
        setAiHistory(prev => [...prev, { sender: 'ai', text: data.answer }]);
      } else {
        setAiHistory(prev => [...prev, { sender: 'ai', text: '답변을 가져오는 중 오류가 발생했습니다.' }]);
      }
    } catch (err) {
      setAiHistory(prev => [...prev, { sender: 'ai', text: '네트워크 연결 오류' }]);
    } finally {
      setIsAiLoading(false);
    }
  };

  const isJa = language === 'ja';

  return (
    <div className="p-5 flex-1 bg-[#161828] text-white overflow-y-auto space-y-5">
      {/* Top Header & Language Selector */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="px-2 py-0.5 bg-pink-500/20 border border-pink-400/30 text-pink-300 text-[10px] font-bold rounded-full">
              DETERMINISTIC SAJU ENGINE
            </span>
          </div>
          <h2 className="text-lg font-bold kawaii-font text-white">
            {isJa ? '四柱推命 精密 鑑定' : '정통 사주팔자 원국 해설'}
          </h2>
        </div>

        {/* Lang Switch */}
        <div className="flex bg-[#24273F] p-1 rounded-xl border border-slate-700 text-xs">
          <button
            onClick={() => handleLanguageToggle('ko')}
            className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
              language === 'ko'
                ? 'bg-pink-500 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            🇰🇷 한국어
          </button>
          <button
            onClick={() => handleLanguageToggle('ja')}
            className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
              language === 'ja'
                ? 'bg-pink-500 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            🇯🇵 日本語
          </button>
        </div>
      </div>

      {/* Loading State */}
      {isCalculating && (
        <div className="bg-[#24273F] p-6 rounded-2xl border border-indigo-500/30 text-center space-y-3">
          <RefreshCw className="w-8 h-8 text-pink-400 animate-spin mx-auto" />
          <p className="text-xs font-bold text-indigo-200">
            {isJa ? '四柱原局を決定論的エンジンで計算中...' : '만세력 결정론적 엔진으로 사주 원국 계산 중...'}
          </p>
          <p className="text-[10px] text-slate-400">
            절기, 입춘 경계, 자시 및 60갑자를 정밀 측정하고 있습니다.
          </p>
        </div>
      )}

      {/* Error State */}
      {calcError && (
        <div className="bg-rose-950/80 p-4 rounded-2xl border border-rose-700/60 text-xs text-rose-200 text-center space-y-2">
          <p className="font-bold">⚠️ {calcError}</p>
          <button
            onClick={fetchSajuCalculation}
            className="px-3 py-1 bg-rose-800 hover:bg-rose-700 rounded-lg text-[11px] font-bold"
          >
            다시 시도
          </button>
        </div>
      )}

      {/* Saju Pillars & Elements Section */}
      {sajuResult && (
        <div className="space-y-4">
          {/* User Saju Banner */}
          <div className="bg-[#21243A] p-4 rounded-2xl border border-indigo-900/80 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-700/80 pb-2 text-xs">
              <div>
                <p className="font-bold text-indigo-200">
                  {user.name}님 ({user.birthDate} {user.calendarType === 'solar' ? '양력' : '음력'} {user.birthTime})
                </p>
                <p className="text-[10px] text-slate-400">
                  일간(日幹): <span className="text-pink-400 font-bold">{sajuResult.dayMaster.stem.character}({sajuResult.dayMaster.stem.korean})</span> - {sajuResult.dayMaster.element} 기운
                </p>
              </div>
              <span className="text-[10px] bg-indigo-950 text-indigo-300 px-2 py-1 rounded-full border border-indigo-800">
                Hash: {sajuResult.calculationHash.slice(0, 14)}...
              </span>
            </div>

            {/* Four Pillars Table */}
            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              {/* Hour Pillar */}
              <div className="bg-[#161828] p-2.5 rounded-xl border border-indigo-500/20">
                <span className="text-[9px] text-slate-400 block mb-1">時柱 (시주)</span>
                {sajuResult.pillars.hour ? (
                  <>
                    <p className="text-xs text-indigo-300 font-bold mb-0.5">
                      {sajuResult.pillars.hour.tenGodStem}
                    </p>
                    <p className="text-base font-black text-amber-300">
                      {sajuResult.pillars.hour.stem.character}
                    </p>
                    <p className="text-base font-black text-indigo-300">
                      {sajuResult.pillars.hour.branch.character}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      {sajuResult.pillars.hour.tenGodBranch}
                    </p>
                  </>
                ) : (
                  <p className="text-[10px] text-slate-500 py-3">시간 모름</p>
                )}
              </div>

              {/* Day Pillar */}
              <div className="bg-[#161828] p-2.5 rounded-xl border-2 border-pink-500/40 relative shadow-sm">
                <span className="text-[9px] text-pink-400 font-bold block mb-1">日柱 (일주-본인)</span>
                <p className="text-xs text-pink-300 font-bold mb-0.5">본인</p>
                <p className="text-base font-black text-pink-400">
                  {sajuResult.pillars.day.stem.character}
                </p>
                <p className="text-base font-black text-pink-300">
                  {sajuResult.pillars.day.branch.character}
                </p>
                <p className="text-[10px] text-pink-300 mt-0.5">
                  {sajuResult.pillars.day.tenGodBranch}
                </p>
              </div>

              {/* Month Pillar */}
              <div className="bg-[#161828] p-2.5 rounded-xl border border-indigo-500/20">
                <span className="text-[9px] text-slate-400 block mb-1">月柱 (월주)</span>
                <p className="text-xs text-emerald-300 font-bold mb-0.5">
                  {sajuResult.pillars.month.tenGodStem}
                </p>
                <p className="text-base font-black text-emerald-300">
                  {sajuResult.pillars.month.stem.character}
                </p>
                <p className="text-base font-black text-emerald-300">
                  {sajuResult.pillars.month.branch.character}
                </p>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  {sajuResult.pillars.month.tenGodBranch}
                </p>
              </div>

              {/* Year Pillar */}
              <div className="bg-[#161828] p-2.5 rounded-xl border border-indigo-500/20">
                <span className="text-[9px] text-slate-400 block mb-1">年柱 (년주)</span>
                <p className="text-xs text-purple-300 font-bold mb-0.5">
                  {sajuResult.pillars.year.tenGodStem}
                </p>
                <p className="text-base font-black text-purple-300">
                  {sajuResult.pillars.year.stem.character}
                </p>
                <p className="text-base font-black text-purple-300">
                  {sajuResult.pillars.year.branch.character}
                </p>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  {sajuResult.pillars.year.tenGodBranch}
                </p>
              </div>
            </div>

            {/* Five Elements Source Counts */}
            <div className="pt-2">
              <span className="text-[10px] text-slate-400 font-bold block mb-1.5">
                오행(五行) 분포 및 출처
              </span>
              <div className="grid grid-cols-5 gap-1.5 text-[10px] font-bold text-center">
                <div className="p-1.5 rounded-lg bg-emerald-950/80 border border-emerald-700/60 text-emerald-300">
                  木(목) {sajuResult.fiveElements.wood.count}개
                </div>
                <div className="p-1.5 rounded-lg bg-rose-950/80 border border-rose-700/60 text-rose-300">
                  火(화) {sajuResult.fiveElements.fire.count}개
                </div>
                <div className="p-1.5 rounded-lg bg-amber-950/80 border border-amber-700/60 text-amber-300">
                  土(토) {sajuResult.fiveElements.earth.count}개
                </div>
                <div className="p-1.5 rounded-lg bg-slate-800 border border-slate-600 text-slate-200">
                  金(금) {sajuResult.fiveElements.metal.count}개
                </div>
                <div className="p-1.5 rounded-lg bg-cyan-950/80 border border-cyan-700/60 text-cyan-300">
                  水(수) {sajuResult.fiveElements.water.count}개
                </div>
              </div>
            </div>

            {/* Relationships list if present */}
            {sajuResult.relationships.length > 0 && (
              <div className="p-2.5 bg-[#161828] rounded-xl border border-purple-500/30 text-[10px] space-y-1">
                <span className="font-bold text-purple-300 block">✨ 원국 내 특수 관계 (합/충/형/파/해)</span>
                {sajuResult.relationships.map((rel, idx) => (
                  <div key={idx} className="text-slate-300 flex items-center gap-1.5">
                    <span className="px-1.5 py-0.5 bg-purple-900 text-purple-200 rounded font-bold">
                      {rel.typeKorean}
                    </span>
                    <span>{rel.detail}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* AI Reading Type Selector */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-300 block">
              {isJa ? 'AI 鑑定 カテ:ゴリを選択' : '🔮 AI 심층 명리 해석 카테고리'}
            </span>
            <div className="grid grid-cols-3 gap-1.5 text-xs">
              <button
                onClick={() => handleSelectReadingType('personality')}
                className={`p-2.5 rounded-xl font-bold border transition-all flex items-center justify-center gap-1.5 ${
                  activeReadingType === 'personality'
                    ? 'bg-pink-500 border-pink-400 text-white shadow-md'
                    : 'bg-[#21243A] border-slate-700 text-slate-300 hover:border-pink-500/50'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                {isJa ? '基本性格' : '기본 성격'}
              </button>

              <button
                onClick={() => handleSelectReadingType('love')}
                className={`p-2.5 rounded-xl font-bold border transition-all flex items-center justify-center gap-1.5 ${
                  activeReadingType === 'love'
                    ? 'bg-pink-500 border-pink-400 text-white shadow-md'
                    : 'bg-[#21243A] border-slate-700 text-slate-300 hover:border-pink-500/50'
                }`}
              >
                <Heart className="w-3.5 h-3.5" />
                {isJa ? '恋愛運' : '연애/애정'}
              </button>

              <button
                onClick={() => handleSelectReadingType('money')}
                className={`p-2.5 rounded-xl font-bold border transition-all flex items-center justify-center gap-1.5 ${
                  activeReadingType === 'money'
                    ? 'bg-amber-600 border-amber-500 text-white shadow-md'
                    : 'bg-[#21243A] border-slate-700 text-slate-300 hover:border-amber-500/50'
                }`}
              >
                <DollarSign className="w-3.5 h-3.5" />
                {isJa ? '金運' : '재물/자산'}
              </button>

              <button
                onClick={() => handleSelectReadingType('career')}
                className={`p-2.5 rounded-xl font-bold border transition-all flex items-center justify-center gap-1.5 ${
                  activeReadingType === 'career'
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                    : 'bg-[#21243A] border-slate-700 text-slate-300 hover:border-indigo-500/50'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" />
                {isJa ? '仕事運' : '직업/적성'}
              </button>

              <button
                onClick={() => handleSelectReadingType('yearly')}
                className={`p-2.5 rounded-xl font-bold border transition-all flex items-center justify-center gap-1.5 ${
                  activeReadingType === 'yearly'
                    ? 'bg-purple-600 border-purple-500 text-white shadow-md'
                    : 'bg-[#21243A] border-slate-700 text-slate-300 hover:border-purple-500/50'
                }`}
              >
                <CalendarIcon className="w-3.5 h-3.5" />
                {isJa ? '2026年運' : '2026년 운세'}
              </button>

              <button
                onClick={() => handleSelectReadingType('compatibility')}
                className={`p-2.5 rounded-xl font-bold border transition-all flex items-center justify-center gap-1.5 ${
                  activeReadingType === 'compatibility'
                    ? 'bg-rose-600 border-rose-500 text-white shadow-md'
                    : 'bg-[#21243A] border-slate-700 text-slate-300 hover:border-rose-500/50'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                {isJa ? '相性' : '궁합 분석'}
              </button>
            </div>
          </div>

          {/* AI Report Output Display Box */}
          <div className="bg-[#21243A] p-5 rounded-3xl border border-indigo-500/30 space-y-3 relative overflow-hidden shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-700 pb-2">
              <span className="text-xs font-bold text-pink-300 kawaii-font flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-pink-400" />
                {isJa ? 'Gemini 3.6 AI 四柱 鑑定書' : 'Gemini 3.6 AI 명리 정밀 보고서'}
              </span>
              {isReadingLoading && (
                <span className="text-[10px] bg-pink-500/20 text-pink-300 px-2 py-0.5 rounded-full animate-pulse">
                  생성 중...
                </span>
              )}
            </div>

            {isReadingLoading ? (
              <div className="py-8 text-center space-y-2">
                <RefreshCw className="w-6 h-6 text-pink-400 animate-spin mx-auto" />
                <p className="text-xs text-indigo-200 font-semibold">
                  계산된 사주 원국 JSON을 바탕으로 AI 명리가가 분석 문장을 다듬는 중입니다...
                </p>
              </div>
            ) : (
              <div className="text-xs leading-relaxed text-indigo-100 whitespace-pre-line font-sans space-y-2">
                {readingContent}
              </div>
            )}
          </div>

          {/* Live AI Q&A Chat */}
          <div className="bg-gradient-to-r from-indigo-950 to-purple-950 p-4 rounded-2xl border border-indigo-500/30 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-indigo-200 kawaii-font">
                  {isJa ? 'AI 明理 リアルタイム Q&A' : 'AI 명리가 1:1 맞춤 질문'}
                </h4>
                <p className="text-[10px] text-indigo-300/80">
                  {isJa ? '四柱原局データを基に何でも質問できます' : '사주 원국 데이터를 바탕으로 궁금한 점을 물어보세요'}
                </p>
              </div>
            </div>

            {/* Messages history */}
            <div className="space-y-2 max-h-48 overflow-y-auto p-2 bg-[#121424] rounded-xl border border-slate-800 text-xs">
              {aiHistory.map((msg, i) => (
                <div
                  key={i}
                  className={`p-2.5 rounded-xl max-w-[90%] ${
                    msg.sender === 'user'
                      ? 'bg-indigo-600 text-white ml-auto text-right'
                      : 'bg-[#1D2038] text-indigo-100 mr-auto border border-indigo-900/50'
                  }`}
                >
                  <p className="text-[11px] leading-relaxed whitespace-pre-line">{msg.text}</p>
                </div>
              ))}
              {isAiLoading && (
                <div className="p-2 bg-[#1D2038] text-indigo-300 text-[10px] rounded-xl animate-pulse">
                  🔮 AI 명리가가 원국을 참조하여 답변을 작성하고 있습니다...
                </div>
              )}
            </div>

            <form onSubmit={handleAskAi} className="flex gap-2">
              <input
                type="text"
                value={aiQuestion}
                onChange={e => setAiQuestion(e.target.value)}
                placeholder={isJa ? '例: 今年の転職運はどうですか？' : '예: 올해 이직이나 시험 운은 어떤가요?'}
                className="flex-1 bg-[#121424] border border-indigo-500/30 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400"
              />
              <button
                type="submit"
                disabled={isAiLoading || !aiQuestion.trim()}
                className="bg-indigo-600 hover:bg-indigo-500 text-white p-2 rounded-xl transition-colors disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
