export const company = {
  name: '새벽빛 청소',
  representative: '김오늘',
  phone: '010-1234-5678',
  // 데모용: example.com은 실제 메일을 받을 수 없는 예시 전용 도메인이다.
  email: 'todaysclean@example.com',
  // 카카오톡 채널 주소 (https://pf.kakao.com/...). 비워두면 카톡 버튼이 숨겨짐
  kakaoChannelUrl: '',
  address: '서울특별시 강남구 테헤란로 123',
  businessHours: '평일 09:00 ~ 18:00 (주말 상담)',
  businessRegistration: '123-45-67890',
  socialLinks: {
    facebook: 'https://facebook.com/todaysclean',
    instagram: 'https://instagram.com/todaysclean',
    naver: 'https://blog.naver.com/todaysclean',
  },
} as const;
