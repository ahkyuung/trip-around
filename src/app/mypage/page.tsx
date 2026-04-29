import MyPageClient from "@/components/mypage/MyPageClient";

export const dynamic = "force-dynamic";

const MyPage = () => (
  <div className="min-h-screen bg-bg">
    <header className="px-4 pb-2 pt-12">
      <h1 className="font-serif text-2xl font-bold text-fg">마이페이지</h1>
    </header>
    <MyPageClient />
  </div>
);

export default MyPage;
