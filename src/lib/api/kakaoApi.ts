/**
 * Kakao Local API client stub.
 * Returns null when no API key is configured.
 */

const KAKAO_LOCAL_BASE = "https://dapi.kakao.com/v2/local";

const getApiKey = (): string | null =>
  process.env.NEXT_PUBLIC_KAKAO_REST_KEY ?? null;

export interface KakaoSearchResult {
  place_name: string;
  address_name: string;
  x: string; // longitude
  y: string; // latitude
  phone: string;
  place_url: string;
}

export const searchKeyword = async (
  query: string,
  x?: number,
  y?: number,
): Promise<KakaoSearchResult[] | null> => {
  const key = getApiKey();
  if (!key) return null;

  const params = new URLSearchParams({ query, size: "15" });
  if (x !== undefined && y !== undefined) {
    params.set("x", String(x));
    params.set("y", String(y));
    params.set("sort", "distance");
  }

  const res = await fetch(`${KAKAO_LOCAL_BASE}/search/keyword.json?${params}`, {
    headers: { Authorization: `KakaoAK ${key}` },
  });
  if (!res.ok) return null;

  const data = await res.json();
  return data?.documents ?? [];
};
