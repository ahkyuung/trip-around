// Trip Around — mock data for 안동
// Places, festivals, traveler types, courses

const ANDONG_PLACES = [
  // 역사 / 유적
  { id: 'hahoe', name: '하회마을', cat: 'history', type: '유적·전통마을', x: 22, y: 58,
    rating: 4.7, reviews: 1284, hot: true, has3d: true,
    desc: '600년 풍산류씨 동성마을. 유네스코 세계유산.',
    tags: ['유네스코', '한옥', '전통'], best: ['역사','가족'],
    color: 'var(--andong-sage)', img: '🏯' },
  { id: 'wolyeong', name: '월영교', cat: 'spot', type: '야경 명소', x: 56, y: 48,
    rating: 4.8, reviews: 2103, hot: true, has3d: true,
    desc: '국내 최장 목책교. 야간 조명이 절경.',
    tags: ['야경','산책','SNS'], best: ['MZ','가족'],
    color: 'var(--andong-indigo)', img: '🌉' },
  { id: 'dosan', name: '도산서원', cat: 'history', type: '유적·서원', x: 78, y: 22,
    rating: 4.5, reviews: 642, has3d: false,
    desc: '퇴계 이황 선생의 학문터. 천원권 지폐 배경.',
    tags: ['서원','퇴계','유네스코'], best: ['역사'],
    color: 'var(--andong-sage)', img: '📜' },
  { id: 'bongjeong', name: '봉정사', cat: 'history', type: '천년 사찰', x: 14, y: 28,
    rating: 4.6, reviews: 421, has3d: false,
    desc: '국내 최고(最古) 목조건축 극락전 보유.',
    tags: ['사찰','국보','단풍'], best: ['역사'],
    color: 'var(--andong-sage)', img: '🛕' },
  { id: 'byeongsan', name: '병산서원', cat: 'history', type: '서원', x: 30, y: 70,
    rating: 4.6, reviews: 388, has3d: false,
    desc: '낙동강이 한눈에. 만대루 배롱나무가 압권.',
    tags: ['서원','배롱나무','뷰'], best: ['역사','MZ'],
    color: 'var(--andong-sage)', img: '🏛' },

  // 맛집
  { id: 'jjimdak', name: '안동찜닭골목', cat: 'food', type: '향토음식 골목', x: 50, y: 56,
    rating: 4.4, reviews: 3211, hot: true, has3d: true,
    desc: '전국구 명물 찜닭의 발상지. 30+ 점포.',
    tags: ['찜닭','구시장','로컬'], best: ['MZ','가족'],
    color: 'var(--andong-red)', img: '🍲' },
  { id: 'heotjesa', name: '까치구멍집', cat: 'food', type: '헛제사밥', x: 54, y: 50,
    rating: 4.5, reviews: 891, has3d: false,
    desc: '안동 전통 헛제사밥 노포. 1976년 개업.',
    tags: ['헛제사밥','노포','전통'], best: ['역사','가족'],
    color: 'var(--andong-red)', img: '🥘' },
  { id: 'gangodeungeo', name: '간고등어 정식', cat: 'food', type: '간고등어', x: 60, y: 62,
    rating: 4.3, reviews: 502, has3d: false,
    desc: '안동의 소금 절임 고등어. 짭조름한 별미.',
    tags: ['간고등어','한정식'], best: ['역사','가족'],
    color: 'var(--andong-red)', img: '🐟' },
  { id: 'mammoth', name: '맘모스제과', cat: 'food', type: '베이커리', x: 47, y: 53,
    rating: 4.6, reviews: 1820, hot: true, has3d: false,
    desc: '1974년 개업. 크림치즈빵으로 전국 유명.',
    tags: ['빵집','SNS','로컬'], best: ['MZ'],
    color: 'var(--andong-red)', img: '🥐' },
  { id: 'cafemoon', name: '카페 월담', cat: 'food', type: '한옥 카페', x: 26, y: 54,
    rating: 4.7, reviews: 612, hot: true, has3d: false,
    desc: '하회마을 인근 한옥 카페. 정원이 일품.',
    tags: ['한옥카페','SNS','뷰'], best: ['MZ'],
    color: 'var(--andong-red)', img: '🍵' },

  // 체험
  { id: 'mask', name: '하회별신굿탈놀이', cat: 'experience', type: '탈춤 공연', x: 24, y: 62,
    rating: 4.8, reviews: 723, hot: true, has3d: false,
    desc: '매주 수·토·일 상설공연. 무형문화재.',
    tags: ['탈춤','공연','무형문화재'], best: ['역사','가족','MZ'],
    color: 'var(--andong-gold)', img: '🎭' },
  { id: 'hanbok', name: '한복체험관', cat: 'experience', type: '의상 체험', x: 50, y: 50,
    rating: 4.4, reviews: 488, has3d: false,
    desc: '하회마을·월영교에서 한복 입고 산책.',
    tags: ['한복','체험','SNS'], best: ['MZ','가족'],
    color: 'var(--andong-gold)', img: '👘' },
  { id: 'soju', name: '안동소주 박물관', cat: 'experience', type: '전통주 체험', x: 64, y: 36,
    rating: 4.3, reviews: 312, has3d: false,
    desc: '안동소주 시음·증류 과정 견학.',
    tags: ['전통주','시음','체험'], best: ['MZ','역사'],
    color: 'var(--andong-gold)', img: '🍶' },
  { id: 'mokpan', name: '한국국학진흥원', cat: 'experience', type: '목판 인쇄 체험', x: 70, y: 30,
    rating: 4.5, reviews: 174, has3d: false,
    desc: '유네스코 등재 유교책판. 직접 찍어보기.',
    tags: ['목판','유네스코','교육'], best: ['역사','가족'],
    color: 'var(--andong-gold)', img: '📚' },

  // 숙박
  { id: 'gucheondang', name: '구천댁 고택', cat: 'stay', type: '고택 스테이', x: 22, y: 60,
    rating: 4.7, reviews: 84, has3d: false,
    desc: '하회마을 보호각 고택에서 하룻밤.',
    tags: ['고택','한옥','특별숙박'], best: ['역사','MZ'],
    color: 'var(--mauve-9)', img: '🏠' },
];

