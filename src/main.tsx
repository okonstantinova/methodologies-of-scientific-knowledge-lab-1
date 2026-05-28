import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { initWebVitals, initEngagedSession } from './services/engagementService'

// запуск замера core web vitals и трекинга вовлечённой сессии
initWebVitals();
initEngagedSession();

// монтирование react-приложения в корневой dom-узел
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
