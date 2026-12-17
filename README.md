# Trip Around

안동의 축제·맛집·전통체험을 3D로 둘러보고, 나만의 일정을 만드는 관광 서비스

2026 관광데이터 활용 공모전 ① 웹·앱 개발 부문 출품작

<p align="center">
  <img src="docs/screenshots/quiz-result.png" width="200" alt="온보딩 퀴즈 결과" />
  <img src="docs/screenshots/map-home.png" width="200" alt="지도 홈" />
  <img src="docs/screenshots/festival.png" width="200" alt="축제 타임라인" />
  <img src="docs/screenshots/itinerary.png" width="200" alt="일정 빌더" />
</p>

## 소개

Trip Around는 **안동 한 곳에 집중한** 관광 웹앱입니다. 처음 들어오면 짧은 퀴즈로 여행 성향을 파악하고, 그 성향에 맞춰 일러스트 지도 위에 장소를 추천합니다. 열두 달 축제 일정을 한눈에 보여 주고, 하회마을·월영교·찜닭골목은 3D 공간에서 미리 걸어 볼 수 있습니다. 마음에 드는 장소는 일정에 담아 당일치기부터 2박 3일까지 코스로 만들 수 있습니다.

### 여행자 유형

| 유형 | 이름 | 추천 콘텐츠 |
|------|------|------------|
| MZ | 감성 트립 | 한옥카페·야경·핫플·디저트 |
| 가족 | 함께 체험 | 체험 프로그램·교육 관광·안전한 코스 |
| 역사 | 깊이 탐방 | 유적지·서원·전통 체험·해설 |

## 주요 기능

### 1. 온보딩 퀴즈 — "어떤 안동 여행을 좋아하세요?"

4개의 질문으로 여행자 유형(MZ / 가족 / 역사)을 정합니다. 결과는 로컬에 저장되어 지도 추천과 일정 템플릿에 반영되며, 비회원도 이용할 수 있습니다.

<p align="center">
  <img src="docs/screenshots/quiz-intro.png" width="220" alt="퀴즈 시작 화면" />
  <img src="docs/screenshots/quiz-result.png" width="220" alt="퀴즈 결과 화면" />
</p>

### 2. 일러스트 지도 홈

안동을 그린 SVG 일러스트 지도 위에 장소 핀을 표시합니다.

- 카테고리 필터: 명소 / 맛집 / 체험 / 역사 / 한옥스테이
- 여행자 유형 토글로 유형별 추천 장소를 강조
- 3D 체험이 가능한 장소에는 `3D` 배지 표시
- 핀을 누르면 바텀 시트로 장소 카드(평점, 태그, 추천 유형, 일정 추가)가 열림

<p align="center">
  <img src="docs/screenshots/map-home.png" width="220" alt="지도 홈" />
  <img src="docs/screenshots/place-card.png" width="220" alt="장소 카드 바텀 시트" />
</p>

### 3. 축제 타임라인 — 12개월의 안동

월별 리본으로 안동의 1년 축제를 한눈에 보여 줍니다. 탈춤축제, 월영야행, 하회별신굿탈놀이 등 지금 진행 중인 행사와 다가오는 행사를 구분해 보여 주고, 축제 카드에서 바로 일정에 추가할 수 있습니다.

### 4. 일정 빌더

- 여행자 유형과 기간(당일치기 / 1박 2일 / 2박 3일)에 맞는 추천 코스 제공
- 시간대별 타임라인으로 코스를 확인하고, 장소 검색으로 직접 추가
- 장소 간 이동 거리는 좌표 기반으로 계산

<p align="center">
  <img src="docs/screenshots/festival.png" width="220" alt="축제 타임라인" />
  <img src="docs/screenshots/itinerary.png" width="220" alt="일정 타임라인" />
</p>

### 5. 3D 체험

React Three Fiber로 만든 3D 씬에서 WASD와 마우스로 걸어 다니며 지점별 정보를 확인합니다.

- **하회마을**: 한옥 마을 산책
- **월영교**: 야경과 월영야행 분위기
- **안동찜닭골목**: 골목을 걸으며 식당 정보 확인

<p align="center">
  <img src="docs/screenshots/3d-hahoe.png" width="420" alt="3D 하회마을" />
  <img src="docs/screenshots/3d-jjimdak.png" width="420" alt="3D 안동찜닭골목" />
</p>

### 6. 마이페이지

카카오 소셜 로그인(Supabase Auth)으로 여행자 유형 확인·재설정, 저장한 일정 관리를 제공합니다.

## Tech Stack

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS (안동 단청 5색 디자인 토큰)
- **3D**: React Three Fiber + drei (Three.js)
- **Backend**: Supabase (DB + Auth)
- **State**: Zustand (client) + TanStack Query (server)
- **Data**: 한국관광공사 TourAPI, 카카오 로컬 API
- **Test**: Vitest + Testing Library

## 프로젝트 구조

```
src/
├── app/                # App Router 페이지 + API 라우트
│   ├── quiz/           # 온보딩 퀴즈
│   ├── home/           # 지도 홈
│   ├── festival/       # 축제 타임라인
│   ├── itinerary/      # 일정 빌더
│   ├── explore/[placeId]/  # 3D 체험
│   ├── mypage/         # 마이페이지
│   └── api/            # places, festivals, quiz 등 데이터 API
├── components/         # 화면별 컴포넌트 (map, festival, itinerary, three, quiz ...)
├── hooks/              # TanStack Query 훅, 인증 훅
├── stores/             # Zustand 스토어 (퀴즈, 필터, 일정)
├── lib/
│   ├── api/            # TourAPI, 카카오 API 클라이언트
│   ├── mock/           # 목 데이터 (장소, 축제, 퀴즈, 일정 템플릿)
│   ├── supabase/       # Supabase 클라이언트
│   └── utils/          # 거리 계산, 일정, 퀴즈 로직 (+ 테스트)
└── types/
design/                 # 디자인 핸드오프 (프로토타입, 토큰, 화면별 명세)
```

## Getting Started

```bash
yarn install
yarn dev
```

Open [http://localhost:3000](http://localhost:3000)

> 현재 장소·축제·퀴즈 데이터는 목 데이터로 동작하므로 API 키 없이도 대부분의 화면을 볼 수 있습니다. 마이페이지(로그인)는 Supabase 환경 변수가 필요합니다.

### Scripts

| 명령 | 설명 |
|------|------|
| `yarn dev` | 개발 서버 실행 |
| `yarn build` | 프로덕션 빌드 |
| `yarn start` | 프로덕션 서버 실행 |
| `yarn lint` | ESLint |
| `yarn test` | Vitest (watch) |
| `yarn test:run` | Vitest (1회 실행) |

## Environment Variables

`.env.example`을 `.env.local`로 복사한 뒤 API 키를 입력하세요.

```env
# 한국관광공사 OpenAPI (server-only)
TOUR_API_KEY=

# 카카오
NEXT_PUBLIC_KAKAO_MAP_KEY=   # 카카오맵 JavaScript 키
KAKAO_REST_KEY=              # 카카오 REST API 키 (server-only)

# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```