const ANDONG_FESTIVALS = [
  { id: 'maskdance', name: '안동국제탈춤페스티벌', short: '탈춤축제', month: 9, days: '9.26 — 10.5',
    where: '탈춤공원 일대', status: 'upcoming', color: 'var(--andong-red)',
    blurb: '세계 가면극이 안동에 모이는 10일.', emoji: '🎭', signature: true,
    img: 'mask' },
  { id: 'wolyeong', name: '월영야행', short: '월영야행', month: 5, days: '5.16 — 5.18',
    where: '월영교·법흥사지', status: 'live', color: 'var(--andong-indigo)',
    blurb: '달빛 아래 안동의 밤을 걷다.', emoji: '🌕', signature: true,
    img: 'moon' },
  { id: 'hahoebyeolsin', name: '하회별신굿탈놀이 정기공연', short: '별신굿', month: 4, days: '매주 수·토·일',
    where: '하회마을 상설공연장', status: 'live', color: 'var(--andong-gold)',
    blurb: '600년 전 그 가면이 다시 춤춘다.', emoji: '👹', signature: false,
    img: 'mask2' },
  { id: 'jjimdak-fest', name: '안동찜닭 페스티벌', short: '찜닭축제', month: 6, days: '6.13 — 6.15',
    where: '구시장 찜닭골목', status: 'upcoming', color: 'var(--andong-red)',
    blurb: '간장·설탕·당면의 향연.', emoji: '🍲', signature: false,
    img: 'food' },
  { id: 'doseong', name: '도산서원 선비문화축제', short: '선비축제', month: 10, days: '10.10 — 10.12',
    where: '도산서원', status: 'upcoming', color: 'var(--andong-sage)',
    blurb: '퇴계의 길을 따라 걷다.', emoji: '📜', signature: false,
    img: 'scholar' },
  { id: 'firefly', name: '안동 반딧불이 축제', short: '반딧불이', month: 7, days: '7.4 — 7.6',
    where: '청량산 일대', status: 'upcoming', color: 'var(--andong-sage)',
    blurb: '여름밤 별과 반딧불이.', emoji: '✨', signature: false,
    img: 'firefly' },
  { id: 'hahoenori', name: '하회마을 정월대보름 줄당기기', short: '줄당기기', month: 2, days: '음 1.15',
    where: '하회마을', status: 'past', color: 'var(--andong-gold)',
    blurb: '풍년을 기원하는 마을 의례.', emoji: '🪢', signature: false,
    img: 'rope' },
  { id: 'andong-eum', name: '안동음식문화축제', short: '음식축제', month: 11, days: '11.7 — 11.9',
    where: '문화공원', status: 'upcoming', color: 'var(--andong-red)',
    blurb: '간고등어부터 헛제사밥까지.', emoji: '🥢', signature: false,
    img: 'food2' },
];

