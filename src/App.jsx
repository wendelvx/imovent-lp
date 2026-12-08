import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';

// Componentes Globais
import NavBar from './components/landing/NavBar';
import Footer from './components/landing/Footer';

// Páginas da Landing Page (Abas Dedicadas)
import HomePage from './pages/HomePage';
import CrmPage from './pages/CrmPage';
import IaWhatsappPage from './pages/IaWhatsappPage';
import VitrinePage from './pages/VitrinePage';
import PlanosPage from './pages/PlanosPage';

// Páginas Legais
import TermsOfUse from './pages/TermsOfUse';
import PrivacyPolicy from './pages/PrivacyPolicy';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <main className="font-sans text-slate-900 bg-slate-50 selection:bg-indigo-600 selection:text-white overflow-x-hidden min-h-screen flex flex-col">
        {/* NavBar fixa com abas em todas as rotas */}
        <NavBar />

        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/crm" element={<CrmPage />} />
            <Route path="/ia-whatsapp" element={<IaWhatsappPage />} />
            <Route path="/vitrine" element={<VitrinePage />} />
            <Route path="/planos" element={<PlanosPage />} />

            {/* Rotas Jurídicas */}
            <Route path="/termos" element={<TermsOfUse />} />
            <Route path="/privacidade" element={<PrivacyPolicy />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>

        {/* Footer global */}
        <Footer />
      </main>
    </Router>
  );
}

export default App;
