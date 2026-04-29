# Trip Around — Design Handoff

> 안동 관광 웹앱 — 한국관광공사 공모전 (웹·앱 부문)
> 시안: `prototype/Trip Around.html` (브라우저로 직접 열어 픽셀 참조)

---

## How to use this folder (Claude Code)

1. **`prototype/Trip Around.html`** 을 브라우저로 직접 열어보세요. 이게 비주얼·인터랙션의 단일 진실 공급원(source of truth)입니다. 모든 의사결정에 모호한 게 있으면 시안을 다시 봅니다.
2. **`tailwind.config.ts`** 와 **`globals.css`** 를 프로젝트에 복사. 토큰은 이미 prepended 되어 있어서 추가 작업 없이 바로 사용 가능.
3. **`specs/*.md`** 화면별 명세서를 한 번에 하나씩 구현. 각 명세서는 (1) 시안 스크린샷 (2) 구조 (3) 상태 변형 (4) 인터랙션 (5) 데이터 셰이프 순서.
4. **`screenshots/`** 의 PNG들을 시각 참조로 사용.

**시안 코드는 React + inline CSS 로 만들어졌습니다 (단일 HTML 파일 프로토타입).** Tailwind + Next.js 컴포넌트로 옮기면서 다음 규칙을 지키세요:

- 인라인 스타일 → Tailwind 클래스
- `style={{ background: 'var(--andong-red)' }}` → `className="bg-andong-red"`
- React state는 그대로 유지 (Zustand나 React Query로 옮길지는 아키텍처에 따라)
- Korean copy는 1:1로 그대로 (의역하지 마세요)

---

## 디자인 시스템 개요

### 베이스 + 오버레이 구조

이 프로젝트는 두 개의 시스템을 겹쳐 씁니다:

1. **Tamagotchi (베이스)** — 별도 레포에 있는 디자인 시스템. 12-step Radix 색 스케일, Inter + Silkscreen, Tamagui spring motion, 컴포넌트 프리미티브.
2. **Andong dancheong (오버레이)** — 이 프로젝트의 브랜드 레이어. 한국 전통 단청 5색을 시멘틱 토큰 위에 덮어 씌웁니다.

**규칙: Andong 토큰이 Tamagotchi 토큰을 *오버라이드* 합니다. 새 색을 만들지 말 것.**

| Role | Token | Hex | 용도 |
|---|---|---|---|
| Primary accent | `andong-red` | `#C8403C` | CTA, 활성 상태, 핵심 강조 |
| Secondary | `andong-indigo` | `#1B3A57` | 야경/뷰 카테고리, 헤더 |
| Festival | `andong-gold` | `#D9A441` | 축제 펄스, "라이브" 상태 |
| History | `andong-sage` | `#4A6B3A` | 유적·서원 카테고리 |
| Page bg | `andong-paper` | `#F4ECDC` | **모든 페이지 기본 배경 (한지)** |
| Foreground | `andong-ink` | `#2A2118` | 본문 (warm black, 순흑X) |
| Stamp/seal | `andong-stamp` | `#B0322D` | 도장 모티프 |

**카테고리 색 매핑 (지도 핀, 칩, 카드 액센트에서 일관되게 사용):**

```
spot       → andong-indigo  (관광 명소)
food       → andong-red     (맛집)
experience → andong-gold    (전통 체험)
history    → andong-sage    (역사·유적)
stay       → #7A5C3F        (한옥 스테이 — earthen)
```

**여행자 유형 색 매핑:**

```
MZ      → pink-9 (#E93D82)     SNS·트렌드 우선
FAMILY  → blue-9 (#0090FF)     접근성·안전
HISTORY → andong-sage (#4A6B3A) 깊이·콘텍스트
```

### 타이포그래피

세 폰트를 역할별로 분리:

- **`Noto Serif KR`** (`font-serif`) — 한글 헤드라인. 모든 H1, H2, 장소명, 축제명. 이게 안동의 무게감을 만듭니다.
- **`Noto Sans KR`** (`font-kr`, default) — 한글 본문. 설명, 리스트, UI 라벨.
- **`Silkscreen`** (`font-display`) — Latin 픽셀 액센트만. eyebrow 라벨 ("01 ▸", "QUIZ", "LIVE"), 메타데이터, 영문 카테고리. **한글에 Silkscreen 사용 금지.**
- **`Inter`** (`font-sans`) — Latin 본문 (영문 사용자 대비).

**중요한 컴포지션 패턴:** 한글 헤드라인 + Silkscreen eyebrow. 예시:

```jsx
<div>
  <span className="eyebrow">▸ this month</span>
  <h2 className="font-serif text-3xl font-bold tracking-tighter">
    안동국제탈춤페스티벌
  </h2>
</div>
```

### 모션

- 모든 인터랙션은 `ease-spring` (Tamagui 스프링) — 짧지만 lively
- `dur-base` (180ms)가 기본. 패널 슬라이드는 `dur-slow` (280ms).
- 축제 펄스: `animate-pulse-gold` 2초 무한 루프

### 가드레일 (이렇게 하지 마세요)

