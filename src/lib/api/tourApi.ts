/**
 * Tour API (한국관광공사) client stub.
 * Returns null when no API key is configured.
 */

const TOUR_API_BASE = "https://apis.data.go.kr/B551011/KorService1";

const getApiKey = (): string | null =>
  process.env.NEXT_PUBLIC_TOUR_API_KEY ?? null;

export const fetchTourPlaces = async (
  contentTypeId: number,
  areaCode = 35,
  sigunguCode = 11,
): Promise<unknown[] | null> => {
  const key = getApiKey();
  if (!key) return null;

  const params = new URLSearchParams({
    serviceKey: key,
    MobileOS: "ETC",
    MobileApp: "TripAround",
    _type: "json",
    areaCode: String(areaCode),
    sigunguCode: String(sigunguCode),
    contentTypeId: String(contentTypeId),
    numOfRows: "50",
    pageNo: "1",
  });

  const res = await fetch(`${TOUR_API_BASE}/areaBasedList1?${params}`);
  if (!res.ok) return null;

  const data = await res.json();
  return data?.response?.body?.items?.item ?? [];
};
