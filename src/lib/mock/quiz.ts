import type { QuizQuestion } from "@/types";

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    q: '여행에서 가장 기대하는 순간은?',
    options: [
      { txt: '인생샷이 나오는 그 한 컷', score: { MZ: 2 } },
      { txt: '아이와 함께 웃는 시간', score: { FAMILY: 2 } },
      { txt: '오래된 이야기를 만나는 순간', score: { HISTORY: 2 } },
      { txt: '맛있는 한 끼와 가벼운 산책', score: { MZ: 1, FAMILY: 1, HISTORY: 1 } },
    ]
  },
  {
    q: '여행 중 머무는 시간이 가장 긴 곳은?',
    options: [
      { txt: '감성 카페와 골목', score: { MZ: 2 } },
      { txt: '체험 프로그램 부스', score: { FAMILY: 2, HISTORY: 1 } },
      { txt: '서원·고택의 마루', score: { HISTORY: 2 } },
      { txt: '맛집과 시장', score: { MZ: 1, FAMILY: 1 } },
    ]
  },
  {
    q: '여행 동행은 누구?',
    options: [
      { txt: '친구 또는 연인', score: { MZ: 2 } },
      { txt: '아이와 가족', score: { FAMILY: 2 } },
      { txt: '부모님 또는 혼자', score: { HISTORY: 2 } },
    ]
  },
  {
    q: '여행 가방에 꼭 챙기는 것은?',
    options: [
      { txt: '카메라와 한복 예약 확인', score: { MZ: 2 } },
      { txt: '간식과 휴대용 의자', score: { FAMILY: 2 } },
      { txt: '책과 노트', score: { HISTORY: 2 } },
      { txt: '편한 운동화 하나면 충분', score: { MZ: 1, FAMILY: 1, HISTORY: 1 } },
    ]
  },
];