const TRAVELER_TYPES = {
  MZ: {
    id: 'MZ', name: 'MZ', label: '감성 트립',
    color: 'var(--andong-red)', soft: 'var(--andong-red-soft)',
    desc: '카페·맛집·야경·SNS 핫스팟',
    longDesc: '감성 사진과 새로운 발견. 핫플과 한옥카페에서 안동을 새로 본다.',
    icon: '✨',
    keywords: ['한옥카페', '야경', '핫플', '디저트', '한복'],
  },
  FAMILY: {
    id: 'FAMILY', name: '가족', label: '함께 체험',
    color: 'var(--andong-sage)', soft: 'var(--andong-sage-soft)',
    desc: '체험 프로그램·교육 관광·안전한 코스',
    longDesc: '아이도 어른도 함께. 손으로 만지고 눈으로 배우는 안동.',
    icon: '🎈',
    keywords: ['체험', '탈춤', '교육', '안전동선', '간식'],
  },
  HISTORY: {
    id: 'HISTORY', name: '역사', label: '깊이 탐방',
    color: 'var(--andong-indigo)', soft: 'var(--andong-indigo-soft)',
    desc: '유적지·서원·전통 체험·해설',
    longDesc: '600년의 시간을 따라 걷는다. 이야기를 들으며 천천히.',
    icon: '📜',
    keywords: ['서원', '고택', '유네스코', '해설', '전통'],
  },
};

// Onboarding quiz
const QUIZ = [
  {
    q: '여행에서 가장 기대하는 순간은?',
    options: [
      { txt: '인생샷이 나오는 그 한 컷', score: { MZ: 2, FAMILY: 0, HISTORY: 0 } },
      { txt: '아이와 함께 웃는 시간',     score: { MZ: 0, FAMILY: 2, HISTORY: 0 } },
      { txt: '오래된 이야기를 만나는 순간', score: { MZ: 0, FAMILY: 0, HISTORY: 2 } },
      { txt: '맛있는 한 끼와 가벼운 산책',  score: { MZ: 1, FAMILY: 1, HISTORY: 1 } },
    ]
  },
  {
    q: '여행 중 머무는 시간이 가장 긴 곳은?',
    options: [
      { txt: '감성 카페와 골목', score: { MZ: 2, FAMILY: 0, HISTORY: 0 } },
      { txt: '체험 프로그램 부스', score: { MZ: 0, FAMILY: 2, HISTORY: 1 } },
      { txt: '서원·고택의 마루',  score: { MZ: 0, FAMILY: 0, HISTORY: 2 } },
      { txt: '맛집과 시장',       score: { MZ: 1, FAMILY: 1, HISTORY: 0 } },
    ]
  },
  {
    q: '여행 동행은 누구?',
    options: [
      { txt: '친구 또는 연인', score: { MZ: 2, FAMILY: 0, HISTORY: 0 } },
      { txt: '아이와 가족',    score: { MZ: 0, FAMILY: 2, HISTORY: 0 } },
      { txt: '부모님 또는 혼자', score: { MZ: 0, FAMILY: 0, HISTORY: 2 } },
    ]
  },
  {
    q: '여행 가방에 꼭 챙기는 것은?',
    options: [
      { txt: '카메라와 한복 예약 확인',   score: { MZ: 2, FAMILY: 0, HISTORY: 0 } },
      { txt: '간식과 휴대용 의자',         score: { MZ: 0, FAMILY: 2, HISTORY: 0 } },
      { txt: '책과 노트',                  score: { MZ: 0, FAMILY: 0, HISTORY: 2 } },
      { txt: '편한 운동화 하나면 충분',     score: { MZ: 1, FAMILY: 1, HISTORY: 1 } },
    ]
  },
];

