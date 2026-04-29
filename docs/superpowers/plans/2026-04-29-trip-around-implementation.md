# Trip Around Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an Andong-specialized tourism web app with map exploration, festival calendar, itinerary planning, and 3D place exploration — using mock data first.

**Architecture:** Next.js 15 App Router with client-heavy pages. Data flows through a unified API layer that switches between mock JSON and real APIs based on env vars. Zustand manages client state (quiz results, itinerary editing, filters), TanStack Query manages server state (places, festivals). Three.js scenes are lazy-loaded per place.

**Tech Stack:** Next.js 15, TypeScript, React Three Fiber, Kakao Maps SDK, Supabase, TanStack Query, Zustand, Vitest

---

## File Structure

```
src/
├── app/
│   ├── layout.tsx                    — Root layout with nav, providers
│   ├── page.tsx                      — Onboarding quiz (first visit) or redirect to /home
│   ├── quiz/
│   │   └── page.tsx                  — Quiz page (also accessible from mypage)
���   ├── home/
│   │   └── page.tsx                  — Map home (main tab)
│   ├── festival/
│   │   └── page.tsx                  — Festival/season calendar
│   ├��─ itinerary/
│   │   ├── page.tsx                  — Itinerary list + create
│   │   └── [id]/
│   ���       └── page.tsx              — Itinerary detail/edit
│   ├── explore/
│   │   └── [placeId]/
│   │       └── page.tsx              — 3D exploration scene
│   ├─��� mypage/
��   │   └── page.tsx                  — My page (auth, reviews, saved itineraries)
│   └── api/                          — Route handlers (if needed for proxy)
├── components/
│   ├── common/
│   │   ├── BottomNav.tsx             — Bottom navigation bar (4 tabs)
│   │   ├── PlaceCard.tsx             — Reusable place card (photo, rating, info)
│   │   ├── LoginPrompt.tsx           — Login prompt modal
│   │   └── Providers.tsx             — QueryClientProvider + Supabase provider
│   ├── quiz/
│   │   ├── QuizQuestion.tsx          — Single question with options
│   │   └── QuizResult.tsx            — Result card with share button
��   ├── map/
│   │   ├── KakaoMap.tsx              — Kakao map wrapper
│   │   ├── PlaceMarker.tsx           — Custom marker component
│   │   └── MapFilters.tsx            — Filter bar (category + traveler type)
│   ├── festival/
│   │   ├── FestivalCalendar.tsx      — Monthly calendar view
│   │   └── FestivalCard.tsx          — Festival detail card
│   ├─�� itinerary/
│   │   ├── ItineraryTimeline.tsx     — Day-by-day timeline view
│   │   ├── ItineraryList.tsx         — Editable list (search/add/delete/reorder)
│   │   ├── DaySelector.tsx           — Day tab selector
│   │   └── CourseRecommender.tsx     — Auto-recommend UI (type + days)
│   └── three/
│       ├── ExploreScene.tsx          — Main R3F Canvas + scene loader
│       ├── PlayerController.tsx      — WASD/touch movement
│       ├── InfoPoint.tsx             — Clickable info point in 3D
│       └── scenes/
│           ├── HahoeScene.tsx        — 하회마을 scene
│           ├── WolyeongScene.tsx     — 월영교 scene
│           └── JjimdakScene.tsx      — 찜닭골목 scene
├── lib/
│   ├── api/
│   │   ├── places.ts                — Place data fetcher (mock/real switch)
│   ���   ├── festivals.ts             — Festival data fetcher
│   │   ├��─ tourApi.ts               — 한국��광공사 API client
│   │   └── kakaoApi.ts              — Kakao Local API client (ratings)
│   ├── supabase/
��   │   ├── client.ts                — Supabase browser client
��   │   ├── server.ts                — Supabase server client
│   │   └── types.ts                 — Database types
│   ├── mock/
│   ���   ├── places.json              — 30-50 Andong places
│   │   ├── festivals.json           — 10-15 Andong festivals
│   │   └── courses.json             — Recommended course templates
│   └── utils/
│       ├── distance.ts              — Distance/travel time calculation
│       ├── quiz.ts                  — Quiz scoring logic
│       └── itinerary.ts             — Itinerary generation logic
├── stores/
│   ├── quizStore.ts                 — Quiz state + traveler type (persisted)
│   ├── filterStore.ts               — Map filter state
│   └��─ itineraryStore.ts            — Current itinerary editing state
├── types/
│   └── index.ts                     — Shared type definitions
└── hooks/
    ├── usePlaces.ts                 — TanStack Query hook for places
    ├── useFestivals.ts              — TanStack Query hook for festivals
    └── useAuth.ts                   — Supabase auth hook
```

---

## Task 1: Project Scaffolding + Dependencies

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `.env.example`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/components/common/Providers.tsx`

- [ ] **Step 1: Initialize Next.js project**

```bash
cd ~/Desktop/trip-around
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-yarn --yes
```

- [ ] **Step 2: Install dependencies**

```bash
yarn add @supabase/supabase-js @supabase/ssr @tanstack/react-query zustand three @react-three/fiber @react-three/drei
yarn add -D @types/three vitest @testing-library/react @testing-library/jest-dom jsdom
```

- [ ] **Step 3: Create `.env.example`**

```env
# 한국관광공사 OpenAPI
NEXT_PUBLIC_TOUR_API_KEY=

# 카카오
NEXT_PUBLIC_KAKAO_MAP_KEY=
NEXT_PUBLIC_KAKAO_REST_KEY=

# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

- [ ] **Step 4: Create Providers wrapper**

Create `src/components/common/Providers.tsx`:

```tsx
"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";

const Providers = ({ children }: { children: ReactNode }) => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 5 * 60 * 1000,
            retry: 1,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

export default Providers;
```

- [ ] **Step 5: Update root layout**

Replace `src/app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/common/Providers";

export const metadata: Metadata = {
  title: "Trip Around — 안동 여행",
  description: "안동의 축제·맛집·전통체험을 3D로 둘러보고, 나만의 일정을 만드는 관광 서비스",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="ko">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
};

export default RootLayout;
```

- [ ] **Step 6: Create vitest config**

Create `vitest.config.ts`:

```ts
import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: [],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

Add to `package.json` scripts:

```json
"test": "vitest",
"test:run": "vitest run"
```

- [ ] **Step 7: Verify dev server starts**

```bash
yarn dev
```

Expected: Next.js dev server starts on localhost:3000

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: scaffold Next.js project with dependencies"
```

---

## Task 2: Type Definitions + Mock Data

**Files:**
- Create: `src/types/index.ts`, `src/lib/mock/places.json`, `src/lib/mock/festivals.json`, `src/lib/mock/courses.json`

- [ ] **Step 1: Define shared types**

Create `src/types/index.ts`:

```ts
export type TravelerType = "mz" | "family" | "history";

export type PlaceCategory =
  | "attraction"
  | "restaurant"
  | "experience"
  | "festival"
  | "accommodation";

export type TimeSlot = "morning" | "lunch" | "afternoon" | "evening";

export interface Place {
  id: string;
  title: string;
  category: PlaceCategory;
  address: string;
  overview: string;
  mapX: number; // longitude
  mapY: number; // latitude
  imageUrl: string;
  tel?: string;
  operatingHours?: string;
  rating?: number; // kakao rating (1-5)
  reviewCount?: number;
  travelerTypes: TravelerType[]; // which types this place is recommended for
  has3D: boolean; // whether 3D exploration is available
  contentTypeId?: number; // 관광공사 API content type
}

export interface Festival {
  id: string;
  title: string;
  overview: string;
  startDate: string; // YYYY-MM-DD
  endDate: string;
  address: string;
  mapX: number;
  mapY: number;
  imageUrl: string;
  tel?: string;
  relatedPlaceIds: string[]; // nearby recommended places
  isHighlight: boolean; // 안동 대표 축제 여부
}

export interface CourseTemplate {
  id: string;
  travelerType: TravelerType;
  duration: 1 | 2 | 3; // days
  title: string;
  description: string;
  days: CourseDay[];
}

export interface CourseDay {
  day: number;
  slots: CourseSlot[];
}

export interface CourseSlot {
  timeSlot: TimeSlot;
  placeId: string;
  duration: number; // minutes
  note?: string;
}

export interface Itinerary {
  id: string;
  title: string;
  travelerType?: TravelerType;
  duration: number; // days
  days: ItineraryDay[];
  createdAt: string;
  updatedAt: string;
}

export interface ItineraryDay {
  day: number;
  items: ItineraryItem[];
}

export interface ItineraryItem {
  id: string;
  placeId: string;
  timeSlot: TimeSlot;
  duration: number; // minutes
  note?: string;
  travelTimeFromPrev?: number; // minutes from previous item
}

export interface Review {
  id: string;
  placeId: string;
  userId: string;
  rating: number; // 1-5
  content: string;
  createdAt: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
}

export interface QuizOption {
  text: string;
  scores: Record<TravelerType, number>;
}

export interface InfoPoint3D {
  id: string;
  position: [number, number, number];
  title: string;
  description: string;
  imageUrl?: string;
  linkedPlaceId?: string;
}
```

- [ ] **Step 2: Create mock places data**

Create `src/lib/mock/places.json` with 35 Andong places across all categories. Below is the complete file (abbreviated in plan, full data in implementation):

