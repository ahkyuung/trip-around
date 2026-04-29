# Claude Code 시작 프롬프트

> 아래 텍스트를 그대로 Claude Code의 첫 메시지로 붙여넣으세요.
> `handoff/` 폴더 전체를 프로젝트 루트나 `docs/design/` 아래에 두면 더 좋습니다.

---

## ✂️ 여기서부터 복사

안녕! Trip Around (안동 관광 웹앱) 프로젝트의 디자인 시안을 입히는 작업을 도와줘.

**현재 상태:**
- Next.js 15 + Tailwind 기본 스택 세팅 완료
- 아키텍처 문서 작성 완료
- Tamagotchi 디자인 시스템을 별도 레포에서 가져와 베이스로 사용 중
- UI는 아직 minimal, 이제 디자인을 입혀야 함

**작업 내용:**
`handoff/` 폴더에 디자인 핸드오프 패키지가 준비돼 있어. 다음 순서로 진행해줘:

### Step 0 — 이해하기 (먼저 이거부터)
1. `handoff/DESIGN_HANDOFF.md` 를 처음부터 끝까지 읽어줘
2. `handoff/prototype/Trip Around.html` 을 브라우저로 열어서 직접 클릭해보고 인터랙션 파악
3. `handoff/screenshots/` 의 PNG들을 확인해서 비주얼 톤 파악

이해한 다음, 어떤 화면이 있고 디자인 시스템 핵심이 뭔지 한 단락으로 요약해서 나한테 확인받아줘. 거기서 OK 받고 다음 단계 진행.

### Step 1 — 토큰 설치
1. `handoff/tailwind.config.ts` 의 내용을 우리 프로젝트 `tailwind.config.ts` 에 머지 (기존 설정 보존)
2. `handoff/globals.css` 의 내용을 `app/globals.css` 에 머지
3. `next/font` 로 Noto Sans KR / Noto Serif KR / Inter / Silkscreen 4개를 `app/layout.tsx` 에 추가
4. 작은 테스트 페이지에서 색·폰트·shadow가 올바르게 나오는지 확인

### Step 2 — 화면 구현 (Phase 1 우선)
`handoff/specs/` 의 명세서를 한 번에 하나씩 구현. 순서:

1. `01-onboarding-quiz.md` (퀴즈)
2. `02-map-home.md` (지도 홈)
3. `03-place-card.md` (장소 카드 시트)

각 화면을 시작하기 전에 명세서를 다 읽고, 시안 (`Trip Around.html`) 의 해당 화면을 다시 한 번 확인해. 구현 후에는 시안과 나란히 비교해서 레이아웃·정보 위계·마이크로카피가 일치하는지 점검.

**시안 코드를 그대로 복사하지 마.** 시안은 단일 HTML 프로토타입이고, 우리는 Next.js + Tailwind 프로덕션 코드를 짜는 거야. 인라인 스타일은 Tailwind 클래스로, React state는 적절한 곳에 (Zustand / Context / React Query) 분배.

### Step 3 — Phase 2 + 3
Phase 1 끝나면 멈추고 보여줘. 거기서 피드백 받고 4-8 진행.

### 주의사항
- Korean copy는 1:1 그대로. 의역 X.
- 이모지를 UI 아이콘으로 쓰지 마. 시안의 SVG 아이콘 시스템 (`prototype/primitives.jsx` 의 `I` 객체) 그대로 가져와.
- 이미지가 없는 자리는 placeholder 박스로. SVG로 일러스트 자체생성 X.
- 시안과 명세서가 충돌하면 시안이 우선.
- 새로운 색·폰트·radius 만들지 마. 토큰에 없으면 먼저 토큰에 추가 후 사용.

준비됐으면 Step 0부터 시작!

## ✂️ 여기까지 복사

---

## Tip: 부분 작업으로 나눠서 시키고 싶을 때

하나의 큰 메시지 대신 화면별로 끊어서 시킬 수 있습니다:

```
"handoff/specs/02-map-home.md 명세대로 지도 홈 화면을
components/screens/MapHome.tsx 에 구현해줘. 시안은
handoff/prototype/Trip Around.html 의 두 번째 폰을 참조."
```

명세서가 체크리스트 역할을 하므로 결과물 검수도 빠릅니다.
