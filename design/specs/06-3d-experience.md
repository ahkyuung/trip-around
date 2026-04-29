# 06 — 3D Experience

> 한옥 공간을 R3F로 둘러보기. 핫스팟 탭 시 추가 정보.

**시안 위치:** 장소 카드에서 "3D로 둘러보기" 탭 시
**스크린샷:** `screenshots/06-3d-experience.png`

---

## 목적

방문 전에 분위기를 미리 체험. 결정 confidence를 높이는 도구.

**중요:** 3D 모델은 별도 수급. 시안의 low-poly placeholder는 *형태감 참조용*이지 최종이 아님.

## 기술

- **react-three-fiber + drei**
- 모델 포맷: `.glb` (Draco compressed, 500KB 미만 권장)
- 환경광 + directional + soft shadows
- OrbitControls (제한된 각도 — 위에서 너무 보이면 어색)

## 레이아웃

풀스크린 캔버스 + 오버레이 UI

```
┌──────────────────────────────────────┐
│ ←  하회마을              ⓘ  ✕      │ top bar (overlay)
├──────────────────────────────────────┤
│                                      │
│        [3D SCENE]                    │
│        - 한옥 (low poly)             │
│        - 마당 + 담장                 │
│        - 핫스팟 마커 N개             │
│        - 부드러운 ambient            │
│                                      │
│                                      │
├──────────────────────────────────────┤
│  드래그 회전 · 핀치 줌                │ hint (3s 후 페이드)
├──────────────────────────────────────┤
│ ┌──────────────────────────────────┐ │
│ │ 핫스팟 정보 카드 (탭 시 펼침)    │ │ bottom sheet
│ │ "충효당" - 류성룡 종택           │ │
│ └──────────────────────────────────┘ │
└──────────────────────────────────────┘
```

## 핫스팟

- 3D 공간 좌표에 작은 발광 점 (`andong-gold`)
- 펄스 애니메이션
- 카메라가 뒤를 향하면 자동 숨김 (occlusion)
- 탭 시: 카메라가 부드럽게 이동 → 정보 카드 펼침

## 변형 (Tweaks)

`threeDOverlay` prop:

### `minimal`
- top bar + 닫기만
- 핫스팟 N개
- 미니멀, 몰입감 우선

### `rich`
- top bar + 좌측 챕터 리스트 ("입구 → 마당 → 충효당")
- 하단 진행 도트
- 가이드 모드 (자동 카메라 투어)

### `gameLike`
- 좌하단 미니맵
- 우상단 점수/배지 ("3/5 발견")
- 컨트롤러 힌트 (게임 UI 톤)
- 더 활발한 인터랙션

## 성능

- 모델은 lazy load
- WebGL 미지원 환경: 360° 사진 fallback
- `prefers-reduced-motion`: 자동 회전 비활성

## 데이터

```ts
type ThreeDScene = {
  placeId: string;
  modelUrl: string;     // .glb path
  hotspots: {
    id: string;
    position: [number, number, number];
    label: string;
    desc: string;
    cameraTarget?: [number, number, number];
  }[];
  cameraDefault: { position: [number,number,number]; target: [number,number,number] };
};
```

## 접근성

- 3D 콘텐츠는 fallback "이 장소는 다음 사진들로 둘러볼 수 있어요" + 사진 갤러리
- 모든 핫스팟은 키보드 Tab 순회 가능
- 캔버스에 `aria-label` 설명