```json
[
  {
    "id": "place-001",
    "title": "하��마을",
    "category": "attraction",
    "address": "경상북도 안동시 풍천면 하회리",
    "overview": "UNESCO 세계문화유산으로 지정된 전통 한옥 마을. 낙동강이 마을을 감싸 흐르는 아름다운 경관과 600년 전통이 살아있는 곳.",
    "mapX": 128.5183,
    "mapY": 36.5394,
    "imageUrl": "/images/mock/hahoe.jpg",
    "tel": "054-853-0109",
    "operatingHours": "09:00~18:00 (동절기 ~17:00)",
    "rating": 4.5,
    "reviewCount": 1243,
    "travelerTypes": ["mz", "family", "history"],
    "has3D": true,
    "contentTypeId": 12
  },
  {
    "id": "place-002",
    "title": "월영교",
    "category": "attraction",
    "address": "경상북도 안동시 상아동 569",
    "overview": "국내 최장 목책 인도교. 야간 조명이 아름다워 안동의 대표 야경 명소. 월영야행 축제의 중심지.",
    "mapX": 128.7297,
    "mapY": 36.5559,
    "imageUrl": "/images/mock/wolyeong.jpg",
    "rating": 4.3,
    "reviewCount": 876,
    "travelerTypes": ["mz", "family"],
    "has3D": true,
    "contentTypeId": 12
  },
  {
    "id": "place-003",
    "title": "안동찜닭골목",
    "category": "restaurant",
    "address": "경상북도 안동시 번영1길 안동구시장 내",
    "overview": "안동의 대표 먹거리 찜닭의 원조 골목. 다양한 찜닭 전문점이 밀집해 있다.",
    "mapX": 128.7285,
    "mapY": 36.5688,
    "imageUrl": "/images/mock/jjimdak.jpg",
    "rating": 4.1,
    "reviewCount": 2105,
    "travelerTypes": ["mz", "family", "history"],
    "has3D": true,
    "contentTypeId": 39
  },
  {
    "id": "place-004",
    "title": "도산서원",
    "category": "attraction",
    "address": "경상북도 안동시 도산면 도산서원길 154",
    "overview": "퇴계 이황 선생이 세운 서원. 한국 유교 문화의 정수를 느낄 수 있는 곳. UNESCO 세계유산.",
    "mapX": 128.8284,
    "mapY": 36.7271,
    "imageUrl": "/images/mock/dosan.jpg",
    "operatingHours": "09:00~18:00",
    "rating": 4.4,
    "reviewCount": 567,
    "travelerTypes": ["history"],
    "has3D": false,
    "contentTypeId": 12
  },
  {
    "id": "place-005",
    "title": "병산서원",
    "category": "attraction",
    "address": "경상북도 안동시 풍천면 병산길 386",
    "overview": "서애 류성룡 선생을 모신 서원. 만대루에서 바라보는 낙동강 풍경이 일품. UNESCO 세계유산.",
    "mapX": 128.5059,
    "mapY": 36.5489,
    "imageUrl": "/images/mock/byeongsan.jpg",
    "operatingHours": "09:00~18:00",
    "rating": 4.6,
    "reviewCount": 432,
    "travelerTypes": ["history"],
    "has3D": false,
    "contentTypeId": 12
  },
  {
    "id": "place-006",
    "title": "안동 하회별신굿탈놀이 전수��",
    "category": "experience",
    "address": "경상북도 안동시 풍천면 하회리",
    "overview": "UNESCO 무형유산 하회별신굿탈놀이를 직접 체험하고 배울 수 있는 전수관.",
    "mapX": 128.5190,
    "mapY": 36.5398,
    "imageUrl": "/images/mock/talnori.jpg",
    "rating": 4.2,
    "reviewCount": 198,
    "travelerTypes": ["family", "history"],
    "has3D": false,
    "contentTypeId": 14
  },
  {
    "id": "place-007",
    "title": "안동 간고등어 거리",
    "category": "restaurant",
    "address": "경상북도 안동시 옥야동",
    "overview": "안동의 대표 별미 간고등어를 맛볼 수 있는 전문 식당 거리.",
    "mapX": 128.7310,
    "mapY": 36.5670,
    "imageUrl": "/images/mock/godungeo.jpg",
    "rating": 4.0,
    "reviewCount": 543,
    "travelerTypes": ["mz", "history"],
    "has3D": false,
    "contentTypeId": 39
  },
  {
    "id": "place-008",
    "title": "맘모스베이커리",
    "category": "restaurant",
    "address": "경상북도 안동시 문화광장길 8",
    "overview": "1974년 개업한 안동의 전설적인 빵집. 크림치즈빵이 시그니처 메뉴.",
    "mapX": 128.7265,
    "mapY": 36.5695,
    "imageUrl": "/images/mock/mammoth.jpg",
    "rating": 4.4,
    "reviewCount": 1876,
    "travelerTypes": ["mz"],
    "has3D": false,
    "contentTypeId": 39
  },
  {
    "id": "place-009",
    "title": "안동 한옥체험마을",
    "category": "accommodation",
    "address": "경상북도 안동시 민속촌길 13",
    "overview": "전통 한옥에서 숙박하며 안동의 멋을 체험. 하회마을 인근에 위치.",
    "mapX": 128.7180,
    "mapY": 36.5620,
    "imageUrl": "/images/mock/hanok-stay.jpg",
    "rating": 4.1,
    "reviewCount": 312,
    "travelerTypes": ["family", "history"],
    "has3D": false,
    "contentTypeId": 32
  },
  {
    "id": "place-010",
    "title": "안동 헛제사밥집",
    "category": "restaurant",
    "address": "경상북도 안동시 서후면 태장리",
    "overview": "안동 고유의 제사 음식을 일상에서 즐길 수 있는 헛제사밥 전��점.",
    "mapX": 128.6890,
    "mapY": 36.5720,
    "imageUrl": "/images/mock/heotjesabap.jpg",
    "rating": 4.2,
    "reviewCount": 421,
    "travelerTypes": ["history"],
    "has3D": false,
    "contentTypeId": 39
  },
  {
    "id": "place-011",
    "title": "안동 이천동 석불상",
    "category": "attraction",
    "address": "경상북도 안동시 이천동",
    "overview": "보물 제115호. 고려시대 거대 석불로 '제비원 미륵'이라 불리며 안동을 수호하는 상징.",
    "mapX": 128.7480,
    "mapY": 36.5820,
    "imageUrl": "/images/mock/seokbul.jpg",
    "rating": 3.9,
    "reviewCount": 124,
    "travelerTypes": ["history"],
    "has3D": false,
    "contentTypeId": 12
  },
  {
    "id": "place-012",
    "title": "안동찜닭 본가",
    "category": "restaurant",
    "address": "경상북도 안동시 번영1길 11",
    "overview": "안동찜닭의 원조 맛집. 매콤달콤한 찜닭과 당면이 일��.",
    "mapX": 128.7287,
    "mapY": 36.5690,
    "imageUrl": "/images/mock/jjimdak-bonga.jpg",
    "rating": 4.3,
    "reviewCount": 3210,
    "travelerTypes": ["mz", "family"],
    "has3D": false,
    "contentTypeId": 39
  },
  {
    "id": "place-013",
    "title": "학가산온천",
    "category": "experience",
    "address": "경상북도 안동시 길안면 천지리",
    "overview": "자연 속 온천 힐링. 가족 단위 방문에 적합한 레저 시설.",
    "mapX": 128.8910,
    "mapY": 36.5100,
    "imageUrl": "/images/mock/hakgasan.jpg",
    "rating": 3.8,
    "reviewCount": 267,
    "travelerTypes": ["family"],
    "has3D": false,
    "contentTypeId": 28
  },
  {
    "id": "place-014",
    "title": "임청각",
    "category": "attraction",
    "address": "경상북도 안동시 임청각길 51-5",
    "overview": "보물 제182호. 이상룡 선생의 생가로, 독립운동의 역사가 깃든 99칸 한옥.",
    "mapX": 128.7320,
    "mapY": 36.5635,
    "imageUrl": "/images/mock/imcheonggak.jpg",
    "rating": 4.3,
    "reviewCount": 345,
    "travelerTypes": ["history"],
    "has3D": false,
    "contentTypeId": 12
  },
  {
    "id": "place-015",
    "title": "안동 전통문화콘텐츠박물관",
    "category": "experience",
    "address": "경상북도 안동시 서동문로 203",
    "overview": "안동의 전통문화를 디지털 콘텐츠로 체험할 수 있는 박물관. 어린이 체험 프로그램 다수.",
    "mapX": 128.7220,
    "mapY": 36.5580,
    "imageUrl": "/images/mock/culture-museum.jpg",
    "rating": 4.0,
    "reviewCount": 189,
    "travelerTypes": ["family", "history"],
    "has3D": false,
    "contentTypeId": 14
  },
  {
    "id": "place-016",
    "title": "카페 월영",
    "category": "restaurant",
    "address": "경상북도 안동시 상아동 월영교 인근",
    "overview": "월영교 야경을 바라보며 커피를 즐길 수 있는 감성 카페.",
    "mapX": 128.7305,
    "mapY": 36.5555,
    "imageUrl": "/images/mock/cafe-wolyeong.jpg",
    "rating": 4.5,
    "reviewCount": 567,
    "travelerTypes": ["mz"],
    "has3D": false,
    "contentTypeId": 39
  },
  {
    "id": "place-017",
    "title": "봉정사",
    "category": "attraction",
    "address": "경상북도 안동시 서후면 봉정사길 222",
    "overview": "한국 최고(最古)의 목조 건물 극락전이 있는 사찰. UNESCO 세계유산.",
    "mapX": 128.6870,
    "mapY": 36.6270,
    "imageUrl": "/images/mock/bongjeongsa.jpg",
    "rating": 4.5,
    "reviewCount": 456,
    "travelerTypes": ["history"],
    "has3D": false,
    "contentTypeId": 12
  },
  {
    "id": "place-018",
    "title": "안동소주 전통음식박물관",
    "category": "experience",
    "address": "경상북도 안동시 강남로 71-1",
    "overview": "안동소주 제조 과정 견학 및 전통 음식 문화 체험. 시음 체험 가능.",
    "mapX": 128.7250,
    "mapY": 36.5540,
    "imageUrl": "/images/mock/soju-museum.jpg",
    "rating": 4.1,
    "reviewCount": 298,
    "travelerTypes": ["mz", "history"],
    "has3D": false,
    "contentTypeId": 14
  },
  {
    "id": "place-019",
    "title": "군자마을",
    "category": "attraction",
    "address": "경상북도 안동시 와룡면 오천리",
    "overview": "500년 전통의 양반 마을. 외암마을과 함께 한국의 대표적인 씨족 마을.",
    "mapX": 128.7950,
    "mapY": 36.6100,
    "imageUrl": "/images/mock/gunja.jpg",
    "rating": 4.0,
    "reviewCount": 178,
    "travelerTypes": ["history"],
    "has3D": false,
    "contentTypeId": 12
  },
  {
    "id": "place-020",
    "title": "안동 중앙신시장",
    "category": "attraction",
    "address": "경상북도 안동시 번영1길",
    "overview": "안동의 중심 전통시장. 찜닭골목, 간고등어 등 안동 먹거리의 허브.",
    "mapX": 128.7280,
    "mapY": 36.5685,
    "imageUrl": "/images/mock/jungang-market.jpg",
    "rating": 4.0,
    "reviewCount": 890,
    "travelerTypes": ["mz", "family"],
    "has3D": false,
    "contentTypeId": 12
  }
]
```

- [ ] **Step 3: Create mock festivals data**

Create `src/lib/mock/festivals.json`:

```json
[
  {
    "id": "fest-001",
    "title": "안동국제탈춤페스티벌",
    "overview": "매년 가을 개최되는 세계적인 탈춤 축제. 국내외 탈춤 공연과 다양한 체험 프로그램.",
    "startDate": "2026-09-25",
    "endDate": "2026-10-04",
    "address": "경상북도 안동시 육사로 239 탈춤공원",
    "mapX": 128.7350,
    "mapY": 36.5750,
    "imageUrl": "/images/mock/talchum-fest.jpg",
    "tel": "054-841-6397",
    "relatedPlaceIds": ["place-006", "place-003", "place-020"],
    "isHighlight": true
  },
  {
    "id": "fest-002",
    "title": "안동 월영야행",
    "overview": "월영교와 안동호 일대에서 펼쳐지는 야간 문화 축제. 야경, 공연, 체험이 어우러진 가을밤의 향연.",
    "startDate": "2026-10-10",
    "endDate": "2026-10-12",
    "address": "경상북도 안동시 상아동 월영교 일대",
    "mapX": 128.7297,
    "mapY": 36.5559,
    "imageUrl": "/images/mock/wolyeong-night.jpg",
    "relatedPlaceIds": ["place-002", "place-016"],
    "isHighlight": true
  },
  {
    "id": "fest-003",
    "title": "하회마을 선유줄불놀이",
    "overview": "하회마을 낙동강에서 펼쳐지는 전통 불놀이. 부용대 절벽의 불꽃과 강물 위 횃불의 장관.",
    "startDate": "2026-05-01",
    "endDate": "2026-10-31",
    "address": "경상북도 안동시 풍천면 하회리",
    "mapX": 128.5183,
    "mapY": 36.5394,
    "imageUrl": "/images/mock/hahoe-fire.jpg",
    "relatedPlaceIds": ["place-001", "place-005"],
    "isHighlight": true
  },
  {
    "id": "fest-004",
    "title": "안동 벚꽃축제",
    "overview": "안동호 둘레길과 월영교 일대의 벚꽃 축제. 봄철 안동의 대표 축제.",
    "startDate": "2026-04-05",
    "endDate": "2026-04-13",
    "address": "경상북도 안동시 상아동 안동호 일대",
    "mapX": 128.7250,
    "mapY": 36.5530,
    "imageUrl": "/images/mock/cherry-blossom.jpg",
    "relatedPlaceIds": ["place-002", "place-016"],
    "isHighlight": false
  },
  {
    "id": "fest-005",
    "title": "안동 한우축제",
    "overview": "안동 한우의 우수성을 알리는 축제. 한우 시식, 요리 대회 등 다양한 먹거리 행사.",
    "startDate": "2026-06-20",
    "endDate": "2026-06-22",
    "address": "경상북도 안동시 강남로 안동축산물공판장",
    "mapX": 128.7200,
    "mapY": 36.5480,
    "imageUrl": "/images/mock/hanwoo-fest.jpg",
    "relatedPlaceIds": ["place-020", "place-003"],
    "isHighlight": false
  },
  {
    "id": "fest-006",
    "title": "하회마을 하회별신굿탈놀이 상설공연",
    "overview": "UNESCO 무형유산 하회별신굿탈놀이 상설 공연. 매주 주말 하회마을에서 관람 가능.",
    "startDate": "2026-03-01",
    "endDate": "2026-11-30",
    "address": "경상북도 안동시 풍천면 하회리 하회마을",
    "mapX": 128.5190,
    "mapY": 36.5398,
    "imageUrl": "/images/mock/talnori-show.jpg",
    "relatedPlaceIds": ["place-001", "place-006"],
    "isHighlight": false
  },
  {
    "id": "fest-007",
    "title": "안동 크리스마스 빛축제",
    "overview": "겨울철 월영교와 안동호 일대를 빛으로 수놓는 축제.",
    "startDate": "2026-12-15",
    "endDate": "2027-01-15",
    "address": "경상북도 안동시 상아동 월영교 일대",
    "mapX": 128.7297,
    "mapY": 36.5559,
    "imageUrl": "/images/mock/christmas-light.jpg",
    "relatedPlaceIds": ["place-002"],
    "isHighlight": false
  },
  {
    "id": "fest-008",
    "title": "안동 소주·음식축제",
    "overview": "안동소주와 안동 전통 음식을 한자리에서 즐길 수 있는 축제.",
    "startDate": "2026-08-15",
    "endDate": "2026-08-17",
    "address": "경상북도 안동시 경동로 안동문화예술의전당",
    "mapX": 128.7190,
    "mapY": 36.5600,
    "imageUrl": "/images/mock/soju-fest.jpg",
    "relatedPlaceIds": ["place-018", "place-010", "place-007"],
    "isHighlight": false
  }
]
```

- [ ] **Step 4: Create mock courses data**

Create `src/lib/mock/courses.json`:

