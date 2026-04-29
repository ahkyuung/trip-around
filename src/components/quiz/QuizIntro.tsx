"use client";

interface QuizIntroProps {
  onStart: () => void;
  onSkip: () => void;
}

const QuizIntro = ({ onStart, onSkip }: QuizIntroProps) => (
  <div className="flex min-h-screen flex-col items-center justify-center bg-hanji px-6">
    <div className="stamp-seal mb-6 h-16 w-16 text-2xl">安</div>
    <h1 className="font-serif text-3xl font-bold tracking-tighter text-fg">
      어떤 안동 여행을
    </h1>
    <h1 className="font-serif text-3xl font-bold tracking-tighter text-fg">
      좋아하세요?
    </h1>
    <p className="mt-3 text-sm text-fg-muted">30초만에 당신의 안동 스타일 찾기</p>
    <button
      onClick={onStart}
      className="mt-8 w-full max-w-xs rounded-xl bg-accent py-3 font-semibold text-fg-on-accent transition-all duration-base hover:bg-accent-hover"
    >
      시작하기
    </button>
    <button
      onClick={onSkip}
      className="mt-3 text-sm text-fg-subtle hover:text-fg-muted"
    >
      건너뛰기
    </button>
  </div>
);

export default QuizIntro;
