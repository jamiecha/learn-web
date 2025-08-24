# 가계부 앱 (TypeScript 버전)

TypeScript와 React를 사용한 현대적인 가계부 애플리케이션입니다.

## 🚀 주요 기능

- ✅ 수입/지출 거래 내역 추가
- 📊 실시간 잔액 계산 및 표시  
- 🔍 타입별/카테고리별 필터링
- 💾 LocalStorage를 통한 데이터 지속성
- 📱 반응형 디자인 (모바일/데스크톱)
- 🎨 Tailwind CSS 4를 활용한 모던 UI
- 🔒 TypeScript를 통한 타입 안전성

## 🛠 기술 스택

- **React 19** - UI 라이브러리
- **TypeScript** - 타입 안전성
- **Vite** - 빠른 개발 환경
- **Tailwind CSS 4** - 유틸리티 우선 CSS 프레임워크
- **PostCSS** - CSS 처리

## 📦 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 빌드
npm run build

# 빌드 결과 미리보기
npm run preview

# 린트 검사
npm run lint
```

## 📁 프로젝트 구조

```
src/
├── types/
│   └── index.ts          # TypeScript 타입 정의
├── utils/
│   └── constants.ts      # 상수 정의
├── components/
│   ├── Balance.tsx       # 잔액 표시 컴포넌트
│   ├── FilterControls.tsx # 필터링 컨트롤
│   ├── Message.tsx       # 알림 메시지
│   ├── TransactionForm.tsx # 거래 추가 폼
│   └── TransactionList.tsx # 거래 목록
├── App.tsx              # 메인 앱 컴포넌트
├── main.tsx             # 앱 진입점
└── index.css            # 전역 스타일
```

## 🎯 TypeScript의 장점

### 1. 타입 안전성
- 컴파일 타임에 타입 오류 검출
- 런타임 오류 예방
- 더 안정적인 코드

### 2. 개발 생산성
- IDE에서 자동완성 지원
- 리팩토링 시 안전성
- 코드 네비게이션 향상

### 3. 코드 품질
- 명시적인 인터페이스 정의
- 코드 가독성 향상
- 유지보수성 증대

## 🔧 TypeScript 설정

### 주요 타입 정의

```typescript
// 거래 인터페이스
interface Transaction {
  id: number;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: TransactionCategory;
  date: string;
}

// 필터 조건
interface TransactionFilters {
  type: TransactionType | 'all';
  category: TransactionCategory | 'all';
}
```

## 📱 반응형 디자인

- **모바일 우선** 접근 방식
- **Tailwind CSS** 반응형 유틸리티 사용
- **플렉시블 그리드** 레이아웃

## 🎨 UI/UX 특징

- **직관적인 인터페이스** - 사용하기 쉬운 폼과 버튼
- **시각적 피드백** - 성공/오류 메시지 표시  
- **카테고리 아이콘** - 각 거래 유형별 이모지 아이콘
- **색상 코딩** - 수입(초록색), 지출(빨간색) 구분
- **부드러운 애니메이션** - 메시지 표시/숨김 효과
