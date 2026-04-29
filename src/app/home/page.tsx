import MapTopBar from "@/components/map/MapTopBar";
import HomeClient from "@/components/map/HomeClient";
import { fetchPlacesServer } from "@/lib/api/places";

const HomePage = () => {
  const places = fetchPlacesServer();

  return (
    <div className="flex flex-col h-[calc(100dvh-64px)]">
      <MapTopBar />
      <HomeClient initialPlaces={places} />
    </div>
  );
};

export default HomePage;
