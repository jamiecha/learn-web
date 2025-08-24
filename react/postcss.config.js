// PostCSS는 CSS를 JavaScript로 처리하는 도구입니다
// CSS 파일을 읽어서 다양한 변환을 수행한 후 최종 CSS를 생성합니다
export default {
  // 사용할 PostCSS 플러그인들
  plugins: {
    // Tailwind CSS 처리 - @tailwind 디렉티브들을 실제 CSS 클래스들로 변환
    tailwindcss: {},
    // Autoprefixer - 브라우저 호환성을 위해 CSS에 벤더 프리픽스를 자동 추가
    // 예: display: flex → -webkit-box-flex, -ms-flexbox, flex
    autoprefixer: {},
  },
}