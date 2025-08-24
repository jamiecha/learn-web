// 가계부 애플리케이션에서 사용하는 공통 상수들
// 이렇게 별도 파일로 분리하면 여러 컴포넌트에서 동일한 값을 재사용할 수 있습니다

// 카테고리 코드를 한글 이름으로 변환하는 객체
// 예: 'salary' → '월급'
export const categoryNames = {
  'salary': '월급',           // 수입 카테고리
  'bonus': '보너스',
  'other-income': '기타수입',
  'food': '식비',            // 지출 카테고리
  'transport': '교통비',
  'shopping': '쇼핑',
  'entertainment': '유흥/오락',
  'utilities': '공과금',
  'other-expense': '기타지출'
};

// 폼의 셀렉트박스에서 사용할 카테고리 목록
// 수입과 지출로 구분되어 있습니다
export const categories = {
  // 수입 카테고리들
  income: [
    { value: 'salary', label: '월급' },        // value는 저장될 값, label은 화면에 표시될 텍스트
    { value: 'bonus', label: '보너스' },
    { value: 'other-income', label: '기타수입' }
  ],
  // 지출 카테고리들
  expense: [
    { value: 'food', label: '식비' },
    { value: 'transport', label: '교통비' },
    { value: 'shopping', label: '쇼핑' },
    { value: 'entertainment', label: '유흥/오락' },
    { value: 'utilities', label: '공과금' },
    { value: 'other-expense', label: '기타지출' }
  ]
};