import type { TravelerTypeInfo } from "@/types";

export const TRAVELER_TYPES: Record<string, TravelerTypeInfo> = {
  MZ: {
    id: 'MZ', name: 'MZ', label: '감성 트립',
    color: 'var(--andong-red)', soft: 'var(--andong-red-soft)',
    desc: '카페·맛집·야경·SNS 핫스팟',
    longDesc: '감성 사진과 새로운 발견. 핫플과 한옥카페에서 안동을 새로 본다.',
    icon: '✨',
    keywords: ['한옥카페', '야경', '핫플', '디저트', '한복'],
  },
  FAMILY: {
    id: 'FAMILY', name: '가족', label: '함께 체험',
    color: 'var(--andong-sage)', soft: 'var(--andong-sage-soft)',
    desc: '체험 프로그램·교육 관광·안전한 코스',
    longDesc: '아이도 어른도 함께. 손으로 만지고 눈으로 배우는 안동.',
    icon: '🎈',
    keywords: ['체험', '탈춤', '교육', '안전동선', '간식'],
  },
  HISTORY: {
    id: 'HISTORY', name: '역사', label: '깊이 탐방',
    color: 'var(--andong-indigo)', soft: 'var(--andong-indigo-soft)',
    desc: '유적지·서원·전통 체험·해설',
    longDesc: '600년의 시간을 따라 걷는다. 이야기를 들으며 천천히.',
    icon: '📜',
    keywords: ['서원', '고택', '유네스코', '해설', '전통'],
  },
};
