# 💰 내 가계부 - React 버전

웹 기술 학습을 위한 개인 가계부 애플리케이션입니다. React, Vite, Tailwind CSS를 사용하여 구현되었으며, 초심자를 위한 상세한 주석이 포함되어 있습니다.

## 📚 학습 목표

- **React**: 컴포넌트 기반 UI 라이브러리 이해
- **Vite**: 빠른 개발 환경과 빌드 도구 사용
- **Tailwind CSS**: 유틸리티 우선 CSS 프레임워크 활용
- **Modern JavaScript**: ES6+ 문법 (useState, useEffect, 구조분해할당 등)

## 🚀 개발환경 설정

### 필수 프로그램 설치

1. **Node.js 설치** (버전 18 이상 권장)
   ```bash
   # Node.js 버전 확인
   node --version
   npm --version
   ```
   - [Node.js 공식 사이트](https://nodejs.org/)에서 LTS 버전 다운로드

### 프로젝트 실행 방법

1. **의존성 패키지 설치**
   ```bash
   # 프로젝트 디렉토리로 이동
   cd react
   
   # package.json에 정의된 모든 패키지 설치
   npm install
   ```

2. **개발 서버 실행**
   ```bash
   # 개발 서버 시작 (포트 5173)
   npm run dev
   ```
   - 브라우저에서 `http://localhost:5173` 접속
   - 코드 변경 시 자동으로 새로고침 (Hot Module Replacement)

3. **프로덕션 빌드**
   ```bash
   # 배포용 최적화된 파일 생성
   npm run build
   
   # 빌드 결과 미리보기
   npm run preview
   ```

4. **코드 품질 검사**
   ```bash
   # ESLint로 코드 검사
   npm run lint
   ```

## 🛠 주요 기술 스택

### Frontend 기술들

- **React 19.1.1**: UI 컴포넌트 라이브러리
  - `useState`: 상태 관리
  - `useEffect`: 생명주기 관리
  - JSX: JavaScript 안에서 HTML 작성

- **Vite 7.1.2**: 빠른 개발 서버 및 빌드 도구
  - 즉시 서버 시작
  - 빠른 Hot Module Replacement (HMR)
  - ES 모듈 기반 개발

- **Tailwind CSS 3.4.17**: 유틸리티 우선 CSS 프레임워크
  - `bg-blue-500`: 파란색 배경
  - `text-white`: 흰색 텍스트
  - `p-4`: 16px 패딩
  - `rounded-lg`: 둥근 모서리

### 개발 도구들

- **ESLint**: JavaScript 코드 품질 검사
- **PostCSS**: CSS 후처리 (Tailwind 변환용)
- **Autoprefixer**: 브라우저 호환성을 위한 CSS 접두사 자동 추가

## 📁 프로젝트 구조

```
react/
├── src/
│   ├── components/           # 재사용 가능한 컴포넌트들
│   │   ├── Balance.jsx      # 잔액 표시
│   │   ├── FilterControls.jsx # 필터링 컨트롤
│   │   ├── Message.jsx      # 알림 메시지
│   │   ├── TransactionForm.jsx # 거래 입력 폼
│   │   └── TransactionList.jsx # 거래 목록
│   ├── utils/
│   │   └── constants.js     # 공통 상수 (카테고리 등)
│   ├── App.jsx             # 메인 애플리케이션 컴포넌트
│   ├── main.jsx            # 애플리케이션 진입점
│   └── index.css           # Tailwind CSS 설정
├── public/                 # 정적 파일들
├── package.json           # 프로젝트 설정 및 의존성
├── vite.config.js        # Vite 설정
├── tailwind.config.js    # Tailwind CSS 설정
└── postcss.config.js     # PostCSS 설정
```

## 🎯 주요 기능

- ✅ **거래 추가**: 수입/지출 내역 등록
- ✅ **거래 삭제**: 기록된 거래 삭제
- ✅ **잔액 계산**: 수입과 지출의 차액 자동 계산
- ✅ **필터링**: 타입별/카테고리별 거래 내역 필터
- ✅ **데이터 저장**: localStorage를 통한 브라우저 로컬 저장
- ✅ **반응형 디자인**: 모바일과 데스크톱 모두 지원
- ✅ **알림 시스템**: 성공/에러 메시지 표시

## 💡 학습 팁

1. **코드 주석 읽기**: 모든 파일에 상세한 주석이 포함되어 있습니다
2. **개발자 도구 활용**: 브라우저 F12로 React Developer Tools 사용
3. **단계별 학습**:
   - 먼저 `src/main.jsx`에서 React 앱이 시작되는 과정 이해
   - `src/App.jsx`에서 상태 관리와 데이터 흐름 파악
   - 각 컴포넌트가 어떻게 props를 받아 처리하는지 관찰
4. **실험해보기**: 코드를 수정하면서 변화 관찰

## 🔧 문제 해결

### 자주 발생하는 문제들

1. **npm install 실패**
   ```bash
   # npm 캐시 정리
   npm cache clean --force
   
   # node_modules와 package-lock.json 삭제 후 재설치
   rm -rf node_modules package-lock.json
   npm install
   ```

2. **포트 5173이 이미 사용 중**
   ```bash
   # 다른 포트로 실행
   npm run dev -- --port 3000
   ```

3. **Tailwind CSS 스타일이 적용되지 않음**
   ```bash
   # 개발 서버 재시작
   npm run dev
   ```

## 📖 추가 학습 자료

- [React 공식 문서](https://react.dev/)
- [Vite 공식 문서](https://vitejs.dev/)
- [Tailwind CSS 공식 문서](https://tailwindcss.com/)
- [Modern JavaScript Tutorial](https://javascript.info/)

---

이 프로젝트는 웹 기술 학습을 목적으로 만들어졌습니다. 코드를 수정하고 실험해보면서 React의 동작 원리를 이해해보세요! 🚀
