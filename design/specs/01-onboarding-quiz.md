# 01 — Onboarding Quiz

> 첫 방문 시 3문항으로 여행자 유형 진단. 결과 → MZ / FAMILY / HISTORY

**시안 위치:** 모바일 첫 번째 폰 (라벨: `QUIZ — 첫 방문`)
**스크린샷:** `screenshots/01-quiz-intro.png`, `01-quiz-q1.png`, `01-quiz-result.png`

---

## 목적

홈 추천을 개인화하기 위한 가벼운 진단. **3문항 이내, 30초 이내** 완료가 목표. 스킵 가능.

## 라우팅

- 첫 방문 시 자동 진입 (`localStorage.travelerType` 미설정)
- 이후 `/onboarding` 또는 마이페이지 → "유형 다시 진단" 에서 재진입
- 완료 시 → `/` (홈)

## 구조 (3 단계)

### 단계 1: Intro
- 한지 배경 + 도장 모티프 + 헤드라인 "어떤 안동 여행을 좋아하세요?"
- 부제: "30초만에 당신의 안동 스타일 찾기"
- CTA: "시작하기" (primary)
- 우상단: "건너뛰기" (ghost, 작게)

### 단계 2: Questions (3개)

각 질문은 동일 레이아웃:
- 상단: 진행 점 (●●○) + 진행 텍스트 ("2 / 3")
- 질문 (Noto Serif KR, h3 크기)
- 답변 카드 4개 (`quizStyle="cards"` 기준 — 이미지 + 라벨)

**Q1.** "안동 여행, 가장 끌리는 건?"
- 🏯 600년 한옥마을 거닐기 → +HISTORY
- 🍲 찜닭 골목·로컬 베이커리 → +MZ
- 🎭 탈춤·전통주 체험 → +HISTORY +MZ
- 🌉 월영교 야경 산책 → +MZ +FAMILY

**Q2.** "함께 가는 사람은?"
- 혼자 → +MZ
- 친구·연인 → +MZ
- 가족 (아이 동반) → +FAMILY
- 부모님 → +HISTORY +FAMILY

**Q3.** "여행 페이스는?"
- 빡빡하게 많이 보고 싶다 → +HISTORY
- 천천히 사진 찍으며 → +MZ
- 아이/부모님 페이스에 맞춰 → +FAMILY
- 즉흥적으로 → +MZ

### 단계 3: Result
- 결과 타입에 맞는 색상 풀스크린 워시 (소프트, 약 15% 농도)
- 도장 (`stamp` 컴포넌트) "안동 인증" + 회전 -6°
- 결과 카피:
  - **MZ**: "안동 트렌드 헌터" / "맛집·SNS·야경 위주로 추천드릴게요"
  - **FAMILY**: "느긋한 가족 여행자" / "아이도 어른도 즐길 수 있는 코스 위주"
  - **HISTORY**: "안동의 깊이를 찾는 사람" / "유적·서원·전통체험 위주"
- 추천 코스 미리보기 3개 (place 카드 horizontal scroll)
- CTA: "지도로 시작하기" (primary, full width)

## 변형 (Tweaks)

`quizStyle` prop으로 3가지 레이아웃:

- **`cards`** (default) — 2x2 그리드, 큰 이모지/이미지 + 라벨
- **`minimal`** — 텍스트만 리스트, 라디오 스타일
- **`storyboard`** — 풀스크린 1답변씩, 스와이프 진행 (Tinder식)

## 인터랙션

- 답변 탭 → 0.4s 후 자동 다음 (스프링 transition)
- 뒤로 가기: 좌상단 chevron
- 점수 누적: `{ MZ: 0, FAMILY: 0, HISTORY: 0 }` → 최댓값이 결과 (동점 시 MZ 우선)
- 결과 후 `localStorage.travelerType` 저장

## 데이터

```ts
type QuizQuestion = {
  id: string;
  text: string;
  options: { label: string; emoji: string; scores: Partial<Record<TravelerType, number>> }[];
};
```

3개 질문은 정적. 추후 콘텐츠 업데이트는 CMS화 가능.

## 접근성

- 답변 카드는 `<button>` 으로
- 진행 점에 `aria-current="step"` + sr-only 텍스트
- 결과 화면 도착 시 focus를 결과 헤딩으로 이동
