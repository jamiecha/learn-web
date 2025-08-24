// React 애플리케이션의 진입점 (Entry Point) 파일
// 이 파일이 가장 먼저 실행되어 React 앱을 시작합니다

// React에서 제공하는 StrictMode 컴포넌트 import
// StrictMode는 개발 중에 잘못된 코드를 찾아주는 도구입니다
import { StrictMode } from 'react'
// React 18에서 도입된 새로운 렌더링 API
import { createRoot } from 'react-dom/client'
// 전체 애플리케이션의 CSS 스타일 (Tailwind CSS 포함)
import './index.css'
// 메인 애플리케이션 컴포넌트
import App from './App.jsx'

// HTML의 <div id="root"></div> 요소를 찾아서 React 앱을 렌더링
createRoot(document.getElementById('root')).render(
  // StrictMode로 감싸서 개발 중 잘못된 코드 감지
  <StrictMode>
    {/* 메인 App 컴포넌트를 렌더링 */}
    <App />
  </StrictMode>,
)
