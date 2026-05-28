import { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import { FavoritesProvider } from './context/FavoritesContext';
import Header from './components/Header/Header';
import HomePage from './pages/HomePage/HomePage';
import RecipePage from './pages/RecipePage/RecipePage';
import FavoritesPage from './pages/FavoritesPage/FavoritesPage';
import { trackPageHit } from './services/analyticsService';
import './styles/global.css';

// общая тема ant design - цвета, скругления, фон
const antdTheme = {
  token: {
    colorPrimary: '#8B7355',
    colorBgContainer: '#FFFFFF',
    colorBgLayout: '#FAF8F5',
    borderRadius: 8,
    colorBorder: '#E8E4DC',
  },
};

// отправляет переход на новый маршрут в яндекс.метрику
function YMPageTracker() {
  const location = useLocation();
  useEffect(() => {
    trackPageHit(location.pathname + location.search + location.hash);
  }, [location]);
  return null;
}

// корневой компонент приложения - провайдеры, роутинг, шапка
export default function App() {
  return (
    <ConfigProvider theme={antdTheme}>
      <FavoritesProvider>
        <HashRouter>
          <YMPageTracker />
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/recipe/:id" element={<RecipePage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
          </Routes>
        </HashRouter>
      </FavoritesProvider>
    </ConfigProvider>
  );
}
