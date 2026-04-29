# Trip Around — Design Handoff

안동 관광 웹앱 디자인 핸드오프 패키지.

## 📂 폴더 구조

```
handoff/
├── DESIGN_HANDOFF.md          ← 먼저 이거 읽으세요 (마스터 문서)
├── CLAUDE_CODE_PROMPT.md      ← Claude Code에 붙여넣을 시작 프롬프트
├── README.md                  ← 이 파일
│
├── tailwind.config.ts         ← 프로젝트에 머지
├── globals.css                ← app/globals.css 에 머지
├── tokens.json                ← 디자인 토큰 (Style Dictionary 호환)
│
├── prototype/                 ← 클릭 가능한 React 시안
│   ├── Trip Around.html       ← 브라우저로 직접 열어보세요
│   ├── tokens.css             ← 원본 토큰 CSS
│   ├── app.css                ← Andong 오버레이 + 컴포넌트 스타일
│   └── *.jsx                  ← 시안 React 소스
│
├── specs/                     ← 화면별 상세 명세서
│   ├── 01-onboarding-quiz.md
│   ├── 02-map-home.md
│   ├── 03-place-card.md
│   ├── 04-festival-timeline.md   ← ★ 핵심 차별화
│   ├── 05-itinerary-builder.md
│   ├── 06-3d-experience.md
│   ├── 07-mypage.md
│   └── 08-desktop-layout.md
│
└── screenshots/               ← 비주얼 참조용 PNG
    └── *.png
```

## 🚀 시작하기

1. **`DESIGN_HANDOFF.md`** 를 처음부터 끝까지 읽으세요.
2. **`prototype/Trip Around.html`** 을 브라우저로 열고 직접 클릭하면서 인터랙션 파악.
3. Claude Code에 `CLAUDE_CODE_PROMPT.md` 의 내용을 붙여넣으면 자동으로 시작합니다.

## 핵심 디자인 결정

- **베이스:** Tamagotchi 디자인 시스템 (별도 레포)
- **오버레이:** Andong dancheong 5색 (red/indigo/gold/sage + paper bg)
- **타입:** Noto Serif KR (헤드) / Noto Sans KR (본문) / Silkscreen (Latin 액센트)
- **차별점:** Festival Timeline — 안동의 1년을 한눈에 (다른 관광 앱에 없는 기능)

## 우선순위

1. Phase 1: 퀴즈 → 지도 홈 → 장소 카드 (핵심 흐름)
2. Phase 2: 축제 타임라인 → 일정 빌더 → 3D 체험 (차별화)
3. Phase 3: 마이페이지 → 데스크탑 레이아웃

## 가이드라인 요약

- 시안과 명세가 충돌 → **시안 우선**
- 한글 → 1:1 그대로 (의역 X)
- 새 색·폰트 추가 X (토큰 우선)
- 이모지 UI 아이콘 X (SVG 시스템 그대로)
- 이미지 자리 → placeholder 박스 (자체생성 일러스트 X)