- ❌ AI 슬롭 그라디언트 풀 페이지 배경 — `andong-paper` 한지 베이스만 사용
- ❌ 이모지를 UI 아이콘으로 사용 — 시안의 `Ico` SVG 시스템 그대로 유지 (시안 `primitives.jsx` 의 `I` 객체 참조)
- ❌ `Inter`로 한글 렌더링 — 항상 `Noto Sans/Serif KR`
- ❌ `Silkscreen`으로 한글 렌더링 — Latin 전용
- ❌ 둥근 모서리 + 좌측 컬러 보더 컨테이너 — 카드는 평면적이고 균일한 보더로
- ❌ 이미지 자리에 SVG 일러스트 자체생성 — placeholder 박스 (`bg-bg-muted`)로 두고 실 이미지 수급 대기
- ❌ 새로운 색 추가 — 토큰에 없으면 토큰 먼저 추가

---

## 화면 구현 우선순위

각 화면은 `specs/` 의 마크다운 파일로 상세 명세화되어 있습니다.

### Phase 1 — 핵심 흐름 (먼저 구현)
1. **`specs/01-onboarding-quiz.md`** — 첫 방문 퀴즈 (3문항 → 여행자 유형)
2. **`specs/02-map-home.md`** — 홈 (안동 일러스트 지도 + 카테고리 필터)
3. **`specs/03-place-card.md`** — 장소 카드 시트 (지도 핀 탭 시)

### Phase 2 — 차별화 기능
4. **`specs/04-festival-timeline.md`** — 축제 캘린더 (★ 핵심 차별화)
5. **`specs/05-itinerary-builder.md`** — 일정 빌더 (드래그·시간 추정)
6. **`specs/06-3d-experience.md`** — 3D 한옥 뷰어 (R3F)

### Phase 3 — 마이 + 데스크탑
7. **`specs/07-mypage.md`** — 마이페이지
8. **`specs/08-desktop-layout.md`** — 데스크탑 3-pane 레이아웃

각 화면을 끝낼 때마다 시안의 해당 화면과 비교하세요. 픽셀 단위 일치는 필요 없지만 **레이아웃 구조, 정보 위계, 마이크로카피**는 1:1로 가져가세요.

---

## 데이터 셰이프

시안에서 사용한 mock 데이터는 `prototype/data.jsx`. 실제 API 통합 시 다음 셰이프를 유지:

```ts
type Place = {
  id: string;
  name: string;          // 한글
  cat: 'spot' | 'food' | 'experience' | 'history' | 'stay';
  type: string;          // 세부 분류 ("야경 명소", "유적·전통마을" 등)
  x: number;             // 일러스트 지도상 % 좌표 (실 좌표는 lat/lng 별도)
  y: number;
  lat?: number;          // 카카오맵 통합 시
  lng?: number;
  rating: number;        // 0-5
  reviews: number;
  hot?: boolean;         // 인기 핀 표시
  has3d?: boolean;       // 3D 뷰 가능
  desc: string;
  tags: string[];
  best: ('MZ' | 'FAMILY' | 'HISTORY')[];  // 추천 여행자 유형
  img: string;           // 현재는 이모지 placeholder, 실 데이터에서는 url
};

type Festival = {
  id: string;
  name: string;
  short: string;         // 카드용 짧은 이름
  month: number;         // 1-12
  days: string;          // "5.1 ~ 5.5"
  status: 'live' | 'upcoming' | 'ended' | 'signature';
  color: string;         // 액센트 색
  desc: string;
};

type TravelerType = 'MZ' | 'FAMILY' | 'HISTORY';

type ItineraryItem = {
  time: string;          // "10:00", "점심", "추가" 등
  placeId: string;
  note?: string;
};

type ItineraryDay = {
  day: number;           // 1, 2, 3
  label: string;         // "DAY 1 — 도착·시내"
  items: ItineraryItem[];
};
```

---

## 한국관광공사 OpenAPI 매핑 가이드

공모전 요건이므로 한국관광공사 TourAPI 4.0 응답을 위 셰이프로 변환하는 어댑터를 작성하세요. 안동 지역코드: `area=35`(경상북도) + `sigungu=2`(안동시).

| TourAPI 필드 | Place 필드 |
|---|---|
| `contentid` | `id` |
| `title` | `name` |
| `cat1`/`cat2`/`cat3` | `cat` (매핑 테이블 필요) |
| `mapx`, `mapy` | `lng`, `lat` |
| `firstimage` | `img` |
| `overview` (상세조회) | `desc` |

---

## 책임 범위 (이 핸드오프가 *다루지 않는* 것)

- **인증/계정** — 시안에 로그인 화면 없음. 기존 아키텍처 따름.
- **결제/예약** — 외부 링크로 위임 가정.
- **다국어** — 한글 단일.
- **백엔드 스키마** — 위 데이터 셰이프만 보장하면 OK.
- **3D 모델** — placeholder. 실 모델은 별도 수급.

---

## 질문이 생기면

시안과 명세서가 충돌할 경우 **시안이 우선**입니다. 시안에도 답이 없으면 디자이너에게 물어보세요. 추측으로 새 패턴을 만들지 마세요.
