import ItineraryClient from "@/components/itinerary/ItineraryClient";
import { fetchPlacesServer } from "@/lib/api/places";

const ItineraryPage = () => {
  const places = fetchPlacesServer();

  return (
    <div className="min-h-screen bg-bg pb-24">
      <header className="px-5 pt-6 pb-2">
        <h1 className="font-serif text-3xl font-bold text-fg">내 안동 여행</h1>
      </header>
      <ItineraryClient initialPlaces={places} />
    </div>
  );
};

export default ItineraryPage;
