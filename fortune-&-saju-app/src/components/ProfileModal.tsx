import React, { useState } from 'react';
import { UserProfile } from '../types/fortune';
import { X, Save, Clock } from 'lucide-react';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  onSave: (updated: UserProfile) => void;
}

const AVATAR_OPTIONS = ['🐰', '🐱', '🐶', '🐻', '🦊', '🐯', '🦄', '🐼', '🐣'];

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  user,
  onSave
}) => {
  const [name, setName] = useState(user.name);
  const [avatar, setAvatar] = useState(user.avatar);
  const [birthDate, setBirthDate] = useState(user.birthDate);
  const [isUnknownTime, setIsUnknownTime] = useState(user.birthTime === 'unknown' || !user.birthTime);
  const [birthTime, setBirthTime] = useState(user.birthTime && user.birthTime !== 'unknown' ? user.birthTime : '14:30');
  const [gender, setGender] = useState(user.gender);
  const [calendarType, setCalendarType] = useState(user.calendarType);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name,
      avatar,
      birthDate,
      birthTime: isUnknownTime ? 'unknown' : birthTime,
      gender,
      calendarType
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-pink-100 space-y-4 max-h-[90vh] overflow-y-auto relative animate-in zoom-in-95 duration-200 text-slate-800">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center pt-2">
          <div className="w-12 h-12 rounded-full bg-[#FFD1DC] flex items-center justify-center text-3xl mx-auto mb-2 border-2 border-white shadow-xs">
            {avatar}
          </div>
          <h3 className="text-base font-bold text-slate-900 kawaii-font">
            내 사주 프로필 설정
          </h3>
          <p className="text-[11px] text-slate-400">
            정확한 사주 분석을 위해 생년월일과 태어난 시간을 입력해 주세요.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          {/* Avatar Selector */}
          <div>
            <label className="text-slate-600 font-bold block mb-1">캐릭터 아바타 선택</label>
            <div className="flex gap-1.5 justify-center flex-wrap">
              {AVATAR_OPTIONS.map(emoji => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setAvatar(emoji)}
                  className={`w-9 h-9 rounded-full text-xl flex items-center justify-center transition-transform ${
                    avatar === emoji
                      ? 'bg-pink-200 border-2 border-pink-500 scale-110 shadow-xs'
                      : 'bg-slate-100 hover:bg-pink-100'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          {/* Name Input */}
          <div>
            <label className="text-slate-600 font-bold block mb-1">이름 / 닉네임</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:border-pink-400"
              required
            />
          </div>

          {/* Birth Date & Calendar Type */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-slate-600 font-bold">생년월일</label>
              <div className="flex bg-slate-100 p-0.5 rounded-lg text-[10px]">
                <button
                  type="button"
                  onClick={() => setCalendarType('solar')}
                  className={`px-2 py-0.5 rounded-md font-bold ${
                    calendarType === 'solar' ? 'bg-pink-500 text-white' : 'text-slate-600'
                  }`}
                >
                  양력
                </button>
                <button
                  type="button"
                  onClick={() => setCalendarType('lunar')}
                  className={`px-2 py-0.5 rounded-md font-bold ${
                    calendarType === 'lunar' ? 'bg-pink-500 text-white' : 'text-slate-600'
                  }`}
                >
                  음력
                </button>
              </div>
            </div>
            <input
              type="date"
              value={birthDate}
              onChange={e => setBirthDate(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800"
              required
            />
          </div>

          {/* Birth Time & Unknown Time Checkbox */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-slate-600 font-bold">태어난 시 (Birth Time)</label>
              <label className="flex items-center gap-1 cursor-pointer text-[10px] text-pink-600 font-bold">
                <input
                  type="checkbox"
                  checked={isUnknownTime}
                  onChange={e => setIsUnknownTime(e.target.checked)}
                  className="rounded text-pink-500 focus:ring-pink-400"
                />
                출생시간 모름
              </label>
            </div>
            {!isUnknownTime ? (
              <input
                type="time"
                value={birthTime}
                onChange={e => setBirthTime(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800"
                required
              />
            ) : (
              <div className="p-2 bg-slate-100 rounded-xl text-[10px] text-slate-500 text-center font-medium">
                시간 모름 선택 시 시주(時柱)를 제외하고 삼주(三柱)로 정밀 계산합니다.
              </div>
            )}
          </div>

          {/* Gender */}
          <div>
            <label className="text-slate-600 font-bold block mb-1">성별</label>
            <select
              value={gender}
              onChange={e => setGender(e.target.value as any)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800"
            >
              <option value="female">여성</option>
              <option value="male">남성</option>
              <option value="other">기타</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-2xl text-xs shadow-md shadow-pink-200 flex items-center justify-center gap-2 transition-all active:scale-95 mt-2"
          >
            <Save className="w-4 h-4" />
            프로필 저장 및 사주 새로고침
          </button>
        </form>
      </div>
    </div>
  );
};