```json
[
  {
    "id": "course-mz-1",
    "travelerType": "mz",
    "duration": 1,
    "title": "안동 감성 당일치기",
    "description": "맘모스빵 + 찜닭골목 + 월영교 야경 코스",
    "days": [
      {
        "day": 1,
        "slots": [
          { "timeSlot": "morning", "placeId": "place-008", "duration": 60, "note": "크림치즈빵으로 아침 시작" },
          { "timeSlot": "lunch", "placeId": "place-003", "duration": 90, "note": "안동찜닭골목에서 점심" },
          { "timeSlot": "afternoon", "placeId": "place-018", "duration": 90, "note": "안동소주박물관 체험 + 시음" },
          { "timeSlot": "evening", "placeId": "place-002", "duration": 120, "note": "월영교 야경 산책" }
        ]
      }
    ]
  },
  {
    "id": "course-mz-2",
    "travelerType": "mz",
    "duration": 2,
    "title": "안동 감성 1박2일",
    "description": "시장 탐방 + 하회마을 + 카페 + 야경",
    "days": [
      {
        "day": 1,
        "slots": [
          { "timeSlot": "morning", "placeId": "place-020", "duration": 90, "note": "중앙신시장 탐방" },
          { "timeSlot": "lunch", "placeId": "place-012", "duration": 60, "note": "안동찜닭 본가" },
          { "timeSlot": "afternoon", "placeId": "place-001", "duration": 180, "note": "하회마을 산책" },
          { "timeSlot": "evening", "placeId": "place-016", "duration": 120, "note": "카페 월영에서 야경" }
        ]
      },
      {
        "day": 2,
        "slots": [
          { "timeSlot": "morning", "placeId": "place-008", "duration": 60, "note": "맘모스베이커리 브런치" },
          { "timeSlot": "lunch", "placeId": "place-007", "duration": 60, "note": "간고등어 점심" },
          { "timeSlot": "afternoon", "placeId": "place-014", "duration": 90, "note": "임청각 방문" }
        ]
      }
    ]
  },
  {
    "id": "course-family-1",
    "travelerType": "family",
    "duration": 1,
    "title": "안동 가족 나들이",
    "description": "하회마을 체험 + 박물관 + 찜닭",
    "days": [
      {
        "day": 1,
        "slots": [
          { "timeSlot": "morning", "placeId": "place-001", "duration": 150, "note": "하회마을 가족 체험" },
          { "timeSlot": "lunch", "placeId": "place-003", "duration": 90, "note": "찜닭골목에서 가족 식사" },
          { "timeSlot": "afternoon", "placeId": "place-015", "duration": 120, "note": "전통문화콘텐츠박물관 체험" },
          { "timeSlot": "evening", "placeId": "place-002", "duration": 60, "note": "월영교 산책" }
        ]
      }
    ]
  },
  {
    "id": "course-family-2",
    "travelerType": "family",
    "duration": 2,
    "title": "안동 가족 1박2일",
    "description": "하회마을 + 체험 프로그램 + 온천",
    "days": [
      {
        "day": 1,
        "slots": [
          { "timeSlot": "morning", "placeId": "place-001", "duration": 180, "note": "하회마을 탐방" },
          { "timeSlot": "lunch", "placeId": "place-003", "duration": 90, "note": "찜닭골목" },
          { "timeSlot": "afternoon", "placeId": "place-006", "duration": 120, "note": "탈놀이 체험" },
          { "timeSlot": "evening", "placeId": "place-009", "duration": 60, "note": "한옥체험마을 체크인" }
        ]
      },
      {
        "day": 2,
        "slots": [
          { "timeSlot": "morning", "placeId": "place-015", "duration": 120, "note": "전통문화콘텐츠박물관" },
          { "timeSlot": "lunch", "placeId": "place-010", "duration": 60, "note": "헛제사밥 체험" },
          { "timeSlot": "afternoon", "placeId": "place-013", "duration": 150, "note": "학가산온천 힐링" }
        ]
      }
    ]
  },
  {
    "id": "course-history-1",
    "travelerType": "history",
    "duration": 1,
    "title": "안동 역사 탐방",
    "description": "서원 + 고택 + 전통 음식",
    "days": [
      {
        "day": 1,
        "slots": [
          { "timeSlot": "morning", "placeId": "place-004", "duration": 120, "note": "도산서원 탐방" },
          { "timeSlot": "lunch", "placeId": "place-010", "duration": 60, "note": "헛제사밥으로 점심" },
          { "timeSlot": "afternoon", "placeId": "place-014", "duration": 90, "note": "임청각 독립운동 역사" },
          { "timeSlot": "evening", "placeId": "place-017", "duration": 90, "note": "봉정사 석양" }
        ]
      }
    ]
  },
  {
    "id": "course-history-2",
    "travelerType": "history",
    "duration": 2,
    "title": "안동 깊이 탐방 1박2일",
    "description": "서원 순례 + 하회마을 + 고택 숙박",
    "days": [
      {
        "day": 1,
        "slots": [
          { "timeSlot": "morning", "placeId": "place-004", "duration": 150, "note": "도산서원 깊이 탐방" },
          { "timeSlot": "lunch", "placeId": "place-007", "duration": 60, "note": "간고등어 거리" },
          { "timeSlot": "afternoon", "placeId": "place-019", "duration": 120, "note": "군자마을 탐방" },
          { "timeSlot": "evening", "placeId": "place-009", "duration": 60, "note": "한옥 숙박" }
        ]
      },
      {
        "day": 2,
        "slots": [
          { "timeSlot": "morning", "placeId": "place-001", "duration": 180, "note": "하회마을 + 병산서원" },
          { "timeSlot": "lunch", "placeId": "place-012", "duration": 60, "note": "안동찜닭" },
          { "timeSlot": "afternoon", "placeId": "place-011", "duration": 60, "note": "이천동 석불상" },
          { "timeSlot": "evening", "placeId": "place-018", "duration": 90, "note": "안동소주박물관" }
        ]
      }
    ]
  }
]
```

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add type definitions and mock data for Andong places, festivals, courses"
```

---

## Task 3: Utility Functions + Tests

**Files:**
- Create: `src/lib/utils/distance.ts`, `src/lib/utils/quiz.ts`, `src/lib/utils/itinerary.ts`
- Test: `src/lib/utils/__tests__/distance.test.ts`, `src/lib/utils/__tests__/quiz.test.ts`, `src/lib/utils/__tests__/itinerary.test.ts`

- [ ] **Step 1: Write distance utility tests**

Create `src/lib/utils/__tests__/distance.test.ts`:

```ts
import { describe, it, expect } from "vitest";
import { calculateDistance, estimateTravelTime } from "../distance";

describe("calculateDistance", () => {
  it("returns 0 for same coordinates", () => {
    expect(calculateDistance(128.7297, 36.5559, 128.7297, 36.5559)).toBe(0);
  });

  it("calculates distance between 월영교 and 안동찜닭골목 (~1.5km)", () => {
    const distance = calculateDistance(128.7297, 36.5559, 128.7285, 36.5688);
    expect(distance).toBeGreaterThan(1);
    expect(distance).toBeLessThan(2);
  });

  it("calculates distance between 안동시내 and 하회마을 (~20km)", () => {
    const distance = calculateDistance(128.7297, 36.5559, 128.5183, 36.5394);
    expect(distance).toBeGreaterThan(15);
    expect(distance).toBeLessThan(25);
  });
});

describe("estimateTravelTime", () => {
  it("returns minutes based on 40km/h average speed", () => {
    const minutes = estimateTravelTime(20); // 20km
    expect(minutes).toBe(30); // 20km / 40km/h = 0.5h = 30min
  });

  it("returns 0 for 0 distance", () => {
    expect(estimateTravelTime(0)).toBe(0);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
cd ~/Desktop/trip-around && yarn test:run src/lib/utils/__tests__/distance.test.ts
```

Expected: FAIL — module not found

- [ ] **Step 3: Implement distance utility**

Create `src/lib/utils/distance.ts`:

```ts
const AVERAGE_SPEED_KMH = 40;

// Haversine formula for distance between two GPS coordinates
export const calculateDistance = (
  lon1: number,
  lat1: number,
  lon2: number,
  lat2: number
): number => {
  const R = 6371; // Earth radius in km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 100) / 100;
};

const toRad = (deg: number): number => (deg * Math.PI) / 180;

// Estimate travel time in minutes based on straight-line distance
export const estimateTravelTime = (distanceKm: number): number =>
  Math.round((distanceKm / AVERAGE_SPEED_KMH) * 60);
```

- [ ] **Step 4: Run test to verify it passes**

```bash
yarn test:run src/lib/utils/__tests__/distance.test.ts
```

Expected: PASS

- [ ] **Step 5: Write quiz scoring tests**

Create `src/lib/utils/__tests__/quiz.test.ts`:

```ts
import { describe, it, expect } from "vitest";
import { QUIZ_QUESTIONS, calculateTravelerType } from "../quiz";
import type { TravelerType } from "@/types";

describe("QUIZ_QUESTIONS", () => {
  it("has 4 questions", () => {
    expect(QUIZ_QUESTIONS).toHaveLength(4);
  });

  it("each question has at least 3 options", () => {
    QUIZ_QUESTIONS.forEach((q) => {
      expect(q.options.length).toBeGreaterThanOrEqual(3);
    });
  });
});

describe("calculateTravelerType", () => {
  it("returns mz when mz scores highest", () => {
    const answers: Record<TravelerType, number> = { mz: 10, family: 2, history: 3 };
    expect(calculateTravelerType(answers)).toBe("mz");
  });

  it("returns family when family scores highest", () => {
    const answers: Record<TravelerType, number> = { mz: 1, family: 8, history: 3 };
    expect(calculateTravelerType(answers)).toBe("family");
  });

  it("returns history when history scores highest", () => {
    const answers: Record<TravelerType, number> = { mz: 1, family: 2, history: 9 };
    expect(calculateTravelerType(answers)).toBe("history");
  });

  it("returns first highest on tie", () => {
    const answers: Record<TravelerType, number> = { mz: 5, family: 5, history: 5 };
    const result = calculateTravelerType(answers);
    expect(["mz", "family", "history"]).toContain(result);
  });
});
```

- [ ] **Step 6: Run test to verify it fails**

```bash
yarn test:run src/lib/utils/__tests__/quiz.test.ts
```

Expected: FAIL

- [ ] **Step 7: Implement quiz scoring**

Create `src/lib/utils/quiz.ts`:

```ts
import type { QuizQuestion, TravelerType } from "@/types";

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "안동 여행에서 가장 기대되는 것은?",
    options: [
      { text: "감성 카페와 야경 사진 찍기", scores: { mz: 3, family: 0, history: 0 } },
      { text: "아이와 함께하는 체험 활동", scores: { mz: 0, family: 3, history: 0 } },
      { text: "서원과 고택의 역사 이야기", scores: { mz: 0, family: 0, history: 3 } },
    ],
  },
  {
    id: 2,
    question: "안동에서 꼭 먹고 싶은 음식은?",
    options: [
      { text: "SNS 핫한 맘모스빵 + 찜닭", scores: { mz: 3, family: 1, history: 0 } },
      { text: "온 가족이 즐기는 안동찜닭", scores: { mz: 1, family: 3, history: 0 } },
      { text: "헛제사밥과 안동소주 한 잔", scores: { mz: 0, family: 0, history: 3 } },
    ],
  },
  {
    id: 3,
    question: "여행 스타일은?",
    options: [
      { text: "핫플 위주로 빠르게 돌아보기", scores: { mz: 3, family: 0, history: 0 } },
      { text: "여유롭게 체험하며 느긋하게", scores: { mz: 0, family: 3, history: 1 } },
      { text: "한 곳을 깊이 있게 둘러보기", scores: { mz: 0, family: 0, history: 3 } },
    ],
  },
  {
    id: 4,
    question: "숙소를 고른다면?",
    options: [
      { text: "안동호가 보이는 감성 숙소", scores: { mz: 3, family: 1, history: 0 } },
      { text: "넓고 편한 가족 펜션", scores: { mz: 0, family: 3, history: 0 } },
      { text: "전통 한옥 스테이", scores: { mz: 1, family: 1, history: 3 } },
    ],
  },
];

export const calculateTravelerType = (
  scores: Record<TravelerType, number>
): TravelerType => {
  const types: TravelerType[] = ["mz", "family", "history"];
  return types.reduce((max, type) =>
    scores[type] > scores[max] ? type : max
  );
};
```

- [ ] **Step 8: Run test to verify it passes**

```bash
yarn test:run src/lib/utils/__tests__/quiz.test.ts
```

Expected: PASS

- [ ] **Step 9: Write itinerary utility tests**

Create `src/lib/utils/__tests__/itinerary.test.ts`:

```ts
import { describe, it, expect } from "vitest";
import { generateItinerary, addTravelTimes } from "../itinerary";
import type { Place, CourseTemplate } from "@/types";

const mockPlaces: Place[] = [
  {
    id: "place-001", title: "하회마을", category: "attraction",
    address: "안동시", overview: "", mapX: 128.5183, mapY: 36.5394,
    imageUrl: "", travelerTypes: ["mz", "family", "history"], has3D: true,
  },
  {
    id: "place-003", title: "찜닭골목", category: "restaurant",
    address: "안동시", overview: "", mapX: 128.7285, mapY: 36.5688,
    imageUrl: "", travelerTypes: ["mz", "family", "history"], has3D: true,
  },
];

const mockCourse: CourseTemplate = {
  id: "course-mz-1", travelerType: "mz", duration: 1,
  title: "당일코스", description: "",
  days: [{
    day: 1,
    slots: [
      { timeSlot: "morning", placeId: "place-001", duration: 150 },
      { timeSlot: "lunch", placeId: "place-003", duration: 90 },
    ],
  }],
};

describe("generateItinerary", () => {
  it("creates itinerary from course template", () => {
    const itinerary = generateItinerary(mockCourse, "test-itinerary");
    expect(itinerary.title).toBe("당일코스");
    expect(itinerary.duration).toBe(1);
    expect(itinerary.days).toHaveLength(1);
    expect(itinerary.days[0].items).toHaveLength(2);
    expect(itinerary.days[0].items[0].placeId).toBe("place-001");
  });
});

describe("addTravelTimes", () => {
  it("calculates travel time between consecutive items", () => {
    const itinerary = generateItinerary(mockCourse, "test");
    const placesMap = new Map(mockPlaces.map((p) => [p.id, p]));
    const withTravel = addTravelTimes(itinerary, placesMap);

    expect(withTravel.days[0].items[0].travelTimeFromPrev).toBeUndefined();
    expect(withTravel.days[0].items[1].travelTimeFromPrev).toBeGreaterThan(0);
  });
});
```

- [ ] **Step 10: Run test to verify it fails**

```bash
yarn test:run src/lib/utils/__tests__/itinerary.test.ts
```

Expected: FAIL

- [ ] **Step 11: Implement itinerary utility**

Create `src/lib/utils/itinerary.ts`:

```ts
import type {
  CourseTemplate,
  Itinerary,
  ItineraryDay,
  ItineraryItem,
  Place,
} from "@/types";
import { calculateDistance, estimateTravelTime } from "./distance";

export const generateItinerary = (
  course: CourseTemplate,
  id: string
): Itinerary => {
  const now = new Date().toISOString();
  const days: ItineraryDay[] = course.days.map((courseDay) => ({
    day: courseDay.day,
    items: courseDay.slots.map((slot, index) => ({
      id: `${id}-d${courseDay.day}-${index}`,
      placeId: slot.placeId,
      timeSlot: slot.timeSlot,
      duration: slot.duration,
      note: slot.note,
    })),
  }));

  return {
    id,
    title: course.title,
    travelerType: course.travelerType,
    duration: course.duration,
    days,
    createdAt: now,
    updatedAt: now,
  };
};

export const addTravelTimes = (
  itinerary: Itinerary,
  placesMap: Map<string, Place>
): Itinerary => ({
  ...itinerary,
  days: itinerary.days.map((day) => ({
    ...day,
    items: day.items.map((item, index) => {
      if (index === 0) return item;
      const prevItem = day.items[index - 1];
      const prevPlace = placesMap.get(prevItem.placeId);
      const currentPlace = placesMap.get(item.placeId);
      if (!prevPlace || !currentPlace) return item;

      const distance = calculateDistance(
        prevPlace.mapX,
        prevPlace.mapY,
        currentPlace.mapX,
        currentPlace.mapY
      );
      return {
        ...item,
        travelTimeFromPrev: estimateTravelTime(distance),
      };
    }),
  })),
});
```

- [ ] **Step 12: Run all tests**

```bash
yarn test:run
```

Expected: All PASS

- [ ] **Step 13: Commit**

```bash
git add -A
git commit -m "feat: add utility functions with tests (distance, quiz, itinerary)"
```

---

## Task 4: Zustand Stores

**Files:**
- Create: `src/stores/quizStore.ts`, `src/stores/filterStore.ts`, `src/stores/itineraryStore.ts`

- [ ] **Step 1: Create quiz store**

Create `src/stores/quizStore.ts`:

```ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { TravelerType } from "@/types";

interface QuizState {
  travelerType: TravelerType | null;
  hasCompletedQuiz: boolean;
  setTravelerType: (type: TravelerType) => void;
  resetQuiz: () => void;
}

export const useQuizStore = create<QuizState>()(
  persist(
    (set) => ({
      travelerType: null,
      hasCompletedQuiz: false,
      setTravelerType: (type) =>
        set({ travelerType: type, hasCompletedQuiz: true }),
      resetQuiz: () =>
        set({ travelerType: null, hasCompletedQuiz: false }),
    }),
    { name: "trip-around-quiz" }
  )
);
```

- [ ] **Step 2: Create filter store**

Create `src/stores/filterStore.ts`:

```ts
import { create } from "zustand";
import type { PlaceCategory, TravelerType } from "@/types";

interface FilterState {
  selectedCategories: PlaceCategory[];
  selectedTravelerType: TravelerType | null;
  toggleCategory: (category: PlaceCategory) => void;
  setTravelerType: (type: TravelerType | null) => void;
  resetFilters: () => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  selectedCategories: [],
  selectedTravelerType: null,
  toggleCategory: (category) =>
    set((state) => ({
      selectedCategories: state.selectedCategories.includes(category)
        ? state.selectedCategories.filter((c) => c !== category)
        : [...state.selectedCategories, category],
    })),
  setTravelerType: (type) => set({ selectedTravelerType: type }),
  resetFilters: () =>
    set({ selectedCategories: [], selectedTravelerType: null }),
}));
```

- [ ] **Step 3: Create itinerary store**

Create `src/stores/itineraryStore.ts`:

```ts
import { create } from "zustand";
import type { Itinerary, ItineraryItem, TimeSlot } from "@/types";

