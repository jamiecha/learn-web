// Tailwind CSS는 미리 정의된 CSS 클래스들을 제공하는 프레임워크입니다
// 예: bg-blue-500 (파란색 배경), text-white (흰색 텍스트), p-4 (패딩) 등
/** @type {import('tailwindcss').Config} */
export default {
  // Tailwind가 어떤 파일들을 스캔하여 사용된 클래스들을 찾을지 지정
  content: [
    "./index.html",                    // HTML 파일
    "./src/**/*.{js,ts,jsx,tsx}",     // src 폴더의 모든 JS, TS, JSX, TSX 파일들
  ],
  // 테마 설정 (색상, 폰트, 간격 등을 커스터마이징)
  theme: {
    extend: {}, // 기본 테마를 확장하여 추가 스타일 정의 (현재는 비어있음)
  },
  // 추가 기능을 제공하는 플러그인들 (현재는 없음)
  plugins: [],
}