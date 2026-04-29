# Trip Around

안동의 축제·맛집·전통체험을 3D로 둘러보고, 나만의 일정을 만드는 관광 서비스

2026 관광데이터 활용 공모전 ① 웹·앱 개발 부문

## Tech Stack

- **Framework**: Next.js 15 (App Router) + TypeScript
- **3D**: React Three Fiber (Three.js)
- **Map**: Kakao Maps SDK
- **Backend**: Supabase (DB + Auth)
- **State**: Zustand (client) + TanStack Query (server)

## Getting Started

```bash
yarn install
yarn dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

Copy `.env.example` to `.env.local` and fill in your API keys:

```env
NEXT_PUBLIC_TOUR_API_KEY=       # 한국관광공사 OpenAPI
NEXT_PUBLIC_KAKAO_MAP_KEY=      # 카카오맵 JavaScript 키
NEXT_PUBLIC_KAKAO_REST_KEY=     # 카카오 REST API 키
NEXT_PUBLIC_SUPABASE_URL=       # Supabase 프로젝트 URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=  # Supabase anon key
```
