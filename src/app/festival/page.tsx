import FestivalClient from "@/components/festival/FestivalClient";
import { fetchFestivalsServer } from "@/lib/api/festivals";

const FestivalPage = () => {
  const festivals = fetchFestivalsServer();

  return (
    <div className="min-h-screen bg-bg pb-24">
      <header className="px-5 pt-6 pb-2">
        <h1 className="font-serif text-3xl font-bold text-fg">12개월의 안동</h1>
        <p className="mt-1 text-sm text-fg-muted">지금부터 1년치 추천</p>
      </header>
      <FestivalClient initialFestivals={festivals} />
    </div>
  );
};

export default FestivalPage;
