// Vite는 매우 빠른 프론트엔드 개발 도구입니다
// - 개발 서버를 빠르게 시작하고 변경사항을 즉시 반영
// - TypeScript, JSX 등을 별도 설정 없이 지원
// - 프로덕션 빌드시 최적화된 파일들을 생성
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite 설정을 정의하는 함수
// https://vite.dev/config/
export default defineConfig({
  // 사용할 플러그인들을 배열로 지정
  plugins: [
    react()  // React 프로젝트를 지원하는 플러그인 (JSX 변환, Fast Refresh 등)
  ],
})
