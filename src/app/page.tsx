const HomePage = () => {
  return (
    <div className="min-h-screen bg-bg p-8">
      <div className="dancheong-stripe mb-8" />
      <h1 className="font-serif text-4xl font-bold text-fg">달빛 따라, 안동 여행</h1>
      <p className="mt-2 text-fg-muted">Trip Around — 디자인 토큰 테스트</p>
      <div className="mt-4 flex gap-2">
        <span className="rounded-pill bg-andong-red px-3 py-1 text-sm text-white">안동 레드</span>
        <span className="rounded-pill bg-andong-indigo px-3 py-1 text-sm text-white">안동 인디고</span>
        <span className="rounded-pill bg-andong-gold px-3 py-1 text-sm text-white">안동 골드</span>
        <span className="rounded-pill bg-andong-sage px-3 py-1 text-sm text-white">안동 세이지</span>
      </div>
      <div className="stamp-seal mt-4">安</div>
      <p className="eyebrow mt-4">&#9656; EYEBROW LABEL</p>
    </div>
  );
};

export default HomePage;
