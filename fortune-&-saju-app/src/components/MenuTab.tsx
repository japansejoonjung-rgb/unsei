import React, { useState } from 'react';
import { UserProfile } from '../types/fortune';
import { 
  User, Settings, Globe, Bell, Shield, HelpCircle, 
  Trash2, LogOut, RefreshCw, Copy, Check, ChevronRight, 
  AlertTriangle, Lock, FileText, Heart, Sparkles, Moon
} from 'lucide-react';
import { Language, dictionary } from '../utils/i18n';

interface MenuTabProps {
  user: UserProfile;
  onOpenEditProfile: () => void;
  onResetData: () => void;
  onDeleteAccount: () => void;
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

export const MenuTab: React.FC<MenuTabProps> = ({
  user,
  onOpenEditProfile,
  onResetData,
  onDeleteAccount,
  lang,
  onChangeLang,
}) => {
  const t = dictionary[lang];
  const [copiedCode, setCopiedCode] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState<string | null>(null);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(user.friendCode || 'SAJU-ME-100');
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="p-4 sm:p-5 flex-1 bg-gradient-to-b from-slate-50 via-white to-pink-50/20 overflow-y-auto space-y-4 text-slate-800">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-800 via-purple-900 to-pink-900 rounded-3xl p-5 text-white shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/10 rounded-full blur-xl pointer-events-none" />
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-2xl shadow-inner shrink-0">
              {user.avatar || '✨'}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="text-lg font-bold text-white kawaii-font">
                  {user.name} 님
                </h2>
                <span className="text-[10px] bg-pink-500/80 text-white font-extrabold px-1.5 py-0.5 rounded-md">
                  VIP
                </span>
              </div>
              <p className="text-xs text-pink-200 mt-0.5 font-medium">
                {user.birthDate} ({user.gender === 'female' ? '여성' : '남성'})
              </p>
              <div className="flex items-center gap-2 mt-1.5">
                <button
                  onClick={handleCopyCode}
                  className="text-[10px] bg-white/15 hover:bg-white/25 border border-white/20 text-white px-2 py-0.5 rounded-lg flex items-center gap-1 transition-all"
                >
                  {copiedCode ? <Check className="w-2.5 h-2.5 text-emerald-400" /> : <Copy className="w-2.5 h-2.5" />}
                  <span>친구코드: {user.friendCode || 'SAJU-ME-100'}</span>
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={onOpenEditProfile}
            className="px-3 py-1.5 bg-pink-500 hover:bg-pink-600 text-white rounded-xl text-xs font-bold shadow-sm transition-all shrink-0 flex items-center gap-1"
          >
            <User className="w-3.5 h-3.5" />
            프로필 수정
          </button>
        </div>
      </div>

      {/* Settings Group 1: General Preferences */}
      <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 space-y-3">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5 px-1">
          <Settings className="w-3.5 h-3.5 text-pink-500" /> 서비스 환경 설정
        </h3>

        <div className="space-y-1 divide-y divide-slate-100 text-xs">
          {/* Language Switch */}
          <div className="pt-2 flex items-center justify-between py-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Globe className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-slate-800 block">언어 설정 (Language)</span>
                <span className="text-[10px] text-slate-400 block">앱 표시 언어를 변경합니다</span>
              </div>
            </div>
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => onChangeLang('ko')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                  lang === 'ko' ? 'bg-white text-pink-600 shadow-xs' : 'text-slate-500'
                }`}
              >
                한국어
              </button>
              <button
                onClick={() => onChangeLang('ja')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                  lang === 'ja' ? 'bg-white text-pink-600 shadow-xs' : 'text-slate-500'
                }`}
              >
                日本語
              </button>
            </div>
          </div>

          {/* Daily Notification Toggle */}
          <div className="flex items-center justify-between py-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-slate-800 block">매일 아침 운세 알림</span>
                <span className="text-[10px] text-slate-400 block">오전 8시에 오늘의 행운 소식을 전해드려요</span>
              </div>
            </div>
            <button
              onClick={() => setNotificationsEnabled(!notificationsEnabled)}
              className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                notificationsEnabled ? 'bg-pink-500' : 'bg-slate-300'
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${
                  notificationsEnabled ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Settings Group 2: Help & Legal */}
      <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 space-y-3">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5 px-1">
          <HelpCircle className="w-3.5 h-3.5 text-purple-500" /> 고객 지원 및 약관
        </h3>

        <div className="space-y-1 divide-y divide-slate-100 text-xs">
          <button
            onClick={() => setShowTermsModal('terms')}
            className="w-full flex items-center justify-between py-2.5 text-left hover:bg-slate-50/50 px-1 rounded-xl transition-all"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <FileText className="w-4 h-4" />
              </div>
              <span className="font-bold text-slate-800">서비스 이용약관</span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>

          <button
            onClick={() => setShowTermsModal('privacy')}
            className="w-full flex items-center justify-between py-2.5 text-left hover:bg-slate-50/50 px-1 rounded-xl transition-all"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Shield className="w-4 h-4" />
              </div>
              <span className="font-bold text-slate-800">개인정보 처리방침</span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>

          <button
            onClick={() => alert('고객센터 문의하기: support@sajusocial.app으로 메일을 보내주세요!')}
            className="w-full flex items-center justify-between py-2.5 text-left hover:bg-slate-50/50 px-1 rounded-xl transition-all"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center">
                <HelpCircle className="w-4 h-4" />
              </div>
              <span className="font-bold text-slate-800">고객센터 & 1:1 문의</span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>
        </div>
      </div>

      {/* Settings Group 3: Account & Data Danger Zone */}
      <div className="bg-white rounded-3xl p-4 shadow-sm border border-rose-100 space-y-3">
        <h3 className="text-xs font-black uppercase tracking-wider text-rose-400 flex items-center gap-1.5 px-1">
          <AlertTriangle className="w-3.5 h-3.5 text-rose-500" /> 계정 및 데이터 관리
        </h3>

        <div className="space-y-1 divide-y divide-slate-100 text-xs">
          {/* Reset App Data */}
          <button
            onClick={() => setShowResetModal(true)}
            className="w-full flex items-center justify-between py-2.5 text-left hover:bg-amber-50/50 px-1 rounded-xl transition-all"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <RefreshCw className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-slate-800 block">운세 데이터 초기화</span>
                <span className="text-[10px] text-slate-400 block">저장된 운세 결과 및 캐시를 초기화합니다</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>

          {/* Delete Account (계정 탈퇴) */}
          <button
            onClick={() => setShowDeleteModal(true)}
            className="w-full flex items-center justify-between py-2.5 text-left hover:bg-rose-50/50 px-1 rounded-xl transition-all"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <Trash2 className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-rose-600 block">회원 탈퇴 (계정 삭제)</span>
                <span className="text-[10px] text-slate-400 block">프로필 및 모든 사주 기록이 영구히 삭제됩니다</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-rose-400" />
          </button>
        </div>
      </div>

      {/* Footer Info */}
      <div className="text-center py-3 text-[11px] text-slate-400 space-y-1">
        <p className="font-bold kawaii-font text-slate-500">소셜사주 Social Saju v2.4.0</p>
        <p>© 2026 Social Saju Team. All rights reserved.</p>
      </div>

      {/* Delete Account Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-4 text-center shadow-2xl border border-rose-100 animate-in fade-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto text-2xl">
              ⚠️
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 kawaii-font">
                정말 회원 탈퇴하시겠습니까?
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                탈퇴 시 <span className="font-bold text-rose-600">{user.name}</span> 님의 사주 프로필, 궁합 기록, 그룹 사주 및 모든 운세 데이터가 복구 불가능하게 삭제됩니다.
              </p>
            </div>

            <div className="p-3 bg-rose-50 rounded-2xl border border-rose-100 text-[11px] text-rose-700 font-medium text-left">
              • 삭제되는 정보: 프로필, 친구 관계, 그룹 참여 기록, 타로 복채 내역
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 py-2.5 rounded-2xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200 transition-all"
              >
                취소
              </button>
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  onDeleteAccount();
                }}
                className="flex-1 py-2.5 rounded-2xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 shadow-md shadow-rose-200 transition-all"
              >
                탈퇴 완료하기
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reset Data Modal */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-4 text-center shadow-2xl border border-amber-100">
            <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto text-2xl">
              🔄
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 kawaii-font">
                운세 데이터 초기화
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                오늘의 운세 및 저장된 캐시 데이터를 새로 다시 불러옵니다. 계속하시겠습니까?
              </p>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => setShowResetModal(false)}
                className="flex-1 py-2.5 rounded-2xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200 transition-all"
              >
                취소
              </button>
              <button
                onClick={() => {
                  setShowResetModal(false);
                  onResetData();
                  alert('모든 운세 데이터가 초기화되었습니다! 🔮');
                }}
                className="flex-1 py-2.5 rounded-2xl bg-amber-500 text-white text-xs font-bold hover:bg-amber-600 shadow-md transition-all"
              >
                초기화 진행
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Terms & Privacy Modal */}
      {showTermsModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 max-h-[80vh] flex flex-col shadow-2xl">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-slate-800 text-sm">
                {showTermsModal === 'terms' ? '서비스 이용약관' : '개인정보 처리방침'}
              </h3>
              <button
                onClick={() => setShowTermsModal(null)}
                className="text-slate-400 hover:text-slate-600 text-xs font-bold"
              >
                닫기 ✖
              </button>
            </div>
            <div className="text-xs text-slate-600 overflow-y-auto space-y-3 leading-relaxed flex-1 pr-1">
              <p className="font-bold">제 1 조 (목적)</p>
              <p>본 약관은 소셜사주 서비스 이용에 있어 회원과 당사 간의 권리, 의무 및 책임사항을 규정함을 목적으로 합니다.</p>
              <p className="font-bold">제 2 조 (사주 정보의 처리)</p>
              <p>입력하신 생년월일시 정보는 오직 당일 운세 계산 및 궁합 산출 목적으로만 이용되며 외부로 유출되지 않습니다.</p>
              <p className="font-bold">제 3 조 (회원 탈퇴 및 데이터 파기)</p>
              <p>회원은 언제든지 메뉴에서 회원 탈퇴를 요청할 수 있으며, 탈퇴 즉시 모든 개인정보는 영구 파기됩니다.</p>
            </div>
            <button
              onClick={() => setShowTermsModal(null)}
              className="w-full py-2.5 bg-pink-500 text-white rounded-2xl text-xs font-bold hover:bg-pink-600 transition-all"
            >
              확인했습니다
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
