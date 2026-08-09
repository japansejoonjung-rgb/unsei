import React, { useState } from 'react';
import { X, Heart, Sparkles, CheckCircle2, RefreshCw } from 'lucide-react';
import { SajuCalculationResult, BirthInfo } from '../types/saju';

interface CompatibilityModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultP1Name: string;
  defaultP1Birth: string;
}

export const CompatibilityModal: React.FC<CompatibilityModalProps> = ({
  isOpen,
  onClose,
  defaultP1Name,
  defaultP1Birth
}) => {
  const [p1Name, setP1Name] = useState(defaultP1Name || '미코');
  const [p1Birth, setP1Birth] = useState(defaultP1Birth || '1998-05-18');
  const [p2Name, setP2Name] = useState('지수');
  const [p2Birth, setP2Birth] = useState('1999-09-12');

  const [isCalculating, setIsCalculating] = useState(false);
  const [saju1, setSaju1] = useState<SajuCalculationResult | null>(null);
  const [saju2, setSaju2] = useState<SajuCalculationResult | null>(null);
  const [readingReport, setReadingReport] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!p1Name || !p2Name || !p1Birth || !p2Birth) return;

    setIsCalculating(true);
    setReadingReport(null);

    const b1: BirthInfo = {
      date: p1Birth,
      time: '12:00',
      calendar: 'solar',
      timezone: 'Asia/Seoul',
      gender: 'female',
      name: p1Name
    };

    const b2: BirthInfo = {
      date: p2Birth,
      time: '12:00',
      calendar: 'solar',
      timezone: 'Asia/Seoul',
      gender: 'male',
      name: p2Name
    };

    try {
      // 1. Calculate Person 1
      const res1 = await fetch('/api/saju/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(b1)
      });
      const data1 = await res1.json();

      // 2. Calculate Person 2
      const res2 = await fetch('/api/saju/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(b2)
      });
      const data2 = await res2.json();

      if (data1.success && data2.success) {
        setSaju1(data1.saju);
        setSaju2(data2.saju);

        // 3. Request Gemini Compatibility Reading
        const readingRes = await fetch('/api/saju/reading', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            calculationHash: `${data1.saju.calculationHash}_${data2.saju.calculationHash}`,
            readingType: 'compatibility',
            language: 'ko',
            sajuData: data1.saju,
            partnerSajuData: data2.saju
          })
        });

        const readingData = await readingRes.json();
        if (readingData.success) {
          setReadingReport(readingData.content);
        } else {
          setReadingReport('궁합 해석 생성에 실패했습니다.');
        }
      }
    } catch (err) {
      console.error(err);
      setReadingReport('서버 통신 중 오류가 발생했습니다.');
    } finally {
      setIsCalculating(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-pink-100 space-y-4 max-h-[90vh] overflow-y-auto relative animate-in zoom-in-95 duration-200 text-slate-800">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center pt-2">
          <div className="w-12 h-12 rounded-full bg-pink-100 text-pink-500 flex items-center justify-center text-2xl mx-auto mb-2">
            🔮
          </div>
          <span className="text-[10px] font-bold text-pink-500 uppercase tracking-wider block">
            DETERMINISTIC SAJU COMPATIBILITY
          </span>
          <h3 className="text-base font-bold text-slate-900 kawaii-font">
            정통 만세력 사주 궁합 분석
          </h3>
        </div>

        {!saju1 || !saju2 || !readingReport ? (
          <form onSubmit={handleCalculate} className="space-y-3.5 text-xs">
            <div className="bg-pink-50/60 p-3.5 rounded-2xl border border-pink-100 space-y-2">
              <span className="font-bold text-pink-700 block text-[11px]">👤 첫 번째 사람 (본인)</span>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={p1Name}
                  onChange={e => setP1Name(e.target.value)}
                  placeholder="이름"
                  className="w-full bg-white border border-pink-200 rounded-xl px-2.5 py-1.5 text-xs text-slate-800"
                  required
                />
                <input
                  type="date"
                  value={p1Birth}
                  onChange={e => setP1Birth(e.target.value)}
                  className="w-full bg-white border border-pink-200 rounded-xl px-2 py-1.5 text-xs text-slate-800"
                  required
                />
              </div>
            </div>

            <div className="bg-purple-50/60 p-3.5 rounded-2xl border border-purple-100 space-y-2">
              <span className="font-bold text-purple-700 block text-[11px]">❤️ 두 번째 사람 (상대방)</span>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={p2Name}
                  onChange={e => setP2Name(e.target.value)}
                  placeholder="상대방 이름"
                  className="w-full bg-white border border-purple-200 rounded-xl px-2.5 py-1.5 text-xs text-slate-800"
                  required
                />
                <input
                  type="date"
                  value={p2Birth}
                  onChange={e => setP2Birth(e.target.value)}
                  className="w-full bg-white border border-purple-200 rounded-xl px-2 py-1.5 text-xs text-slate-800"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isCalculating}
              className="w-full py-3 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-2xl text-xs shadow-md shadow-pink-200 flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isCalculating ? 'animate-spin' : ''}`} />
              {isCalculating ? '두 사람의 사주 원국 정밀 계산 중...' : '사주 궁합 측정하기'}
            </button>
          </form>
        ) : (
          <div className="space-y-4 text-xs">
            {/* Pillars comparison */}
            <div className="grid grid-cols-2 gap-2 text-center text-xs">
              <div className="p-3 bg-pink-50 rounded-2xl border border-pink-200">
                <span className="font-bold text-pink-700 block mb-1">{p1Name}의 사주</span>
                <p className="text-sm font-extrabold text-pink-600">
                  {saju1.pillars.year.stem.character}{saju1.pillars.year.branch.character}년{' '}
                  {saju1.pillars.month.stem.character}{saju1.pillars.month.branch.character}월{' '}
                  <span className="underline">{saju1.pillars.day.stem.character}{saju1.pillars.day.branch.character}일</span>
                </p>
                <p className="text-[10px] text-pink-500 mt-0.5">일간: {saju1.dayMaster.stem.character} ({saju1.dayMaster.element})</p>
              </div>

              <div className="p-3 bg-purple-50 rounded-2xl border border-purple-200">
                <span className="font-bold text-purple-700 block mb-1">{p2Name}의 사주</span>
                <p className="text-sm font-extrabold text-purple-600">
                  {saju2.pillars.year.stem.character}{saju2.pillars.year.branch.character}년{' '}
                  {saju2.pillars.month.stem.character}{saju2.pillars.month.branch.character}월{' '}
                  <span className="underline">{saju2.pillars.day.stem.character}{saju2.pillars.day.branch.character}일</span>
                </p>
                <p className="text-[10px] text-purple-500 mt-0.5">일간: {saju2.dayMaster.stem.character} ({saju2.dayMaster.element})</p>
              </div>
            </div>

            {/* AI Reading Markdown Output */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-slate-700 leading-relaxed text-xs whitespace-pre-line space-y-2 max-h-80 overflow-y-auto">
              {readingReport}
            </div>

            <button
              onClick={() => {
                setSaju1(null);
                setSaju2(null);
                setReadingReport(null);
              }}
              className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-colors"
            >
              다시 측정하기
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
