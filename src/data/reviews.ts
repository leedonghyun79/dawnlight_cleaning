export type ReviewTag = 'move-in' | 'maintenance' | 'commercial' | 'office';

export interface Review {
  id: string;
  title: string;
  tag: ReviewTag;
  content: string;
  // 아래 항목은 실제 고객 동의를 받은 정보만 채워 넣는다. 비어 있으면 표시되지 않음.
  initial?: string; // 성만 보이게 가린 이름 (예: 김민수 → "김**")
  region?: string; // 지역 (예: "서울 강남구")
  size?: string; // 평수 (예: "32평")
  rating?: number; // 별점 1~5 (실제 평점일 때만)
  photo?: string; // 작업 후 사진 경로 (/public 기준)
}

// 이 후기들은 가상 브랜드의 디자인 확인용 샘플이다. 후기 섹션 위에 안내 문구를 함께 보여준다.
// 실제 고객 후기로 바꾸면 false로 바꿔서 안내 문구를 끈다.
export const isSampleReviews = true;

export const reviews: Review[] = [
  {
    id: '1',
    title: '입주 전날 맡겼는데 바로 들어가 살았어요',
    tag: 'move-in',
    initial: '이**',
    content:
      '새 아파트라 깨끗할 줄 알았는데 창틀에 공사 먼지가 그대로더라고요. 끝나고 같이 둘러보면서 하나씩 확인시켜 주셔서 믿음이 갔어요.',
  },
  {
    id: '2',
    title: '오픈 이틀 전, 일정 맞춰 주셔서 살았어요',
    tag: 'commercial',
    initial: '김**',
    content: '인테리어가 늦게 끝나서 급하게 부탁드렸는데 날짜 맞춰 와 주셨어요. 바닥에 분진이 하나도 안 남았어요.',
  },
  {
    id: '3',
    title: '탕비실이 달라졌다고 직원들이 먼저 말해요',
    tag: 'office',
    initial: '박**',
    content: '화장실이랑 탕비실 위주로 부탁드렸는데, 손이 잘 안 가는 냉장고 위까지 닦아 두셨더라고요.',
  },
  {
    id: '4',
    title: '강아지 털 때문에 포기했던 소파 밑까지',
    tag: 'maintenance',
    initial: '최**',
    content: '두 마리를 키워서 늘 털이 굴러다녔는데, 소파 밑이랑 걸레받이까지 싹 정리됐어요. 지금은 한 달에 두 번 받고 있어요.',
  },
  {
    id: '5',
    title: '영업 끝나고 와 주셔서 문 닫을 필요가 없었어요',
    tag: 'commercial',
    initial: '정**',
    content: '밤 10시 이후에 작업해 주셨는데, 다음 날 아침에 나와 보니 주방 바닥 기름기가 싹 빠져 있었어요.',
  },
  {
    id: '6',
    title: '외부 미팅 전에 유리 파티션까지 깨끗하게',
    tag: 'office',
    initial: '강**',
    content: '회의실 유리에 손자국이 많아서 신경 쓰였는데, 얼룩 하나 없이 맑아졌어요. 손님 맞을 때 마음이 편해요.',
  },
  {
    id: '7',
    title: '견적이랑 최종 금액이 똑같았어요',
    tag: 'move-in',
    initial: '조**',
    content: '다른 곳은 현장에서 추가 요금 얘기가 나왔는데, 여기는 처음 받은 견적 그대로였어요. 그게 제일 좋았어요.',
  },
  {
    id: '8',
    title: '주방 후드 기름때, 이렇게 빠질 줄 몰랐어요',
    tag: 'commercial',
    initial: '윤**',
    content: '식당 3년 하면서 제대로 못 닦던 후드였는데 필터까지 분리해서 닦아 주셨어요. 주방이 환해졌어요.',
  },
  {
    id: '9',
    title: '매주 받아도 상태가 들쭉날쭉하지 않아요',
    tag: 'office',
    initial: '장**',
    content: '정기 관리 맡기면서 걱정했던 게 품질 차이였는데, 매번 같은 기준으로 해 주셔서 사무실 상태가 늘 일정해요.',
  },
  {
    id: '10',
    title: '퇴실 점검이 금방 끝났어요',
    tag: 'move-in',
    initial: '임**',
    content: '보증금 때문에 신경 쓰였는데 베란다 배수구랑 창틀까지 정리해 주셔서 집주인분이 먼저 깨끗하다고 하셨어요.',
  },
  {
    id: '11',
    title: '테이블 다리 사이까지 꼼꼼하게',
    tag: 'commercial',
    initial: '한**',
    content: '손님들이 잘 안 보는 곳인데도 빠짐없이 해 주셔서, 카페 청소는 매달 맡기기로 했어요.',
  },
  {
    id: '12',
    title: '로비가 밝아지니 회사 인상이 달라졌어요',
    tag: 'office',
    initial: '오**',
    content: '방문하는 거래처분들이 먼저 깔끔해졌다고 얘기해 주셨어요. 바닥이랑 유리문이 특히 달라졌어요.',
  },
  {
    id: '13',
    title: '수납장 안쪽까지 하나하나 열어서 닦아 주셨어요',
    tag: 'move-in',
    initial: '서**',
    content: '싱크대 아래나 붙박이장 안은 그냥 넘어갈 줄 알았는데, 문을 하나씩 열어 가며 확인하시더라고요.',
  },
  {
    id: '14',
    title: '어디가 신경 쓰이는지 먼저 물어봐 주셨어요',
    tag: 'commercial',
    initial: '신**',
    content: '작업 전에 제일 신경 쓰이는 곳을 여쭤보시고 그 부분부터 해 주셨어요. 주말 작업인데도 친절하셨어요.',
  },
  {
    id: '15',
    title: '칙칙하던 사무실 바닥 광택이 돌아왔어요',
    tag: 'office',
    initial: '권**',
    content: '오래된 사무실이라 바닥이 늘 어두워 보였는데, 광택 작업 후에는 공간이 훨씬 넓어 보여요.',
  },
  {
    id: '16',
    title: '아이 때문에 맡긴 카펫 청소, 하길 잘했어요',
    tag: 'maintenance',
    initial: '황**',
    content: '아이가 바닥에서 많이 놀아서 카펫 먼지가 늘 걱정이었는데, 끝나고 나니 집 공기부터 달라진 느낌이에요.',
  },
];

export const reviewStats = {
  satisfaction: 99,
  totalServices: 12000,
  reuseRate: 98,
};
