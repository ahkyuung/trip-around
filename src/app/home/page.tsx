"use client";

import { useMemo } from "react";
import { usePlaces } from "@/hooks/usePlaces";
import { useFilterStore } from "@/stores/filterStore";
import MapTopBar from "@/components/map/MapTopBar";
import MapFilters from "@/components/map/MapFilters";
import AndongMap from "@/components/map/AndongMap";

const HomePage = () => {
  const { data: places = [] } = usePlaces();
  const { selectedCategories, selectedTravelerType } = useFilterStore();

  // Compute dimmed pin IDs based on active filters
  const dimmedIds = useMemo(() => {
    const ids = new Set<string>();
    const hasCategory = selectedCategories.length > 0;
    const hasType = !!selectedTravelerType;

    if (!hasCategory && !hasType) return ids;

    for (const place of places) {
      const categoryMatch = !hasCategory || selectedCategories.includes(place.cat);
      const typeMatch = !hasType || place.best.includes(selectedTravelerType!);
      if (!categoryMatch || !typeMatch) {
        ids.add(place.id);
      }
    }

    return ids;
  }, [places, selectedCategories, selectedTravelerType]);

  return (
    <div className="flex flex-col h-[calc(100dvh-64px)]">
      <MapTopBar />
      <MapFilters places={places} />
      <div className="flex-1 relative overflow-hidden">
        <AndongMap
          places={places}
          dimmedIds={dimmedIds}
          onPinClick={() => {}}
        />
      </div>
    </div>
  );
};

export default HomePage;
