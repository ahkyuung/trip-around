const AVERAGE_SPEED_KMH = 40;

const toRad = (deg: number): number => (deg * Math.PI) / 180;

/** Haversine formula — returns distance in km, rounded to 2 decimals */
export const calculateDistance = (
  lon1: number,
  lat1: number,
  lon2: number,
  lat2: number,
): number => {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 100) / 100;
};

/** Estimate travel time in minutes based on average speed */
export const estimateTravelTime = (distanceKm: number): number =>
  Math.round((distanceKm / AVERAGE_SPEED_KMH) * 60);
