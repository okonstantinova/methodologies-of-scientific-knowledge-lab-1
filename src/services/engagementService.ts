import { onCLS, onINP, onLCP, onFCP, onTTFB } from 'web-vitals';
import { trackWebVital, trackEngagedSession } from './analyticsService';

// окно времени для регистрации вовлечённой сессии
const ENGAGEMENT_WINDOW_MS = 10000;
// минимальная прокрутка для признания взаимодействием
const ENGAGEMENT_MIN_SCROLL_PX = 50;

// подписка на метрики core web vitals и отправка их в аналитику
export function initWebVitals() {
  onCLS((m) => trackWebVital('CLS', m.value, m.rating));
  onINP((m) => trackWebVital('INP', m.value, m.rating));
  onLCP((m) => trackWebVital('LCP', m.value, m.rating));
  onFCP((m) => trackWebVital('FCP', m.value, m.rating));
  onTTFB((m) => trackWebVital('TTFB', m.value, m.rating));
}

// определение вовлечённой сессии - клик или прокрутка в первые 10 секунд
export function initEngagedSession() {
  let fired = false;
  const start = Date.now();

  // отправить событие один раз и снять слушателей
  function fire() {
    if (fired) return;
    fired = true;
    trackEngagedSession();
    cleanup();
  }

  // клик в течение окна считается взаимодействием
  function onClick() {
    if (Date.now() - start <= ENGAGEMENT_WINDOW_MS) fire();
  }

  // прокрутка глубже порога в течение окна также считается взаимодействием
  function onScroll() {
    if (Date.now() - start <= ENGAGEMENT_WINDOW_MS && window.scrollY > ENGAGEMENT_MIN_SCROLL_PX) {
      fire();
    }
  }

  // снять слушатели после срабатывания или по истечении окна
  function cleanup() {
    window.removeEventListener('click', onClick);
    window.removeEventListener('scroll', onScroll);
  }

  window.addEventListener('click', onClick, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.setTimeout(cleanup, ENGAGEMENT_WINDOW_MS);
}
