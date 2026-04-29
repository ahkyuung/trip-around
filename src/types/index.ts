export type TravelerType = "MZ" | "FAMILY" | "HISTORY";

export type PlaceCategory = "spot" | "food" | "experience" | "history" | "stay";

export type TimeSlot = "morning" | "lunch" | "afternoon" | "evening";

export type FestivalStatus = "live" | "upcoming" | "ended" | "signature";

export interface Place {
  id: string;
  name: string;
  cat: PlaceCategory;
  type: string;          // 세부 분류 ("야경 명소", "유적·전통마을" 등)
  x: number;             // illustrated map % coordinate
  y: number;
  lat?: number;
  lng?: number;
  rating: number;
  reviews: number;
  hot?: boolean;
  has3d?: boolean;
  desc: string;
  tags: string[];
  best: TravelerType[];
  color: string;
  img: string;           // emoji placeholder or image URL
  contentTypeId?: number; // 관광공사 API content type
}

export interface Festival {
  id: string;
  name: string;
  short: string;
  month: number;
  endMonth?: number;
  days: string;
  where: string;
  status: FestivalStatus;
  color: string;
  blurb: string;
  emoji: string;
  signature: boolean;
  img: string;
}

export interface TravelerTypeInfo {
  id: TravelerType;
  name: string;
  label: string;
  color: string;
  soft: string;
  desc: string;
  longDesc: string;
  icon: string;
  keywords: string[];
}

export interface QuizQuestion {
  q: string;
  options: QuizOption[];
}

export interface QuizOption {
  txt: string;
  score: Partial<Record<TravelerType, number>>;
}

export interface ItineraryTemplate {
  day: number;
  items: ItineraryTemplateItem[];
}

export interface ItineraryTemplateItem {
  time: string;
  placeId: string;
  note?: string;
}

export interface Itinerary {
  id: string;
  title: string;
  travelerType: TravelerType;
  duration: 1 | 2 | 3;
  days: ItineraryDay[];
  createdAt: string;
  updatedAt: string;
}

export interface ItineraryDay {
  day: number;
  label: string;
  items: ItineraryItem[];
}

export interface ItineraryItem {
  id: string;
  time: string;
  placeId: string;
  note?: string;
  travelTimeFromPrev?: number;
}

export interface Review {
  id: string;
  placeId: string;
  userId: string;
  rating: number;
  content: string;
  createdAt: string;
}

export interface InfoPoint3D {
  id: string;
  position: [number, number, number];
  label: string;
  desc: string;
  cameraTarget?: [number, number, number];
  linkedPlaceId?: string;
}
