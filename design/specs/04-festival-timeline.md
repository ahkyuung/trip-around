# 04 — Festival Timeline (★ 차별화 핵심)

> 안동의 1년을 한눈에. 월별 축제·계절 명물을 추천 우선순위로.

**시안 위치:** 모바일 세 번째 폰 (라벨: `FESTIVAL + ITINERARY`), Festival 탭
**스크린샷:** `screenshots/04-festival-timeline.png`

---

## 왜 중요한가

안동의 USP는 **계절성**입니다. 봄 벚꽃, 여름 별신굿, 9-10월 국제탈춤페스티벌, 가을 단풍, 겨울 빙등제. 이 화면이 "안동 여행을 *언제* 갈까"의 답을 줍니다.

다른 관광 앱과의 차별점: 일반 캘린더가 아니라 **현재 월 → 미래 → 과거** 순으로 정렬된 큐레이션 타임라인.

## 레이아웃

```
┌──────────────────────────────────────┐
│ Status bar                           │
├──────────────────────────────────────┤
│ Header: "12개월의 안동"              │
│  └ subtitle: 지금부터 1년치 추천     │
├──────────────────────────────────────┤
│ 월 리본 (가로 스크롤, 스티키)        │ 56px
│  [3] [4] [5●] [6] [7] [8] [9] ...    │ ●는 현재 월
├──────────────────────────────────────┤
│                                      │
│  THIS MONTH ─────────────────        │ section divider
│                                      │
│  ┌───────────────────────────────┐  │
│  │ ● LIVE (gold pulse)           │  │ 라이브 카드 (큰)
│  │ 안동국제탈춤페스티벌          │  │ Noto Serif KR
│  │ 9.27 ~ 10.6                   │  │
│  │ 하회마을 일대                 │  │
│  │ [상세보기]                    │  │
│  └───────────────────────────────┘  │
│                                      │
│  ┌───────────────┐ ┌───────────────┐│
│  │ 5월 별빛야행   │ │ 봄꽃 산책로  ││ 일반 카드
│  │ ENDED         │ │ SIGNATURE    ││
│  └───────────────┘ └───────────────┘│
│                                      │
│  COMING UP ──────────────            │
│  ...                                 │
│  PREVIOUS ───────────                │
│  ...                                 │
└──────────────────────────────────────┘
```

## 월 리본

- 12개 셀, 각 56x56
- 셀 내용: 큰 숫자 (월), 아래 작은 한글 ("5월")
- 현재 월: `bg-andong-red text-white`, 펄스 외곽
- 축제가 있는 월: 하단에 작은 골드 도트
- 탭 시 해당 월 섹션으로 스크롤
- 좌우 끝 페이드 (스크롤 가능 힌트)

## 축제 카드

### 라이브 (`status: 'live'`)
- 대형 카드 (full width)
- 좌상단 LIVE 뱃지 (`andong-gold` + 펄스 도트)
- 한글 헤드라인 (Noto Serif KR, h2)
- 일정 (Silkscreen Latin numerals, "9.27 — 10.6")
- 장소
- 1줄 설명
- "상세 보기" + "일정에 추가" 버튼

### 시그니처 (`status: 'signature'`)
- 중형 카드, 2열 그리드
- "SIGNATURE" 핀 (좌상단, indigo)
- 매년 열리는 안동의 대표 축제

### 예정 (`status: 'upcoming'`)
- 일반 카드
- "D-23" 카운트다운

### 종료 (`status: 'ended'`)
- 톤 다운 (opacity 60%, grayscale 70%)
- "ENDED" 라벨
- 탭하면 다음 회차 정보로

## 섹션 구분 (eyebrow)

- "THIS MONTH" / "COMING UP" / "PREVIOUS"
- Silkscreen, `andong-red`, 좌측에 ▸

## 인터랙션

- 카드 탭 → 축제 디테일 모달
- "일정에 추가" → 일정 빌더로 이동, 해당 일자 자동 채움
- 월 리본 셀 탭 → 스크롤 동기화
- 스크롤 시 월 리본 sticky + 현재 보이는 월 셀 하이라이트

## 데이터

```ts
type Festival = {
  id: string;
  name: string;
  short: string;
  month: number;
  endMonth?: number;     // 9-10월처럼 걸치는 경우
  days: string;
  status: 'live' | 'upcoming' | 'ended' | 'signature';
  color: string;
  location: string;
  desc: string;
  highlights?: string[];
  link?: string;
};
```

`status` 는 클라이언트에서 현재 날짜 기준으로 동적 계산하는 게 좋습니다 (서버에서 매번 갱신할 필요 X).

## 변형

이 화면은 시안에서 단일 레이아웃. 추후 변형 검토:
- 캘린더 그리드 뷰 (12 x 4주)
- 지도 오버레이 (축제 위치 시각화)

## 접근성

- 월 리본 셀: `role="tab"`, 컨테이너 `role="tablist"`
- 라이브 카드 펄스: `prefers-reduced-motion` 시 정적 골드 보더로
- 카운트다운: `aria-live="polite"` (변경 시)