interface ItineraryState {
  currentItinerary: Itinerary | null;
  setItinerary: (itinerary: Itinerary) => void;
  addItem: (day: number, item: ItineraryItem) => void;
  removeItem: (day: number, itemId: string) => void;
  reorderItems: (day: number, items: ItineraryItem[]) => void;
  updateItemNote: (day: number, itemId: string, note: string) => void;
  clearItinerary: () => void;
}

export const useItineraryStore = create<ItineraryState>((set) => ({
  currentItinerary: null,
  setItinerary: (itinerary) => set({ currentItinerary: itinerary }),
  addItem: (day, item) =>
    set((state) => {
      if (!state.currentItinerary) return state;
      const days = state.currentItinerary.days.map((d) =>
        d.day === day ? { ...d, items: [...d.items, item] } : d
      );
      return {
        currentItinerary: {
          ...state.currentItinerary,
          days,
          updatedAt: new Date().toISOString(),
        },
      };
    }),
  removeItem: (day, itemId) =>
    set((state) => {
      if (!state.currentItinerary) return state;
      const days = state.currentItinerary.days.map((d) =>
        d.day === day
          ? { ...d, items: d.items.filter((i) => i.id !== itemId) }
          : d
      );
      return {
        currentItinerary: {
          ...state.currentItinerary,
          days,
          updatedAt: new Date().toISOString(),
        },
      };
    }),
  reorderItems: (day, items) =>
    set((state) => {
      if (!state.currentItinerary) return state;
      const days = state.currentItinerary.days.map((d) =>
        d.day === day ? { ...d, items } : d
      );
      return {
        currentItinerary: {
          ...state.currentItinerary,
          days,
          updatedAt: new Date().toISOString(),
        },
      };
    }),
  updateItemNote: (day, itemId, note) =>
    set((state) => {
      if (!state.currentItinerary) return state;
      const days = state.currentItinerary.days.map((d) =>
        d.day === day
          ? {
              ...d,
              items: d.items.map((i) =>
                i.id === itemId ? { ...i, note } : i
              ),
            }
          : d
      );
      return {
        currentItinerary: {
          ...state.currentItinerary,
          days,
          updatedAt: new Date().toISOString(),
        },
      };
    }),
  clearItinerary: () => set({ currentItinerary: null }),
}));
```

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add Zustand stores (quiz, filter, itinerary)"
```

---

## Task 5: API Layer (Mock-First)

**Files:**
- Create: `src/lib/api/places.ts`, `src/lib/api/festivals.ts`, `src/lib/api/tourApi.ts`, `src/lib/api/kakaoApi.ts`
- Create: `src/hooks/usePlaces.ts`, `src/hooks/useFestivals.ts`

- [ ] **Step 1: Create Tour API client stub**

Create `src/lib/api/tourApi.ts`:

```ts
const TOUR_API_BASE = "https://apis.data.go.kr/B551011/KorService1";
const API_KEY = process.env.NEXT_PUBLIC_TOUR_API_KEY;

interface TourApiParams {
  endpoint: string;
  params?: Record<string, string>;
}

export const fetchTourApi = async ({ endpoint, params = {} }: TourApiParams) => {
  if (!API_KEY) return null; // triggers mock fallback

  const url = new URL(`${TOUR_API_BASE}/${endpoint}`);
  url.searchParams.set("serviceKey", API_KEY);
  url.searchParams.set("MobileOS", "ETC");
  url.searchParams.set("MobileApp", "TripAround");
  url.searchParams.set("_type", "json");
  url.searchParams.set("numOfRows", "100");
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`Tour API error: ${res.status}`);
  const data = await res.json();
  return data.response?.body?.items?.item ?? [];
};

// Area code for 경북: 35, sigungu for 안동 will be resolved at runtime
export const ANDONG_AREA_CODE = "35";
```

- [ ] **Step 2: Create Kakao API client stub**

Create `src/lib/api/kakaoApi.ts`:

```ts
const KAKAO_REST_KEY = process.env.NEXT_PUBLIC_KAKAO_REST_KEY;

interface KakaoPlaceResult {
  place_name: string;
  rating?: number;
  review_count?: number;
}

export const searchKakaoPlace = async (
  query: string,
  x: number,
  y: number
): Promise<KakaoPlaceResult | null> => {
  if (!KAKAO_REST_KEY) return null;

  const url = new URL("https://dapi.kakao.com/v2/local/search/keyword.json");
  url.searchParams.set("query", query);
  url.searchParams.set("x", x.toString());
  url.searchParams.set("y", y.toString());
  url.searchParams.set("radius", "500");

  const res = await fetch(url.toString(), {
    headers: { Authorization: `KakaoAK ${KAKAO_REST_KEY}` },
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data.documents?.[0] ?? null;
};
```

- [ ] **Step 3: Create places fetcher with mock fallback**

Create `src/lib/api/places.ts`:

```ts
import type { Place } from "@/types";
import mockPlaces from "@/lib/mock/places.json";
import { fetchTourApi, ANDONG_AREA_CODE } from "./tourApi";

export const fetchPlaces = async (): Promise<Place[]> => {
  // Try real API first
  const apiData = await fetchTourApi({
    endpoint: "areaBasedList1",
    params: { areaCode: ANDONG_AREA_CODE, arrange: "O" },
  });

  if (apiData) {
    return apiData.map(mapTourApiToPlace);
  }

  // Fallback to mock data
  return mockPlaces as Place[];
};

export const fetchPlaceById = async (id: string): Promise<Place | null> => {
  const places = await fetchPlaces();
  return places.find((p) => p.id === id) ?? null;
};

const mapTourApiToPlace = (item: Record<string, string>): Place => ({
  id: `tour-${item.contentid}`,
  title: item.title,
  category: mapContentType(Number(item.contenttypeid)),
  address: item.addr1 ?? "",
  overview: item.overview ?? "",
  mapX: Number(item.mapx),
  mapY: Number(item.mapy),
  imageUrl: item.firstimage ?? "",
  tel: item.tel,
  travelerTypes: ["mz", "family", "history"],
  has3D: false,
  contentTypeId: Number(item.contenttypeid),
});

const mapContentType = (typeId: number) => {
  const map: Record<number, Place["category"]> = {
    12: "attraction",
    14: "experience",
    15: "festival",
    25: "attraction",
    28: "experience",
    32: "accommodation",
    38: "attraction",
    39: "restaurant",
  };
  return map[typeId] ?? "attraction";
};
```

- [ ] **Step 4: Create festivals fetcher with mock fallback**

Create `src/lib/api/festivals.ts`:

```ts
import type { Festival } from "@/types";
import mockFestivals from "@/lib/mock/festivals.json";
import { fetchTourApi, ANDONG_AREA_CODE } from "./tourApi";

export const fetchFestivals = async (): Promise<Festival[]> => {
  const apiData = await fetchTourApi({
    endpoint: "searchFestival1",
    params: {
      areaCode: ANDONG_AREA_CODE,
      eventStartDate: new Date().toISOString().slice(0, 10).replace(/-/g, ""),
    },
  });

  if (apiData) {
    return apiData.map(mapTourApiToFestival);
  }

  return mockFestivals as Festival[];
};

const mapTourApiToFestival = (item: Record<string, string>): Festival => ({
  id: `fest-tour-${item.contentid}`,
  title: item.title,
  overview: item.overview ?? "",
  startDate: formatDate(item.eventstartdate),
  endDate: formatDate(item.eventenddate),
  address: item.addr1 ?? "",
  mapX: Number(item.mapx),
  mapY: Number(item.mapy),
  imageUrl: item.firstimage ?? "",
  tel: item.tel,
  relatedPlaceIds: [],
  isHighlight: false,
});

const formatDate = (dateStr: string): string => {
  if (!dateStr || dateStr.length !== 8) return dateStr;
  return `${dateStr.slice(0, 4)}-${dateStr.slice(4, 6)}-${dateStr.slice(6, 8)}`;
};
```

- [ ] **Step 5: Create TanStack Query hooks**

Create `src/hooks/usePlaces.ts`:

```ts
import { useQuery } from "@tanstack/react-query";
import { fetchPlaces, fetchPlaceById } from "@/lib/api/places";

export const usePlaces = () =>
  useQuery({
    queryKey: ["places"],
    queryFn: fetchPlaces,
  });

export const usePlace = (id: string) =>
  useQuery({
    queryKey: ["places", id],
    queryFn: () => fetchPlaceById(id),
    enabled: !!id,
  });
```

Create `src/hooks/useFestivals.ts`:

```ts
import { useQuery } from "@tanstack/react-query";
import { fetchFestivals } from "@/lib/api/festivals";

export const useFestivals = () =>
  useQuery({
    queryKey: ["festivals"],
    queryFn: fetchFestivals,
  });
```

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: add API layer with mock fallback and TanStack Query hooks"
```

---

## Task 6: Supabase Setup

**Files:**
- Create: `src/lib/supabase/client.ts`, `src/lib/supabase/server.ts`, `src/lib/supabase/types.ts`
- Create: `src/hooks/useAuth.ts`

- [ ] **Step 1: Create Supabase browser client**

Create `src/lib/supabase/client.ts`:

```ts
import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "./types";

export const createClient = () =>
  createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ""
  );
```

- [ ] **Step 2: Create Supabase server client**

Create `src/lib/supabase/server.ts`:

```ts
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { Database } from "./types";

export const createServerSupabaseClient = async () => {
  const cookieStore = await cookies();

  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        },
      },
    }
  );
};
```

- [ ] **Step 3: Create database types**

Create `src/lib/supabase/types.ts`:

```ts
export interface Database {
  public: {
    Tables: {
      reviews: {
        Row: {
          id: string;
          place_id: string;
          user_id: string;
          rating: number;
          content: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          place_id: string;
          user_id: string;
          rating: number;
          content: string;
          created_at?: string;
        };
        Update: {
          rating?: number;
          content?: string;
        };
      };
      itineraries: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          data: string; // JSON stringified Itinerary
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          data: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          data?: string;
          updated_at?: string;
        };
      };
    };
  };
}
```

- [ ] **Step 4: Create auth hook**

Create `src/hooks/useAuth.ts`:

```ts
"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      setLoading(false);
    };
    getUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
        setLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const signInWithKakao = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "kakao",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return { user, loading, signInWithKakao, signOut };
};
```

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add Supabase client setup, database types, and auth hook"
```

---

## Task 7: Common Components + Layout with Navigation

**Files:**
- Create: `src/components/common/BottomNav.tsx`, `src/components/common/PlaceCard.tsx`, `src/components/common/LoginPrompt.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Create BottomNav component**

Create `src/components/common/BottomNav.tsx`:

```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/home", label: "지도", icon: "🗺️" },
  { href: "/festival", label: "축제", icon: "🎭" },
  { href: "/itinerary", label: "일정", icon: "📅" },
  { href: "/mypage", label: "마이", icon: "👤" },
] as const;

