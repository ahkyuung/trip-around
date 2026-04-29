import MapTopBar from "@/components/map/MapTopBar";
import HomeClient from "@/components/map/HomeClient";

const HomePage = () => (
  <div className="flex flex-col h-[calc(100dvh-64px)]">
    <MapTopBar />
    <HomeClient />
  </div>
);

export default HomePage;
