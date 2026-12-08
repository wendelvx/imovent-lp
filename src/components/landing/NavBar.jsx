import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';

export const NAV_TABS = [
  { to: '/', label: 'Início', end: true },
  { to: '/crm', label: 'CRM & Gestão' },
  { to: '/ia-whatsapp', label: 'IA & WhatsApp' },
  { to: '/vitrine', label: 'Site & Marketing' },
  { to: '/planos', label: 'Planos' }
];

export default function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fecha o menu mobile ao trocar de rota
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-all duration-300 ${
        isScrolled ? 'shadow-solid-premium' : ''
      }`}
    >
      {/* Linha principal */}
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4 transition-all duration-300 ${
          isScrolled ? 'py-2.5' : 'py-3.5'
        }`}
      >
        {/* Logo Imovent */}
        <Link to="/" className="flex items-center cursor-pointer group shrink-0">
          <img
            src="/logo.webp"
            alt="Imovent"
            className="h-10 md:h-12 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </Link>

        {/* Abas Centrais (Desktop) */}
        <div className="hidden lg:flex items-center gap-1 bg-slate-100/90 border border-slate-200/80 p-1 rounded-2xl">
          {NAV_TABS.map((tab) => (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                `px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-indigo-700 hover:bg-white'
                }`
              }
            >
              {tab.label}
            </NavLink>
          ))}
        </div>

        {/* Ações à Direita */}
        <div className="flex items-center gap-3 md:gap-5 shrink-0">
          <a
            href="https://app.imovent.com.br/login"
            className="hidden sm:block text-slate-600 hover:text-indigo-600 font-bold transition-colors text-xs uppercase tracking-widest"
          >
            Entrar
          </a>

          <a
            href="https://app.imovent.com.br/register"
            className="group flex items-center gap-2 bg-indigo-600 text-white px-4 sm:px-5 py-2.5 rounded-xl font-black transition-all btn-magnetic-solid text-[11px] uppercase tracking-widest"
          >
            <span className="hidden sm:inline">Começar Grátis</span>
            <span className="sm:hidden">Testar</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Abrir menu de navegação"
            className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Barra rápida de abas no Mobile/Tablet (1 toque sem precisar abrir menu) */}
      <div className="lg:hidden border-t border-slate-100 bg-slate-50/90 px-3 py-1.5 overflow-x-auto">
        <div className="flex items-center gap-1.5 min-w-max">
          {NAV_TABS.map((tab) => (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-lg text-[11px] font-extrabold uppercase tracking-wider transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-indigo-700 hover:bg-white'
                }`
              }
            >
              {tab.label}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Menu Gaveta Mobile (Links extras + Entrar) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white border-t border-slate-200 overflow-hidden shadow-xl"
          >
            <div className="px-5 py-4 flex flex-col gap-2">
              {NAV_TABS.map((tab) => (
                <NavLink
                  key={tab.to}
                  to={tab.to}
                  end={tab.end}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-xs font-extrabold uppercase tracking-widest transition-all ${
                      isActive
                        ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`
                  }
                >
                  {tab.label}
                </NavLink>
              ))}
              <div className="pt-3 mt-2 border-t border-slate-100 flex flex-col gap-2.5">
                <a
                  href="https://app.imovent.com.br/login"
                  className="w-full text-center py-3 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs uppercase tracking-widest hover:bg-slate-50"
                >
                  Entrar na minha conta
                </a>
                <a
                  href="https://app.imovent.com.br/register"
                  className="w-full text-center py-3 rounded-xl bg-indigo-600 text-white font-black text-xs uppercase tracking-widest hover:bg-indigo-700"
                >
                  Testar 7 Dias Grátis
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