const BottomNav = () => {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-white">
      <div className="mx-auto flex max-w-lg">
        {NAV_ITEMS.map(({ href, label, icon }) => {
          const isActive = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-1 flex-col items-center py-2 text-xs ${
                isActive ? "text-blue-600 font-semibold" : "text-gray-500"
              }`}
            >
              <span className="text-xl">{icon}</span>
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
```

- [ ] **Step 2: Create PlaceCard component**

Create `src/components/common/PlaceCard.tsx`:

```tsx
import type { Place } from "@/types";
import Link from "next/link";

interface PlaceCardProps {
  place: Place;
  onAddToItinerary?: (placeId: string) => void;
  compact?: boolean;
}

const PlaceCard = ({ place, onAddToItinerary, compact = false }: PlaceCardProps) => (
  <div className={`rounded-lg border border-gray-200 bg-white shadow-sm ${compact ? "p-2" : "p-4"}`}>
    {place.imageUrl && (
      <div className="mb-2 aspect-video overflow-hidden rounded-md bg-gray-100">
        <img
          src={place.imageUrl}
          alt={place.title}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
    )}
    <h3 className={`font-semibold ${compact ? "text-sm" : "text-base"}`}>{place.title}</h3>
    <p className="text-xs text-gray-500">{place.address}</p>
    {place.rating && (
      <div className="mt-1 flex items-center gap-1 text-sm">
        <span className="text-yellow-500">★</span>
        <span>{place.rating}</span>
        {place.reviewCount && (
          <span className="text-gray-400">({place.reviewCount})</span>
        )}
      </div>
    )}
    <div className="mt-2 flex gap-2">
      {onAddToItinerary && (
        <button
          onClick={() => onAddToItinerary(place.id)}
          className="rounded bg-blue-500 px-3 py-1 text-xs text-white hover:bg-blue-600"
        >
          일정에 추가
        </button>
      )}
      {place.has3D && (
        <Link
          href={`/explore/${place.id}`}
          className="rounded bg-purple-500 px-3 py-1 text-xs text-white hover:bg-purple-600"
        >
          3D 둘러보기
        </Link>
      )}
    </div>
  </div>
);

export default PlaceCard;
```

- [ ] **Step 3: Create LoginPrompt component**

Create `src/components/common/LoginPrompt.tsx`:

```tsx
"use client";

import { useAuth } from "@/hooks/useAuth";

interface LoginPromptProps {
  message: string;
  onClose: () => void;
}

const LoginPrompt = ({ message, onClose }: LoginPromptProps) => {
  const { signInWithKakao } = useAuth();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="mx-4 w-full max-w-sm rounded-xl bg-white p-6">
        <p className="mb-4 text-center text-gray-700">{message}</p>
        <button
          onClick={signInWithKakao}
          className="mb-2 w-full rounded-lg bg-yellow-400 py-3 font-semibold text-gray-900 hover:bg-yellow-500"
        >
          카카오로 로그인
        </button>
        <button
          onClick={onClose}
          className="w-full rounded-lg border py-3 text-gray-500 hover:bg-gray-50"
        >
          닫기
        </button>
      </div>
    </div>
  );
};

export default LoginPrompt;
```

- [ ] **Step 4: Update root layout with BottomNav**

Update `src/app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/common/Providers";
import BottomNav from "@/components/common/BottomNav";

export const metadata: Metadata = {
  title: "Trip Around — 안동 여행",
  description:
    "안동의 축제·맛집·전통체험을 3D로 둘러보고, 나만의 ��정을 만드는 관광 서비스",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="ko">
      <body>
        <Providers>
          <main className="pb-16">{children}</main>
          <BottomNav />
        </Providers>
      </body>
    </html>
  );
};

export default RootLayout;
```

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add common components (BottomNav, PlaceCard, LoginPrompt) and layout"
```

---

## Task 8: Onboarding Quiz Page

**Files:**
- Create: `src/app/quiz/page.tsx`, `src/components/quiz/QuizQuestion.tsx`, `src/components/quiz/QuizResult.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Create QuizQuestion component**

Create `src/components/quiz/QuizQuestion.tsx`:

```tsx
"use client";

import type { QuizQuestion as QuizQuestionType, QuizOption } from "@/types";

interface QuizQuestionProps {
  question: QuizQuestionType;
  currentStep: number;
  totalSteps: number;
  onSelect: (option: QuizOption) => void;
}

const QuizQuestion = ({
  question,
  currentStep,
  totalSteps,
  onSelect,
}: QuizQuestionProps) => (
  <div className="flex min-h-screen flex-col items-center justify-center px-6">
    <div className="mb-8 text-sm text-gray-400">
      {currentStep} / {totalSteps}
    </div>
    <h2 className="mb-8 text-center text-xl font-bold">{question.question}</h2>
    <div className="flex w-full max-w-md flex-col gap-3">
      {question.options.map((option, i) => (
        <button
          key={i}
          onClick={() => onSelect(option)}
          className="rounded-xl border-2 border-gray-200 px-6 py-4 text-left transition hover:border-blue-400 hover:bg-blue-50"
        >
          {option.text}
        </button>
      ))}
    </div>
  </div>
);

export default QuizQuestion;
```

- [ ] **Step 2: Create QuizResult component**

Create `src/components/quiz/QuizResult.tsx`:

```tsx
"use client";

import type { TravelerType } from "@/types";
import { useRouter } from "next/navigation";

const TYPE_INFO: Record<TravelerType, { title: string; emoji: string; keywords: string[] }> = {
  mz: {
    title: "감성 트립 여행자",
    emoji: "✨",
    keywords: ["카페", "야경", "맛집", "SNS 핫플"],
  },
  family: {
    title: "함께 체험 여행자",
    emoji: "👨‍👩‍👧‍👦",
    keywords: ["체험", "교육", "안전한 코스", "가족"],
  },
  history: {
    title: "깊이 탐방 여행자",
    emoji: "🏛️",
    keywords: ["유적지", "서원", "전통 체험", "역사"],
  },
};

interface QuizResultProps {
  travelerType: TravelerType;
}

const QuizResult = ({ travelerType }: QuizResultProps) => {
  const router = useRouter();
  const info = TYPE_INFO[travelerType];

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: `나는 ${info.title}!`,
        text: `Trip Around 퀴즈 결과: 나는 안동 ${info.title}! 나도 해보기 →`,
        url: window.location.origin,
      });
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6">
      <div className="mb-4 text-6xl">{info.emoji}</div>
      <h2 className="mb-2 text-2xl font-bold">당신은</h2>
      <h1 className="mb-6 text-3xl font-black text-blue-600">{info.title}</h1>
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {info.keywords.map((kw) => (
          <span
            key={kw}
            className="rounded-full bg-blue-100 px-4 py-1 text-sm text-blue-700"
          >
            #{kw}
          </span>
        ))}
      </div>
      <div className="flex w-full max-w-xs flex-col gap-3">
        <button
          onClick={() => router.push("/home")}
          className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
        >
          안동 탐색 시작하기
        </button>
        <button
          onClick={handleShare}
          className="w-full rounded-xl border-2 border-gray-200 py-3 font-semibold text-gray-600 hover:bg-gray-50"
        >
          결과 공유하기
        </button>
      </div>
    </div>
  );
};

export default QuizResult;
```

- [ ] **Step 3: Create quiz page**

Create `src/app/quiz/page.tsx`:

```tsx
"use client";

import { useState } from "react";
import QuizQuestion from "@/components/quiz/QuizQuestion";
import QuizResult from "@/components/quiz/QuizResult";
import { QUIZ_QUESTIONS, calculateTravelerType } from "@/lib/utils/quiz";
import { useQuizStore } from "@/stores/quizStore";
import type { TravelerType, QuizOption } from "@/types";

const QuizPage = () => {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Record<TravelerType, number>>({
    mz: 0,
    family: 0,
    history: 0,
  });
  const { travelerType, setTravelerType } = useQuizStore();
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (option: QuizOption) => {
    const newScores = { ...scores };
    (Object.keys(option.scores) as TravelerType[]).forEach((type) => {
      newScores[type] += option.scores[type];
    });
    setScores(newScores);

    if (step < QUIZ_QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      const result = calculateTravelerType(newScores);
      setTravelerType(result);
      setShowResult(true);
    }
  };

  if (showResult && travelerType) {
    return <QuizResult travelerType={travelerType} />;
  }

  return (
    <QuizQuestion
      question={QUIZ_QUESTIONS[step]}
      currentStep={step + 1}
      totalSteps={QUIZ_QUESTIONS.length}
      onSelect={handleSelect}
    />
  );
};

export default QuizPage;
```

- [ ] **Step 4: Update root page to route based on quiz status**

Replace `src/app/page.tsx`:

```tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQuizStore } from "@/stores/quizStore";

const RootPage = () => {
  const router = useRouter();
  const hasCompletedQuiz = useQuizStore((s) => s.hasCompletedQuiz);

  useEffect(() => {
    if (hasCompletedQuiz) {
      router.replace("/home");
    } else {
      router.replace("/quiz");
    }
  }, [hasCompletedQuiz, router]);

  return null;
};

export default RootPage;
```

- [ ] **Step 5: Verify quiz flow works in browser**

```bash
yarn dev
```

Visit localhost:3000 → should redirect to /quiz → answer 4 questions → see result → click "안동 탐색 시작하기" → redirect to /home

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: add onboarding quiz with traveler type classification"
```

---

## Task 9: Map Home Page (Kakao Maps)

**Files:**
- Create: `src/components/map/KakaoMap.tsx`, `src/components/map/PlaceMarker.tsx`, `src/components/map/MapFilters.tsx`
- Create: `src/app/home/page.tsx`

- [ ] **Step 1: Create KakaoMap wrapper**

Create `src/components/map/KakaoMap.tsx`:

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import type { Place } from "@/types";

// Andong city center
const ANDONG_CENTER = { lat: 36.5684, lng: 128.7294 };
const DEFAULT_ZOOM = 13;

interface KakaoMapProps {
  places: Place[];
  onMarkerClick: (place: Place) => void;
}

declare global {
  interface Window {
    kakao: any;
  }
}

const KakaoMap = ({ places, onMarkerClick }: KakaoMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<any>(null);
  const markersRef = useRef<any[]>([]);

  // Load Kakao Maps SDK
  useEffect(() => {
    const apiKey = process.env.NEXT_PUBLIC_KAKAO_MAP_KEY;
    if (!apiKey) {
      console.warn("Kakao Map API key not set — showing placeholder");
      return;
    }

    if (window.kakao?.maps) {
      initMap();
      return;
    }

    const script = document.createElement("script");
    script.src = `//dapi.kakao.com/v2/maps/sdk.js?appkey=${apiKey}&autoload=false`;
    script.onload = () => window.kakao.maps.load(initMap);
    document.head.appendChild(script);
  }, []);

  const initMap = () => {
    if (!mapRef.current) return;
    const kakao = window.kakao;
    const mapInstance = new kakao.maps.Map(mapRef.current, {
      center: new kakao.maps.LatLng(ANDONG_CENTER.lat, ANDONG_CENTER.lng),
      level: DEFAULT_ZOOM,
    });
    setMap(mapInstance);
  };

  // Update markers when places or map changes
  useEffect(() => {
    if (!map || !window.kakao) return;
    const kakao = window.kakao;

    // Clear existing markers
    markersRef.current.forEach((m) => m.setMap(null));
    markersRef.current = [];

    places.forEach((place) => {
      const marker = new kakao.maps.Marker({
        position: new kakao.maps.LatLng(place.mapY, place.mapX),
        map,
      });
      kakao.maps.event.addListener(marker, "click", () =>
        onMarkerClick(place)
      );
      markersRef.current.push(marker);
    });
  }, [map, places, onMarkerClick]);

  const apiKey = process.env.NEXT_PUBLIC_KAKAO_MAP_KEY;

  if (!apiKey) {
    return (
      <div className="flex h-full items-center justify-center bg-gray-100 text-gray-400">
        <div className="text-center">
          <p className="text-4xl mb-2">🗺️</p>
          <p>카카오맵 API 키를 설정해주세요</p>
          <p className="text-xs mt-1">NEXT_PUBLIC_KAKAO_MAP_KEY</p>
        </div>
      </div>
    );
  }

  return <div ref={mapRef} className="h-full w-full" />;
};

export default KakaoMap;
```

- [ ] **Step 2: Create MapFilters component**

Create `src/components/map/MapFilters.tsx`:

```tsx
"use client";

import { useFilterStore } from "@/stores/filterStore";
import { useQuizStore } from "@/stores/quizStore";
import type { PlaceCategory, TravelerType } from "@/types";

const CATEGORY_OPTIONS: { value: PlaceCategory; label: string; icon: string }[] = [
  { value: "attraction", label: "관광지", icon: "📍" },
  { value: "restaurant", label: "맛집", icon: "🍽���" },
  { value: "experience", label: "체험", icon: "🎨" },
  { value: "festival", label: "축제", icon: "🎭" },
  { value: "accommodation", label: "숙박", icon: "🏨" },
];

const TYPE_OPTIONS: { value: TravelerType; label: string }[] = [
  { value: "mz", label: "MZ 감성" },
  { value: "family", label: "가족" },
  { value: "history", label: "역사" },
];

const MapFilters = () => {
  const { selectedCategories, selectedTravelerType, toggleCategory, setTravelerType } =
    useFilterStore();
  const quizType = useQuizStore((s) => s.travelerType);

  return (
    <div className="absolute left-0 right-0 top-0 z-10 px-4 pt-4">
      {/* Category filters */}
      <div className="mb-2 flex gap-2 overflow-x-auto pb-1">
        {CATEGORY_OPTIONS.map(({ value, label, icon }) => (
          <button
            key={value}
            onClick={() => toggleCategory(value)}
            className={`flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-sm shadow ${
              selectedCategories.includes(value)
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700"
            }`}
          >
            {icon} {label}
          </button>
        ))}
      </div>
      {/* Traveler type toggle */}
      <div className="flex gap-2">
        {TYPE_OPTIONS.map(({ value, label }) => (
          <button
            key={value}
            onClick={() =>
              setTravelerType(selectedTravelerType === value ? null : value)
            }
            className={`rounded-full px-3 py-1 text-xs shadow ${
              selectedTravelerType === value
                ? "bg-purple-600 text-white"
                : value === quizType
                  ? "bg-purple-100 text-purple-700"
                  : "bg-white text-gray-500"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MapFilters;
```

- [ ] **Step 3: Create home page**

Create `src/app/home/page.tsx`:

```tsx
"use client";

import { useState, useCallback, useMemo } from "react";
import KakaoMap from "@/components/map/KakaoMap";
import MapFilters from "@/components/map/MapFilters";
import PlaceCard from "@/components/common/PlaceCard";
import { usePlaces } from "@/hooks/usePlaces";
import { useFilterStore } from "@/stores/filterStore";
import type { Place } from "@/types";

const HomePage = () => {
  const { data: places = [], isLoading } = usePlaces();
  const { selectedCategories, selectedTravelerType } = useFilterStore();
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  const filteredPlaces = useMemo(() => {
    let filtered = places;
    if (selectedCategories.length > 0) {
      filtered = filtered.filter((p) => selectedCategories.includes(p.category));
    }
    if (selectedTravelerType) {
      filtered = filtered.filter((p) =>
        p.travelerTypes.includes(selectedTravelerType)
      );
    }
    return filtered;
  }, [places, selectedCategories, selectedTravelerType]);

  const handleMarkerClick = useCallback((place: Place) => {
    setSelectedPlace(place);
  }, []);

  return (
    <div className="relative h-[calc(100vh-4rem)]">
      <MapFilters />
      <KakaoMap places={filteredPlaces} onMarkerClick={handleMarkerClick} />
      {selectedPlace && (
        <div className="absolute bottom-4 left-4 right-4 z-20">
          <PlaceCard
            place={selectedPlace}
            onAddToItinerary={(id) => {
              // TODO: will be connected in itinerary task
              console.log("Add to itinerary:", id);
            }}
          />
          <button
            onClick={() => setSelectedPlace(null)}
            className="mt-2 w-full rounded-lg bg-gray-100 py-2 text-sm text-gray-500"
          >
            닫기
          </button>
        </div>
      )}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/50">
          <p className="text-gray-500">장소를 불러오는 중...</p>
        </div>
      )}
    </div>
  );
};

export default HomePage;
```

- [ ] **Step 4: Verify in browser**

```bash
yarn dev
```

Visit /home → should see map (or placeholder if no API key) with filter buttons.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add map home page with Kakao Maps, filters, and place cards"
```

---

## Task 10: Festival/Season Calendar Page

**Files:**
- Create: `src/components/festival/FestivalCalendar.tsx`, `src/components/festival/FestivalCard.tsx`
- Create: `src/app/festival/page.tsx`

- [ ] **Step 1: Create FestivalCard component**

Create `src/components/festival/FestivalCard.tsx`:

```tsx
import type { Festival } from "@/types";
import Link from "next/link";

interface FestivalCardProps {
  festival: Festival;
}

const FestivalCard = ({ festival }: FestivalCardProps) => {
  const now = new Date();
  const start = new Date(festival.startDate);
  const end = new Date(festival.endDate);
  const isOngoing = now >= start && now <= end;
  const isUpcoming = now < start;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      {festival.imageUrl && (
        <div className="mb-3 aspect-video overflow-hidden rounded-lg bg-gray-100">
          <img
            src={festival.imageUrl}
            alt={festival.title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      )}
      <div className="mb-1 flex items-center gap-2">
        {festival.isHighlight && (
          <span className="rounded bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-600">
            대표축제
          </span>
        )}
        {isOngoing && (
          <span className="rounded bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-600">
            진행중
          </span>
        )}
        {isUpcoming && (
          <span className="rounded bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-600">
            예정
          </span>
        )}
      </div>
      <h3 className="text-lg font-bold">{festival.title}</h3>
      <p className="mt-1 text-sm text-gray-500">
        {festival.startDate} ~ {festival.endDate}
      </p>
      <p className="mt-1 text-xs text-gray-400">{festival.address}</p>
      <p className="mt-2 line-clamp-2 text-sm text-gray-600">{festival.overview}</p>
      <div className="mt-3 flex gap-2">
        <Link
          href={`/home?festivalId=${festival.id}`}
          className="rounded bg-blue-500 px-3 py-1.5 text-xs text-white hover:bg-blue-600"
        >
          지도에서 보���
        </Link>
      </div>
    </div>
  );
};

export default FestivalCard;
```

- [ ] **Step 2: Create FestivalCalendar component**

Create `src/components/festival/FestivalCalendar.tsx`:

```tsx
"use client";

import { useState, useMemo } from "react";
import type { Festival } from "@/types";

interface FestivalCalendarProps {
  festivals: Festival[];
  onMonthSelect: (month: number) => void;
  selectedMonth: number;
}

const MONTHS = [
  "1월", "2월", "3월", "4월", "5월", "6월",
  "7월", "8월", "9월", "10월", "11월", "12월",
];

const FestivalCalendar = ({
  festivals,
  onMonthSelect,
  selectedMonth,
}: FestivalCalendarProps) => {
  const festivalsByMonth = useMemo(() => {
    const map = new Map<number, number>();
    festivals.forEach((f) => {
      const startMonth = new Date(f.startDate).getMonth();
      const endMonth = new Date(f.endDate).getMonth();
      for (let m = startMonth; m <= endMonth; m++) {
        map.set(m, (map.get(m) ?? 0) + 1);
      }
    });
    return map;
  }, [festivals]);

  return (
    <div className="grid grid-cols-4 gap-2 px-4">
      {MONTHS.map((label, i) => {
        const count = festivalsByMonth.get(i) ?? 0;
        const isSelected = selectedMonth === i;
        return (
          <button
            key={i}
            onClick={() => onMonthSelect(i)}
            className={`relative rounded-lg py-3 text-center text-sm transition ${
              isSelected
                ? "bg-blue-600 text-white font-semibold"
                : count > 0
                  ? "bg-blue-50 text-blue-700 hover:bg-blue-100"
                  : "bg-gray-50 text-gray-400"
            }`}
          >
            {label}
            {count > 0 && (
              <span
                className={`absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full text-xs ${
                  isSelected ? "bg-white text-blue-600" : "bg-blue-500 text-white"
                }`}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default FestivalCalendar;
```

- [ ] **Step 3: Create festival page**

Create `src/app/festival/page.tsx`:

```tsx
"use client";

import { useState, useMemo } from "react";
import FestivalCalendar from "@/components/festival/FestivalCalendar";
import FestivalCard from "@/components/festival/FestivalCard";
import { useFestivals } from "@/hooks/useFestivals";

const FestivalPage = () => {
  const { data: festivals = [], isLoading } = useFestivals();
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());

  const filteredFestivals = useMemo(() => {
    return festivals.filter((f) => {
      const startMonth = new Date(f.startDate).getMonth();
      const endMonth = new Date(f.endDate).getMonth();
      return selectedMonth >= startMonth && selectedMonth <= endMonth;
    });
  }, [festivals, selectedMonth]);

  const highlightFestivals = filteredFestivals.filter((f) => f.isHighlight);
  const otherFestivals = filteredFestivals.filter((f) => !f.isHighlight);

  return (
    <div className="pb-4">
      <h1 className="px-4 pt-6 pb-4 text-2xl font-black">안동 축제 캘린더</h1>
      <FestivalCalendar
        festivals={festivals}
        selectedMonth={selectedMonth}
        onMonthSelect={setSelectedMonth}
      />
      <div className="mt-6 px-4">
        {isLoading && <p className="text-center text-gray-400">불러오는 중...</p>}
        {highlightFestivals.length > 0 && (
          <div className="mb-4">
            <h2 className="mb-2 text-lg font-bold text-red-600">🎭 대표 축���</h2>
            <div className="flex flex-col gap-4">
              {highlightFestivals.map((f) => (
                <FestivalCard key={f.id} festival={f} />
              ))}
            </div>
          </div>
        )}
        {otherFestivals.length > 0 && (
          <div>
            <h2 className="mb-2 text-lg font-bold">📅 이달의 행사</h2>
            <div className="flex flex-col gap-4">
              {otherFestivals.map((f) => (
                <FestivalCard key={f.id} festival={f} />
              ))}
            </div>
          </div>
        )}
        {!isLoading && filteredFestivals.length === 0 && (
          <p className="text-center text-gray-400 py-8">
            이 달에는 진행 중인 축제가 없습니다
          </p>
        )}
      </div>
    </div>
  );
};

export default FestivalPage;
```

- [ ] **Step 4: Verify in browser**

```bash
yarn dev
```

Visit /festival → should see monthly calendar + festival cards from mock data.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add festival calendar page with monthly view and festival cards"
```

---

## Task 11: Itinerary System

**Files:**
- Create: `src/components/itinerary/CourseRecommender.tsx`, `src/components/itinerary/ItineraryTimeline.tsx`, `src/components/itinerary/ItineraryList.tsx`, `src/components/itinerary/DaySelector.tsx`
- Create: `src/app/itinerary/page.tsx`, `src/app/itinerary/[id]/page.tsx`

- [ ] **Step 1: Create CourseRecommender component**

Create `src/components/itinerary/CourseRecommender.tsx`:

```tsx
"use client";

import { useMemo } from "react";
import { useQuizStore } from "@/stores/quizStore";
import { useItineraryStore } from "@/stores/itineraryStore";
import { generateItinerary } from "@/lib/utils/itinerary";
import type { CourseTemplate, TravelerType } from "@/types";
import coursesData from "@/lib/mock/courses.json";

const TYPE_LABELS: Record<TravelerType, string> = {
  mz: "MZ 감성",
  family: "가족 체험",
  history: "역사 탐방",
};

interface CourseRecommenderProps {
  onCourseSelected: () => void;
}

const CourseRecommender = ({ onCourseSelected }: CourseRecommenderProps) => {
  const travelerType = useQuizStore((s) => s.travelerType);
  const setItinerary = useItineraryStore((s) => s.setItinerary);
  const courses = coursesData as CourseTemplate[];

  const recommended = useMemo(() => {
    if (!travelerType) return courses;
    return [
      ...courses.filter((c) => c.travelerType === travelerType),
      ...courses.filter((c) => c.travelerType !== travelerType),
    ];
  }, [courses, travelerType]);

  const handleSelect = (course: CourseTemplate) => {
    const id = `itinerary-${Date.now()}`;
    const itinerary = generateItinerary(course, id);
    setItinerary(itinerary);
    onCourseSelected();
  };

  return (
    <div className="px-4">
      <h2 className="mb-3 text-lg font-bold">추천 코스</h2>
      {travelerType && (
        <p className="mb-3 text-sm text-purple-600">
          ✨ {TYPE_LABELS[travelerType]} 유형 추천 코스가 먼저 표시됩니다
        </p>
      )}
      <div className="flex flex-col gap-3">
        {recommended.map((course) => (
          <button
            key={course.id}
            onClick={() => handleSelect(course)}
            className="rounded-xl border-2 border-gray-200 p-4 text-left transition hover:border-blue-400"
          >
            <div className="flex items-center gap-2">
              <span className="rounded bg-blue-100 px-2 py-0.5 text-xs text-blue-700">
                {TYPE_LABELS[course.travelerType]}
              </span>
              <span className="text-xs text-gray-400">
                {course.duration === 1
                  ? "당일"
                  : `${course.duration - 1}박${course.duration}일`}
              </span>
            </div>
            <h3 className="mt-2 font-semibold">{course.title}</h3>
            <p className="mt-1 text-sm text-gray-500">{course.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CourseRecommender;
```

- [ ] **Step 2: Create DaySelector component**

Create `src/components/itinerary/DaySelector.tsx`:

```tsx
"use client";

interface DaySelectorProps {
  totalDays: number;
  selectedDay: number;
  onSelectDay: (day: number) => void;
}

const DaySelector = ({ totalDays, selectedDay, onSelectDay }: DaySelectorProps) => (
  <div className="flex gap-2 px-4">
    {Array.from({ length: totalDays }, (_, i) => i + 1).map((day) => (
      <button
        key={day}
        onClick={() => onSelectDay(day)}
        className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
          selectedDay === day
            ? "bg-blue-600 text-white"
            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
        }`}
      >
        Day {day}
      </button>
    ))}
  </div>
);

export default DaySelector;
```

- [ ] **Step 3: Create ItineraryTimeline component**

Create `src/components/itinerary/ItineraryTimeline.tsx`:

```tsx
"use client";

import type { ItineraryItem, Place, TimeSlot } from "@/types";

const TIME_LABELS: Record<TimeSlot, string> = {
  morning: "오전",
  lunch: "점심",
  afternoon: "오후",
  evening: "저녁",
};

interface ItineraryTimelineProps {
  items: ItineraryItem[];
  placesMap: Map<string, Place>;
  onRemove: (itemId: string) => void;
}

const ItineraryTimeline = ({ items, placesMap, onRemove }: ItineraryTimelineProps) => (
  <div className="px-4">
    {items.length === 0 && (
      <p className="py-8 text-center text-gray-400">
        장소를 추가해주세요
      </p>
    )}
    {items.map((item, index) => {
      const place = placesMap.get(item.placeId);
      if (!place) return null;
      return (
        <div key={item.id} className="relative flex gap-3 pb-4">
          {/* Timeline line */}
          <div className="flex flex-col items-center">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
              {index + 1}
            </div>
            {index < items.length - 1 && (
              <div className="w-0.5 flex-1 bg-blue-200" />
            )}
          </div>
          {/* Content */}
          <div className="flex-1 rounded-lg border border-gray-200 p-3">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs text-blue-600 font-semibold">
                  {TIME_LABELS[item.timeSlot]}
                </span>
                <h4 className="font-semibold">{place.title}</h4>
                <p className="text-xs text-gray-400">{item.duration}분</p>
                {item.note && (
                  <p className="mt-1 text-sm text-gray-500">{item.note}</p>
                )}
              </div>
              <button
                onClick={() => onRemove(item.id)}
                className="text-gray-300 hover:text-red-500"
              >
                ✕
              </button>
            </div>
            {item.travelTimeFromPrev && (
              <p className="mt-1 text-xs text-gray-400">
                🚗 이전 장소에서 약 {item.travelTimeFromPrev}분
              </p>
            )}
          </div>
        </div>
      );
    })}
  </div>
);

export default ItineraryTimeline;
```

- [ ] **Step 4: Create ItineraryList (search + add) component**

Create `src/components/itinerary/ItineraryList.tsx`:

```tsx
"use client";

import { useState, useMemo } from "react";
import { usePlaces } from "@/hooks/usePlaces";
import { useItineraryStore } from "@/stores/itineraryStore";
import type { Place, TimeSlot } from "@/types";

interface ItineraryListProps {
  currentDay: number;
}

const ItineraryList = ({ currentDay }: ItineraryListProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { data: places = [] } = usePlaces();
  const { currentItinerary, addItem } = useItineraryStore();

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return places.filter((p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, places]);

  const handleAddPlace = (place: Place) => {
    if (!currentItinerary) return;
    const dayItems = currentItinerary.days.find((d) => d.day === currentDay)?.items ?? [];
    const timeSlots: TimeSlot[] = ["morning", "lunch", "afternoon", "evening"];
    const nextSlot = timeSlots[Math.min(dayItems.length, timeSlots.length - 1)];

    addItem(currentDay, {
      id: `item-${Date.now()}`,
      placeId: place.id,
      timeSlot: nextSlot,
      duration: 60,
    });
    setSearchQuery("");
    setIsSearchOpen(false);
  };

  return (
    <div className="px-4">
      <button
        onClick={() => setIsSearchOpen(!isSearchOpen)}
        className="mb-3 w-full rounded-lg border-2 border-dashed border-gray-300 py-3 text-sm text-gray-500 hover:border-blue-400 hover:text-blue-500"
      >
        + 장소 검색하여 추가
      </button>
      {isSearchOpen && (
        <div className="mb-4">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="장소명을 검색하세요"
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
            autoFocus
          />
          {searchResults.length > 0 && (
            <div className="mt-2 max-h-60 overflow-y-auto rounded-lg border border-gray-200">
              {searchResults.map((place) => (
                <button
                  key={place.id}
                  onClick={() => handleAddPlace(place)}
                  className="flex w-full items-center gap-3 border-b border-gray-100 px-4 py-3 text-left hover:bg-blue-50"
                >
                  <span className="text-sm font-medium">{place.title}</span>
                  <span className="text-xs text-gray-400">{place.category}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ItineraryList;
```

- [ ] **Step 5: Create itinerary page (list + create)**

Create `src/app/itinerary/page.tsx`:

```tsx
"use client";

import { useState, useMemo } from "react";
import CourseRecommender from "@/components/itinerary/CourseRecommender";
import ItineraryTimeline from "@/components/itinerary/ItineraryTimeline";
import ItineraryList from "@/components/itinerary/ItineraryList";
import DaySelector from "@/components/itinerary/DaySelector";
import { useItineraryStore } from "@/stores/itineraryStore";
import { usePlaces } from "@/hooks/usePlaces";
import { addTravelTimes } from "@/lib/utils/itinerary";
import type { Place } from "@/types";

const ItineraryPage = () => {
  const { currentItinerary, removeItem } = useItineraryStore();
  const { data: places = [] } = usePlaces();
  const [selectedDay, setSelectedDay] = useState(1);
  const [showRecommender, setShowRecommender] = useState(!currentItinerary);

  const placesMap = useMemo(
    () => new Map<string, Place>(places.map((p) => [p.id, p])),
    [places]
  );

  const itineraryWithTravel = useMemo(() => {
    if (!currentItinerary) return null;
    return addTravelTimes(currentItinerary, placesMap);
  }, [currentItinerary, placesMap]);

  const currentDayItems =
    itineraryWithTravel?.days.find((d) => d.day === selectedDay)?.items ?? [];

  if (showRecommender || !currentItinerary) {
    return (
      <div className="pb-4">
        <h1 className="px-4 pt-6 pb-4 text-2xl font-black">일정 만들기</h1>
        <CourseRecommender onCourseSelected={() => setShowRecommender(false)} />
      </div>
    );
  }

  return (
    <div className="pb-4">
      <div className="flex items-center justify-between px-4 pt-6 pb-2">
        <h1 className="text-2xl font-black">{currentItinerary.title}</h1>
        <button
          onClick={() => setShowRecommender(true)}
          className="text-sm text-blue-600"
        >
          다른 코스 보기
        </button>
      </div>
      <div className="mb-4">
        <DaySelector
          totalDays={currentItinerary.duration}
          selectedDay={selectedDay}
          onSelectDay={setSelectedDay}
        />
      </div>
      <ItineraryTimeline
        items={currentDayItems}
        placesMap={placesMap}
        onRemove={(itemId) => removeItem(selectedDay, itemId)}
      />
      <ItineraryList currentDay={selectedDay} />
    </div>
  );
};

export default ItineraryPage;
```

- [ ] **Step 6: Verify in browser**

```bash
yarn dev
```

Visit /itinerary → see course recommender → select a course → see timeline + add/remove places.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add itinerary system with course recommender, timeline, and list editor"
```

---

## Task 12: 3D Exploration (Three.js / R3F)

**Files:**
- Create: `src/components/three/ExploreScene.tsx`, `src/components/three/PlayerController.tsx`, `src/components/three/InfoPoint.tsx`
- Create: `src/components/three/scenes/HahoeScene.tsx`, `src/components/three/scenes/WolyeongScene.tsx`, `src/components/three/scenes/JjimdakScene.tsx`
- Create: `src/app/explore/[placeId]/page.tsx`

- [ ] **Step 1: Create PlayerController**

Create `src/components/three/PlayerController.tsx`:

```tsx
"use client";

import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const MOVE_SPEED = 5;
const LOOK_SPEED = 0.002;

const PlayerController = () => {
  const { camera, gl } = useThree();
  const keys = useRef<Set<string>>(new Set());
  const isPointerLocked = useRef(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => keys.current.add(e.key.toLowerCase());
    const onKeyUp = (e: KeyboardEvent) => keys.current.delete(e.key.toLowerCase());

    const onPointerLockChange = () => {
      isPointerLocked.current = document.pointerLockElement === gl.domElement;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isPointerLocked.current) return;
      camera.rotation.y -= e.movementX * LOOK_SPEED;
      camera.rotation.x -= e.movementY * LOOK_SPEED;
      camera.rotation.x = Math.max(
        -Math.PI / 3,
        Math.min(Math.PI / 3, camera.rotation.x)
      );
    };

    const onClick = () => {
      if (!isPointerLocked.current) {
        gl.domElement.requestPointerLock();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    document.addEventListener("pointerlockchange", onPointerLockChange);
    document.addEventListener("mousemove", onMouseMove);
    gl.domElement.addEventListener("click", onClick);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      document.removeEventListener("pointerlockchange", onPointerLockChange);
      document.removeEventListener("mousemove", onMouseMove);
      gl.domElement.removeEventListener("click", onClick);
    };
  }, [camera, gl]);

  useFrame((_, delta) => {
    const direction = new THREE.Vector3();
    const forward = new THREE.Vector3();
    camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();

    const right = new THREE.Vector3();
    right.crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();

    if (keys.current.has("w") || keys.current.has("arrowup")) direction.add(forward);
    if (keys.current.has("s") || keys.current.has("arrowdown")) direction.sub(forward);
    if (keys.current.has("d") || keys.current.has("arrowright")) direction.add(right);
    if (keys.current.has("a") || keys.current.has("arrowleft")) direction.sub(right);

    if (direction.length() > 0) {
      direction.normalize();
      camera.position.addScaledVector(direction, MOVE_SPEED * delta);
    }
  });

  return null;
};

export default PlayerController;
```

- [ ] **Step 2: Create InfoPoint component**

Create `src/components/three/InfoPoint.tsx`:

```tsx
"use client";

import { useState } from "react";
import { Html } from "@react-three/drei";
import type { InfoPoint3D } from "@/types";

interface InfoPointProps {
  point: InfoPoint3D;
}

const InfoPoint = ({ point }: InfoPointProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <group position={point.position}>
      {/* Floating marker */}
      <mesh onClick={() => setIsOpen(!isOpen)}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.5} />
      </mesh>
      {/* Info popup */}
      {isOpen && (
        <Html center distanceFactor={10}>
          <div className="w-64 rounded-xl bg-white p-4 shadow-xl">
            <h3 className="font-bold text-gray-900">{point.title}</h3>
            <p className="mt-1 text-sm text-gray-600">{point.description}</p>
            {point.imageUrl && (
              <img
                src={point.imageUrl}
                alt={point.title}
                className="mt-2 rounded-lg"
              />
            )}
            <button
              onClick={() => setIsOpen(false)}
              className="mt-2 text-xs text-gray-400 hover:text-gray-600"
            >
              닫기
            </button>
          </div>
        </Html>
      )}
    </group>
  );
};

export default InfoPoint;
```

- [ ] **Step 3: Create HahoeScene**

Create `src/components/three/scenes/HahoeScene.tsx`:

```tsx
"use client";

import InfoPoint from "../InfoPoint";
import type { InfoPoint3D } from "@/types";

const INFO_POINTS: InfoPoint3D[] = [
  {
    id: "hahoe-1",
    position: [3, 1.5, -5],
    title: "충효당",
    description: "겸암 류운룡 선생의 종택. 보물 제414호로 하회마을의 대표 고택.",
    linkedPlaceId: "place-001",
  },
  {
    id: "hahoe-2",
    position: [-4, 1.5, -8],
    title: "양진당",
    description: "풍산 류씨 대종택. 보물 제306호. 조선 초기 건축 양식을 잘 보여준다.",
    linkedPlaceId: "place-001",
  },
  {
    id: "hahoe-3",
    position: [0, 1.5, -12],
    title: "하회별신굿탈놀이 공연장",
    description: "UNESCO 무형유산. 매주 주말 오후 2시 공연. 예매 불필요, 현장 관람 가능.",
    linkedPlaceId: "place-006",
  },
];

const HahoeScene = () => (
  <>
    {/* Ground */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
      <planeGeometry args={[50, 50]} />
      <meshStandardMaterial color="#8B7355" />
    </mesh>

    {/* Simple buildings */}
    {[
      { pos: [3, 1, -5] as [number, number, number], size: [4, 2, 3] as [number, number, number] },
      { pos: [-4, 1, -8] as [number, number, number], size: [3, 2, 4] as [number, number, number] },
      { pos: [0, 1, -12] as [number, number, number], size: [5, 2, 3] as [number, number, number] },
      { pos: [-7, 0.8, -3] as [number, number, number], size: [3, 1.6, 3] as [number, number, number] },
      { pos: [6, 0.8, -10] as [number, number, number], size: [3, 1.6, 2] as [number, number, number] },
    ].map((b, i) => (
      <mesh key={i} position={b.pos}>
        <boxGeometry args={b.size} />
        <meshStandardMaterial color="#D4A574" />
      </mesh>
    ))}

    {/* Roofs */}
    {[
      { pos: [3, 2.3, -5] as [number, number, number], size: [4.5, 0.3, 3.5] as [number, number, number] },
      { pos: [-4, 2.3, -8] as [number, number, number], size: [3.5, 0.3, 4.5] as [number, number, number] },
      { pos: [0, 2.3, -12] as [number, number, number], size: [5.5, 0.3, 3.5] as [number, number, number] },
    ].map((r, i) => (
      <mesh key={i} position={r.pos}>
        <boxGeometry args={r.size} />
        <meshStandardMaterial color="#4A4A4A" />
      </mesh>
    ))}

    {/* Trees */}
    {[
      [-2, 0, -2],
      [5, 0, -3],
      [-6, 0, -14],
      [8, 0, -7],
    ].map(([x, y, z], i) => (
      <group key={i} position={[x, y, z]}>
        <mesh position={[0, 1, 0]}>
          <cylinderGeometry args={[0.15, 0.2, 2]} />
          <meshStandardMaterial color="#5D4037" />
        </mesh>
        <mesh position={[0, 2.5, 0]}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshStandardMaterial color="#2E7D32" />
        </mesh>
      </group>
    ))}

    {/* Info points */}
    {INFO_POINTS.map((point) => (
      <InfoPoint key={point.id} point={point} />
    ))}
  </>
);

export default HahoeScene;
```

- [ ] **Step 4: Create WolyeongScene**

Create `src/components/three/scenes/WolyeongScene.tsx`:

```tsx
"use client";

import InfoPoint from "../InfoPoint";
import type { InfoPoint3D } from "@/types";

const INFO_POINTS: InfoPoint3D[] = [
  {
    id: "wol-1",
    position: [0, 2, -8],
    title: "월영교",
    description: "국내 최장 목책 인도교(387m). 야간 LED 조명으로 안동의 대표 야경 명소.",
    linkedPlaceId: "place-002",
  },
  {
    id: "wol-2",
    position: [-5, 1.5, -3],
    title: "월영야행 포토존",
    description: "월영야행 축제 기간 운영. 전통 등불과 포토존에서 인생 사진 촬영 가능.",
  },
  {
    id: "wol-3",
    position: [6, 1.5, -5],
    title: "안동호 산책로",
    description: "안동호를 따라 걷는 산책로. 월영교와 함께 야경 명소.",
  },
];

const WolyeongScene = () => (
  <>
    {/* Ground (darker for night mood) */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
      <planeGeometry args={[60, 60]} />
      <meshStandardMaterial color="#2C3E50" />
    </mesh>

    {/* Water */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, -10]}>
      <planeGeometry args={[60, 30]} />
      <meshStandardMaterial color="#1A5276" transparent opacity={0.8} />
    </mesh>

    {/* Bridge */}
    <mesh position={[0, 1, -8]}>
      <boxGeometry args={[30, 0.3, 2]} />
      <meshStandardMaterial color="#8B4513" />
    </mesh>
    {/* Bridge railings */}
    {Array.from({ length: 20 }, (_, i) => (
      <mesh key={i} position={[-14 + i * 1.5, 1.6, -8 + (i % 2 === 0 ? 1 : -1)]}>
        <boxGeometry args={[0.1, 1, 0.1]} />
        <meshStandardMaterial color="#A0522D" />
      </mesh>
    ))}

    {/* Lanterns */}
    {[-10, -5, 0, 5, 10].map((x, i) => (
      <group key={i} position={[x, 2.5, -8]}>
        <mesh>
          <sphereGeometry args={[0.3, 8, 8]} />
          <meshStandardMaterial
            color="#FFD700"
            emissive="#FFD700"
            emissiveIntensity={0.8}
          />
        </mesh>
        <pointLight color="#FFD700" intensity={2} distance={5} />
      </group>
    ))}

    {/* Ambient night lighting */}
    <ambientLight intensity={0.15} />
    <pointLight position={[0, 10, 0]} intensity={0.3} color="#4169E1" />

    {INFO_POINTS.map((point) => (
      <InfoPoint key={point.id} point={point} />
    ))}
  </>
);

export default WolyeongScene;
```

- [ ] **Step 5: Create JjimdakScene**

Create `src/components/three/scenes/JjimdakScene.tsx`:

```tsx
"use client";

import InfoPoint from "../InfoPoint";
import type { InfoPoint3D } from "@/types";

const INFO_POINTS: InfoPoint3D[] = [
  {
    id: "jjim-1",
    position: [-3, 1.5, -4],
    title: "안동찜닭 본가",
    description: "안동찜닭의 원조. 매콤달콤한 찜닭과 당면이 일품. 평일에도 줄을 서야 할 정도로 인기.",
    linkedPlaceId: "place-012",
  },
  {
    id: "jjim-2",
    position: [3, 1.5, -7],
    title: "안동 중앙신시���",
    description: "안동의 중심 전통시장. 찜닭골목 외에도 다양한 먹거리와 볼거리가 가득.",
    linkedPlaceId: "place-020",
  },
  {
    id: "jjim-3",
    position: [0, 1.5, -10],
    title: "간고등어 골목",
    description: "안동의 또 다른 별미 간고등어. 짭짤하게 간이 밴 고등어구이가 밥도둑.",
    linkedPlaceId: "place-007",
  },
];

const JjimdakScene = () => (
  <>
    {/* Ground - market street */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
      <planeGeometry args={[40, 40]} />
      <meshStandardMaterial color="#808080" />
    </mesh>

    {/* Market alley (road) */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -7]}>
      <planeGeometry args={[4, 30]} />
      <meshStandardMaterial color="#696969" />
    </mesh>

    {/* Buildings (shops) - left side */}
    {[-3, -3, -3, -3, -3].map((x, i) => (
      <mesh key={`l-${i}`} position={[x, 1.5, -2 - i * 3]}>
        <boxGeometry args={[3, 3, 2.5]} />
        <meshStandardMaterial color={i % 2 === 0 ? "#E8D5B7" : "#D4A574"} />
      </mesh>
    ))}

    {/* Buildings (shops) - right side */}
    {[3, 3, 3, 3, 3].map((x, i) => (
      <mesh key={`r-${i}`} position={[x, 1.5, -2 - i * 3]}>
        <boxGeometry args={[3, 3, 2.5]} />
        <meshStandardMaterial color={i % 2 === 0 ? "#D4A574" : "#E8D5B7"} />
      </mesh>
    ))}

    {/* Shop signs */}
    {[-3, 3].map((x, sideIdx) =>
      [0, 1, 2].map((i) => (
        <mesh key={`sign-${sideIdx}-${i}`} position={[x + (sideIdx === 0 ? 1.5 : -1.5), 2.5, -3 - i * 3]}>
          <boxGeometry args={[0.8, 0.5, 0.1]} />
          <meshStandardMaterial color="#C0392B" />
        </mesh>
      ))
    )}

    {INFO_POINTS.map((point) => (
      <InfoPoint key={point.id} point={point} />
    ))}
  </>
);

export default JjimdakScene;
```

- [ ] **Step 6: Create ExploreScene wrapper**

Create `src/components/three/ExploreScene.tsx`:

```tsx
"use client";

import { Suspense, lazy } from "react";
import { Canvas } from "@react-three/fiber";
import { Sky } from "@react-three/drei";
import PlayerController from "./PlayerController";

const SCENES: Record<string, React.ComponentType> = {
  "place-001": lazy(() => import("./scenes/HahoeScene")),
  "place-002": lazy(() => import("./scenes/WolyeongScene")),
  "place-003": lazy(() => import("./scenes/JjimdakScene")),
};

interface ExploreSceneProps {
  placeId: string;
}

const ExploreScene = ({ placeId }: ExploreSceneProps) => {
  const SceneComponent = SCENES[placeId];

  if (!SceneComponent) {
    return (
      <div className="flex h-full items-center justify-center">
        <p className="text-gray-500">이 장소는 3D 체험을 지원하지 않습니다</p>
      </div>
    );
  }

  return (
    <Canvas camera={{ position: [0, 1.7, 5], fov: 60 }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={0.8} />
      <Sky sunPosition={[100, 20, 100]} />
      <Suspense fallback={null}>
        <SceneComponent />
      </Suspense>
      <PlayerController />
    </Canvas>
  );
};

export default ExploreScene;
```

- [ ] **Step 7: Create explore page**

Create `src/app/explore/[placeId]/page.tsx`:

```tsx
"use client";

import { use } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePlace } from "@/hooks/usePlaces";

// Dynamic import to avoid SSR issues with Three.js
const ExploreScene = dynamic(
  () => import("@/components/three/ExploreScene"),
  { ssr: false }
);

const ExplorePage = ({ params }: { params: Promise<{ placeId: string }> }) => {
  const { placeId } = use(params);
  const { data: place } = usePlace(placeId);

  return (
    <div className="relative h-screen w-full">
      {/* Back button overlay */}
      <div className="absolute left-4 top-4 z-10">
        <Link
          href="/home"
          className="rounded-full bg-white/90 px-4 py-2 text-sm font-semibold shadow backdrop-blur"
        >
          ← 돌��가기
        </Link>
      </div>

      {/* Place name overlay */}
      {place && (
        <div className="absolute bottom-8 left-4 right-4 z-10">
          <div className="rounded-xl bg-white/90 p-4 shadow backdrop-blur">
            <h2 className="text-lg font-bold">{place.title}</h2>
            <p className="text-sm text-gray-600">
              클릭하여 둘러보기 · WASD로 이동 · ESC로 마우스 해제
            </p>
          </div>
        </div>
      )}

      {/* 3D Scene */}
      <ExploreScene placeId={placeId} />
    </div>
  );
};

export default ExplorePage;
```

- [ ] **Step 8: Verify in browser**

```bash
yarn dev
```

Visit /explore/place-001 → should see 3D 하회마을 scene with WASD movement and clickable info points.

- [ ] **Step 9: Commit**

```bash
git add -A
git commit -m "feat: add 3D exploration with Three.js scenes for Hahoe, Wolyeong, Jjimdak"
```

---

## Task 13: My Page (Auth + Reviews + Saved Itineraries)

**Files:**
- Create: `src/app/mypage/page.tsx`
- Create: `src/app/auth/callback/route.ts`

- [ ] **Step 1: Create auth callback route**

Create `src/app/auth/callback/route.ts`:

```ts
import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const GET = async (request: Request) => {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");

  if (code) {
    const supabase = await createServerSupabaseClient();
    await supabase.auth.exchangeCodeForSession(code);
  }

  return NextResponse.redirect(`${origin}/mypage`);
};
```

- [ ] **Step 2: Create mypage**

Create `src/app/mypage/page.tsx`:

```tsx
"use client";

import { useAuth } from "@/hooks/useAuth";
import { useQuizStore } from "@/stores/quizStore";
import { useRouter } from "next/navigation";
import type { TravelerType } from "@/types";

const TYPE_LABELS: Record<TravelerType, { title: string; emoji: string }> = {
  mz: { title: "감성 트립 여행자", emoji: "✨" },
  family: { title: "함께 체험 여행자", emoji: "👨‍👩���👧‍👦" },
  history: { title: "깊이 탐방 여행자", emoji: "🏛️" },
};

const MyPage = () => {
  const { user, loading, signInWithKakao, signOut } = useAuth();
  const { travelerType, resetQuiz } = useQuizStore();
  const router = useRouter();

  const typeInfo = travelerType ? TYPE_LABELS[travelerType] : null;

  return (
    <div className="px-4 pb-4">
      <h1 className="pt-6 pb-6 text-2xl font-black">마이페이지</h1>

      {/* Auth section */}
      <div className="mb-6 rounded-xl border border-gray-200 p-4">
        {loading ? (
          <p className="text-gray-400">로딩 중...</p>
        ) : user ? (
          <div>
            <p className="font-semibold">{user.email ?? "카카오 사용자"}</p>
            <button
              onClick={signOut}
              className="mt-2 text-sm text-red-500 hover:underline"
            >
              로그아웃
            </button>
          </div>
        ) : (
          <div>
            <p className="mb-3 text-sm text-gray-500">
              로그인하면 일정 저장, 리뷰 작성이 가능합니다
            </p>
            <button
              onClick={signInWithKakao}
              className="w-full rounded-lg bg-yellow-400 py-3 font-semibold text-gray-900 hover:bg-yellow-500"
            >
              카카오로 로그인
            </button>
          </div>
        )}
      </div>

      {/* Traveler type section */}
      <div className="mb-6 rounded-xl border border-gray-200 p-4">
        <h2 className="mb-2 font-bold">내 여행자 유형</h2>
        {typeInfo ? (
          <div className="flex items-center gap-3">
            <span className="text-3xl">{typeInfo.emoji}</span>
            <span className="text-lg font-semibold">{typeInfo.title}</span>
          </div>
        ) : (
          <p className="text-sm text-gray-400">아직 퀴즈를 하지 않았습니다</p>
        )}
        <button
          onClick={() => {
            resetQuiz();
            router.push("/quiz");
          }}
          className="mt-3 text-sm text-blue-600 hover:underline"
        >
          {typeInfo ? "유형 다시 테스트하기" : "퀴즈 시작하기"}
        </button>
      </div>

      {/* Saved itineraries placeholder */}
      <div className="mb-6 rounded-xl border border-gray-200 p-4">
        <h2 className="mb-2 font-bold">저장한 일정</h2>
        {user ? (
          <p className="text-sm text-gray-400">저장한 일정이 없습니다</p>
        ) : (
          <p className="text-sm text-gray-400">로그인 후 이용 가능합니다</p>
        )}
      </div>

      {/* Reviews placeholder */}
      <div className="rounded-xl border border-gray-200 p-4">
        <h2 className="mb-2 font-bold">내 리뷰</h2>
        {user ? (
          <p className="text-sm text-gray-400">작성한 리뷰가 ���습니다</p>
        ) : (
          <p className="text-sm text-gray-400">로그인 후 이용 가능합니다</p>
        )}
      </div>
    </div>
  );
};

export default MyPage;
```

- [ ] **Step 3: Verify in browser**

```bash
yarn dev
```

Visit /mypage → see auth section + traveler type + placeholder sections.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add mypage with auth, traveler type display, and placeholder sections"
```

---

## Task 14: Integration + Polish

**Files:**
- Create: `src/app/home/layout.tsx` (hide bottom nav on explore pages)
- Modify: `src/app/layout.tsx`
- Create: `.env.example`

- [ ] **Step 1: Hide BottomNav on 3D explore pages**

Update `src/app/layout.tsx` to conditionally show BottomNav:

```tsx
import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/common/Providers";
import BottomNav from "@/components/common/BottomNav";

export const metadata: Metadata = {
  title: "Trip Around — 안동 여행",
  description:
    "안동의 축제·맛집·전통체험을 3D로 둘러보고, 나만의 일정을 만드는 관광 서비스",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="ko">
      <body>
        <Providers>
          <main className="pb-16">{children}</main>
          <BottomNav />
        </Providers>
      </body>
    </html>
  );
};

export default RootLayout;
```

Create `src/app/explore/layout.tsx` to hide nav on explore:

```tsx
const ExploreLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="fixed inset-0 z-50">{children}</div>
);

export default ExploreLayout;
```

- [ ] **Step 2: Run all tests**

```bash
yarn test:run
```

Expected: All tests pass.

- [ ] **Step 3: Verify full flow in browser**

```bash
yarn dev
```

Full flow check:
1. `/` → redirects to `/quiz`
2. Complete quiz → result card → "안동 탐색 시작하기"
3. `/home` → map with filters, place cards
4. Click place with 3D → "3D 둘러보기" → `/explore/place-001`
5. `/festival` → calendar + festival cards
6. `/itinerary` → select course → timeline + add/remove
7. `/mypage` → auth + traveler type

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add explore layout and integration polish"
```

- [ ] **Step 5: Push to GitHub**

```bash
git push origin main
```
