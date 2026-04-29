# 05 — Itinerary Builder

> 일정 빌더. 드래그 가능한 시간 슬롯 + 자동 이동시간 + 1/2/3일 토글.

**시안 위치:** 모바일 세 번째 폰 → "내 일정" 탭
**스크린샷:** `screenshots/05-itinerary.png`

---

## 목적

선택한 장소들을 시간순 일정으로. 단순 리스트가 아니라 **시간감**을 보여주는 게 핵심.

## 레이아웃

```
┌──────────────────────────────────────┐
│ Header: "내 안동 여행"                │
│ Duration toggle: [1일][2일][3일]      │
├──────────────────────────────────────┤
│ DAY 1 — 도착·시내 ────────────       │ section
│  10:00 ┃                              │
│   ●━━━━┫ 하회마을                     │ time + line + card
│   │    ┃ 유적·전통마을 · 90분         │
│   │    ┃                              │
│   │    ↓ 차량 18분                   │ travel hint
│   │                                   │
│  12:00 ┃                              │
│   ●━━━━┫ 안동찜닭골목 (점심)          │
│   ...                                 │
├──────────────────────────────────────┤
│ + 장소 추가                           │
└──────────────────────────────────────┘
```

## 핵심 요소

### Duration toggle
- 3 segment control (`TweakRadio` 스타일)
- 변경 시 템플릿 일정 로드 (`ITINERARY_TEMPLATES[`${type}_${duration}`]`)
- 기존 커스텀이 있으면 confirm

### Day section
- "DAY N — {label}" Noto Serif KR + Silkscreen "DAY N"
- 일자별 색 액센트 (DAY 1: red, DAY 2: indigo, DAY 3: sage)

### 시간 슬롯
- 좌측: 시간 (Silkscreen Latin numerals, "10:00") — 18px
- 중앙: 수직선 + 도트 (시작점 큰 도트, 카테고리 색)
- 우측: 장소 카드 (작은, 좌측에 카테고리 색 4px 바)
- 카드 내용: 장소명 (h5), 카테고리 + 예상 소요시간

### 이동시간 힌트
- 카드 사이 작은 회색 라인
- "🚗 차량 18분" / "🚶 도보 7분"
- 카카오 길찾기 API 통합 (실 데이터)

### 추가/편집
- 카드 길게 누르기 → 드래그 모드 (re-order)
- 우상단 "..." → 삭제 / 시간 변경 / 메모 추가
- 하단 "+ 장소 추가" 버튼 → 지도로 이동

## 인터랙션

- 드래그 reorder: `framer-motion` Reorder 또는 `dnd-kit`
- 드롭 시: 자동으로 시간 재계산 (이동시간 포함)
- 빈 일정: "DAY 1을 시작해보세요" + "지도에서 장소 고르기" CTA
- 공유: 우상단 공유 아이콘 → URL 또는 카카오톡

## 데이터

```ts
type Itinerary = {
  id: string;
  duration: 1 | 2 | 3;
  travelerType: TravelerType;
  days: ItineraryDay[];
  createdAt: string;
  updatedAt: string;
};
```

서버 저장 (Supabase) + localStorage 백업. 비로그인 시 localStorage only.

## 빈 상태

- 첫 진입: 여행자 유형 기준 추천 템플릿 자동 로드
- "이걸 그대로 쓸게요" / "처음부터 만들기" 선택지

## 변형

시안에서는 단일. 가능한 변형:
- 가로 타임라인 (스와이프, 데스크탑 친화)
- 지도 + 일정 split view (데스크탑)

## 접근성

- 드래그는 키보드도 가능해야 함 (`dnd-kit` 권장)
- 시간 슬롯: `<li>` semantic
- 이동시간: `aria-label="다음 장소까지 차량으로 18분"`
