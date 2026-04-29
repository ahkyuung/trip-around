import type { ItineraryTemplate } from "@/types";

export const ITINERARY_TEMPLATES: Record<string, ItineraryTemplate[]> = {
  'MZ_1': [
    { day: 1, items: [
      { time: '10:00', placeId: 'cafemoon', note: '브런치 + 한옥 정원 사진' },
      { time: '12:30', placeId: 'jjimdak', note: '구시장 찜닭골목 점심' },
      { time: '14:30', placeId: 'mammoth', note: '디저트 — 크림치즈빵 픽업' },
      { time: '15:30', placeId: 'hahoe', note: '하회마을 산책 + 한복' },
      { time: '19:00', placeId: 'wolyeong', note: '월영교 야경 마무리' },
    ]}
  ],
  'MZ_2': [
    { day: 1, items: [
      { time: '10:30', placeId: 'cafemoon', note: '브런치 + 사진' },
      { time: '13:00', placeId: 'hahoe', note: '한복 입고 마을 한 바퀴' },
      { time: '17:00', placeId: 'mask', note: '별신굿 탈놀이 관람' },
      { time: '19:30', placeId: 'jjimdak', note: '저녁은 찜닭' },
    ]},
    { day: 2, items: [
      { time: '10:00', placeId: 'mammoth', note: '아침 빵 + 커피' },
      { time: '11:30', placeId: 'byeongsan', note: '병산서원 만대루' },
      { time: '14:00', placeId: 'soju', note: '안동소주 시음' },
      { time: '19:00', placeId: 'wolyeong', note: '월영교 야경' },
    ]},
  ],
  'FAMILY_1': [
    { day: 1, items: [
      { time: '10:00', placeId: 'hahoe', note: '하회마을 입장 + 해설' },
      { time: '12:00', placeId: 'heotjesa', note: '헛제사밥 점심' },
      { time: '14:00', placeId: 'mask', note: '탈춤놀이 관람 (40분)' },
      { time: '16:00', placeId: 'mokpan', note: '목판 인쇄 체험' },
    ]}
  ],
  'FAMILY_2': [
    { day: 1, items: [
      { time: '10:00', placeId: 'hahoe', note: '마을 + 해설사 동행' },
      { time: '12:30', placeId: 'heotjesa', note: '점심' },
      { time: '14:30', placeId: 'mask', note: '탈춤 공연' },
      { time: '17:00', placeId: 'wolyeong', note: '월영교 산책' },
    ]},
    { day: 2, items: [
      { time: '10:00', placeId: 'mokpan', note: '목판 체험' },
      { time: '12:00', placeId: 'gangodeungeo', note: '간고등어 점심' },
      { time: '14:30', placeId: 'bongjeong', note: '봉정사 — 가벼운 산책' },
    ]},
  ],
  'HISTORY_1': [
    { day: 1, items: [
      { time: '09:30', placeId: 'dosan', note: '도산서원 — 해설 듣기' },
      { time: '12:00', placeId: 'heotjesa', note: '헛제사밥' },
      { time: '14:00', placeId: 'byeongsan', note: '병산서원 만대루' },
      { time: '16:30', placeId: 'hahoe', note: '하회마을 천천히' },
    ]}
  ],
  'HISTORY_2': [
    { day: 1, items: [
      { time: '09:30', placeId: 'dosan', note: '도산서원 + 퇴계 해설' },
      { time: '12:00', placeId: 'heotjesa', note: '헛제사밥 점심' },
      { time: '14:30', placeId: 'mokpan', note: '국학진흥원 목판' },
      { time: '17:00', placeId: 'bongjeong', note: '봉정사 노을' },
    ]},
    { day: 2, items: [
      { time: '09:30', placeId: 'byeongsan', note: '병산서원' },
      { time: '11:30', placeId: 'hahoe', note: '하회마을 + 해설' },
      { time: '14:00', placeId: 'mask', note: '별신굿 관람' },
      { time: '17:30', placeId: 'wolyeong', note: '월영교 야경' },
    ]},
  ],
};

export const TRAVEL_DURATIONS = [
  { id: '1', label: '당일치기', sub: 'Day trip' },
  { id: '2', label: '1박 2일', sub: '1N 2D' },
  { id: '3', label: '2박 3일', sub: '2N 3D' },
] as const;
