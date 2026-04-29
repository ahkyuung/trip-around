"use client";

import { useAuth } from "@/hooks/useAuth";

interface LoginPromptProps {
  message: string;
  onClose: () => void;
}

const LoginPrompt = ({ message, onClose }: LoginPromptProps) => {
  const { signInWithKakao } = useAuth();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-andong-ink/50">
      <div className="slide-up mx-4 w-full max-w-sm rounded-2xl bg-bg-elevated p-6 shadow-andong">
        <p className="mb-4 text-center font-serif text-lg text-fg">{message}</p>
        <button
          onClick={signInWithKakao}
          className="mb-2 w-full rounded-xl bg-[#FEE500] py-3 font-semibold text-andong-ink transition-colors hover:bg-[#FDD835]"
        >
          카카오로 로그인
        </button>
        <button
          onClick={onClose}
          className="w-full rounded-xl border border-border py-3 text-fg-muted transition-colors hover:bg-bg-subtle"
        >
          닫기
        </button>
      </div>
    </div>
  );
};

export default LoginPrompt;
