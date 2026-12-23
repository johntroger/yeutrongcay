import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext.tsx';
import { ThemeProvider } from './context/ThemeContext.tsx';
import { WalletProvider } from './context/WalletContext.tsx';
import { KarmaProvider } from './context/KarmaContext.tsx';
import App from './App.tsx';
import { isEnPathname, isZhPathname } from './utils/localeUtils.ts';
import { loadPlantTranslations } from './i18n/plantTranslationsLazy.ts';
import './index.css';

const routerBasename = isZhPathname() ? '/zh' : isEnPathname() ? '/en' : '/';

const renderApp = () =>
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <BrowserRouter basename={routerBasename}>
        <ThemeProvider>
          <LanguageProvider>
            <WalletProvider>
              <KarmaProvider>
                <App />
              </KarmaProvider>
            </WalletProvider>
          </LanguageProvider>
        </ThemeProvider>
      </BrowserRouter>
    </React.StrictMode>,
  );

// Trang /en/ và /zh/ cần bản dịch tên cây ngay từ lần hiển thị đầu; trang tiếng Việt thì không tải file này.
if (routerBasename !== '/') {
  loadPlantTranslations().catch(() => {}).finally(renderApp);
} else {
  renderApp();
}