// Auto-itinerary templates: type + duration → array of day objects
const ITINERARY_TEMPLATES = {
  'MZ_1': [
    { day: 1, items: [
      { time: '10:00', placeId: 'cafemoon',   note: '브런치 + 한옥 정원 사진' },
      { time: '12:30', placeId: 'jjimdak',    note: '구시장 찜닭골목 점심' },
      { time: '14:30', placeId: 'mammoth',    note: '디저트 — 크림치즈빵 픽업' },
      { time: '15:30', placeId: 'hahoe',      note: '하회마을 산책 + 한복' },
      { time: '19:00', placeId: 'wolyeong',   note: '월영교 야경 마무리' },
    ]}
  ],
  'MZ_2': [
    { day: 1, items: [
      { time: '10:30', placeId: 'cafemoon',   note: '브런치 + 사진' },
      { time: '13:00', placeId: 'hahoe',      note: '한복 입고 마을 한 바퀴' },
      { time: '17:00', placeId: 'mask',       note: '별신굿 탈놀이 관람' },
      { time: '19:30', placeId: 'jjimdak',    note: '저녁은 찜닭' },
    ]},
    { day: 2, items: [
      { time: '10:00', placeId: 'mammoth',    note: '아침 빵 + 커피' },
      { time: '11:30', placeId: 'byeongsan',  note: '병산서원 만대루' },
      { time: '14:00', placeId: 'soju',       note: '안동소주 시음' },
      { time: '19:00', placeId: 'wolyeong',   note: '월영교 야경' },
    ]},
  ],
  'FAMILY_1': [
    { day: 1, items: [
      { time: '10:00', placeId: 'hahoe',      note: '하회마을 입장 + 해설' },
      { time: '12:00', placeId: 'heotjesa',   note: '헛제사밥 점심' },
      { time: '14:00', placeId: 'mask',       note: '탈춤놀이 관람 (40분)' },
      { time: '16:00', placeId: 'mokpan',     note: '목판 인쇄 체험' },
    ]}
  ],
  'FAMILY_2': [
    { day: 1, items: [
      { time: '10:00', placeId: 'hahoe',      note: '마을 + 해설사 동행' },
      { time: '12:30', placeId: 'heotjesa',   note: '점심' },
      { time: '14:30', placeId: 'mask',       note: '탈춤 공연' },
      { time: '17:00', placeId: 'wolyeong',   note: '월영교 산책' },
    ]},
    { day: 2, items: [
      { time: '10:00', placeId: 'mokpan',     note: '목판 체험' },
      { time: '12:00', placeId: 'gangodeungeo', note: '간고등어 점심' },
      { time: '14:30', placeId: 'bongjeong',  note: '봉정사 — 가벼운 산책' },
    ]},
  ],
  'HISTORY_1': [
    { day: 1, items: [
      { time: '09:30', placeId: 'dosan',      note: '도산서원 — 해설 듣기' },
      { time: '12:00', placeId: 'heotjesa',   note: '헛제사밥' },
      { time: '14:00', placeId: 'byeongsan',  note: '병산서원 만대루' },
      { time: '16:30', placeId: 'hahoe',      note: '하회마을 천천히' },
    ]}
  ],
  'HISTORY_2': [
    { day: 1, items: [
      { time: '09:30', placeId: 'dosan',      note: '도산서원 + 퇴계 해설' },
      { time: '12:00', placeId: 'heotjesa',   note: '헛제사밥 점심' },
      { time: '14:30', placeId: 'mokpan',     note: '국학진흥원 목판' },
      { time: '17:00', placeId: 'bongjeong',  note: '봉정사 노을' },
    ]},
    { day: 2, items: [
      { time: '09:30', placeId: 'byeongsan',  note: '병산서원' },
      { time: '11:30', placeId: 'hahoe',      note: '하회마을 + 해설' },
      { time: '14:00', placeId: 'mask',       note: '별신굿 관람' },
      { time: '17:30', placeId: 'wolyeong',   note: '월영교 야경' },
    ]},
  ],
};

const TRAVEL_DURATIONS = [
  { id: '1', label: '당일치기', sub: 'Day trip' },
  { id: '2', label: '1박 2일', sub: '1N 2D' },
  { id: '3', label: '2박 3일', sub: '2N 3D' },
];

Object.assign(window, {
  ANDONG_PLACES, ANDONG_FESTIVALS, TRAVELER_TYPES, QUIZ,
  ITINERARY_TEMPLATES, TRAVEL_DURATIONS
});
