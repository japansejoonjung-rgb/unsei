import React, { useState } from 'react';
import { Group } from '../types/fortune';
import { X, Plus, Users, Key, Check } from 'lucide-react';
import { Language, dictionary } from '../utils/i18n';

interface GroupManageModalProps {
  isOpen: boolean;
  onClose: () => void;
  groups: Group[];
  onCreateGroup: (groupName: string) => void;
  onJoinGroup: (groupCode: string) => void;
  lang: Language;
}

export const GroupManageModal: React.FC<GroupManageModalProps> = ({
  isOpen,
  onClose,
  groups,
  onCreateGroup,
  onJoinGroup,
  lang
}) => {
  const [tab, setTab] = useState<'create' | 'join'>('create');
  const [newGroupName, setNewGroupName] = useState('');
  const [inputGroupCode, setInputGroupCode] = useState('');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGroupName.trim()) return;
    onCreateGroup(newGroupName.trim());
    setSuccessMsg(`"${newGroupName}" 그룹이 생성되었습니다! 🎉`);
    setNewGroupName('');
    setTimeout(() => {
      setSuccessMsg(null);
      onClose();
    }, 1200);
  };

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputGroupCode.trim()) return;
    onJoinGroup(inputGroupCode.trim());
    setSuccessMsg('그룹에 성공적으로 가입했습니다! 👥');
    setInputGroupCode('');
    setTimeout(() => {
      setSuccessMsg(null);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white text-slate-800 rounded-3xl p-6 max-w-sm w-full space-y-5 border border-pink-100 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Title */}
        <div className="text-center space-y-1">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-pink-500">
            GROUPS
          </span>
          <h3 className="text-base font-extrabold kawaii-font text-slate-900">
            친구 그룹 관리
          </h3>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-slate-100 p-1 rounded-2xl text-xs font-bold">
          <button
            onClick={() => setTab('create')}
            className={`flex-1 py-2 rounded-xl transition-all ${
              tab === 'create'
                ? 'bg-white text-pink-600 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            ➕ 새 그룹 만들기
          </button>
          <button
            onClick={() => setTab('join')}
            className={`flex-1 py-2 rounded-xl transition-all ${
              tab === 'join'
                ? 'bg-white text-pink-600 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            🔑 그룹 코드로 가입
          </button>
        </div>

        {/* Success Alert */}
        {successMsg && (
          <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-2xl text-xs font-bold text-center flex items-center justify-center gap-1.5">
            <Check className="w-4 h-4 text-emerald-600" />
            {successMsg}
          </div>
        )}

        {/* Create Group Form */}
        {tab === 'create' ? (
          <form onSubmit={handleCreate} className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                그룹 이름 (예: 대학교 친구들, 여행팟, 축구팀)
              </label>
              <input
                type="text"
                value={newGroupName}
                onChange={e => setNewGroupName(e.target.value)}
                placeholder="예: 3반 절친 모임 🎓"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs focus:outline-none focus:border-pink-500"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-extrabold rounded-2xl text-xs shadow-md hover:scale-[1.02] active:scale-95 transition-all kawaii-font"
            >
              그룹 만들기
            </button>
          </form>
        ) : (
          /* Join Group Form */
          <form onSubmit={handleJoin} className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                초대받은 그룹 코드 입력
              </label>
              <input
                type="text"
                value={inputGroupCode}
                onChange={e => setInputGroupCode(e.target.value)}
                placeholder="예: GRP-CAMPUS-88"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs focus:outline-none focus:border-pink-500 font-mono uppercase"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-extrabold rounded-2xl text-xs shadow-md hover:scale-[1.02] active:scale-95 transition-all kawaii-font"
            >
              그룹 가입하기
            </button>
          </form>
        )}

        {/* Joined Group List */}
        <div className="pt-2 border-t border-slate-100 space-y-2">
          <h4 className="text-xs font-bold text-slate-700">참여 중인 그룹 ({groups.length}개)</h4>
          <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
            {groups.map(g => (
              <div
                key={g.id}
                className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-pink-500 shrink-0" />
                  <span className="font-bold text-slate-800">{g.name}</span>
                </div>
                <span className="text-[10px] font-mono text-slate-400 bg-white px-2 py-0.5 rounded-md border border-slate-200">
                  {g.groupCode}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
