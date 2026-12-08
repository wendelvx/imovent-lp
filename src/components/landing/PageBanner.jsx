import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function PageBanner({
  badge,
  icon: Icon,
  title,
  highlight,
  subtitle,
  dark = false
}) {
  return (
    <section
      className={`pt-36 lg:pt-32 pb-16 px-6 lg:px-12 border-b relative overflow-hidden ${
        dark
          ? 'bg-slate-950 border-slate-900 text-white'
          : 'bg-gradient-to-b from-indigo-50/70 via-slate-50 to-white border-slate-200 text-slate-950'
      }`}
    >
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 border ${
              dark
                ? 'bg-indigo-950/60 border-indigo-800 text-indigo-300'
                : 'bg-white border-indigo-200 text-indigo-700 shadow-sm'
            }`}
          >
            {Icon && <Icon className="w-4 h-4" />}
            <span className="text-[11px] font-black uppercase tracking-[0.2em]">{badge}</span>
          </div>

          <h1
            className={`text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter leading-[1.05] mb-6 ${
              dark ? 'text-white' : 'text-slate-950'
            }`}
          >
            {title}{' '}
            {highlight && (
              <span className={dark ? 'text-indigo-400' : 'text-indigo-600'}>{highlight}</span>
            )}
          </h1>

          <p
            className={`text-base md:text-xl font-medium leading-relaxed max-w-3xl mx-auto mb-8 ${
              dark ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            {subtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://app.imovent.com.br/register"
              className="group inline-flex items-center gap-2.5 bg-indigo-600 hover:bg-indigo-500 text-white px-7 py-3.5 rounded-xl font-black text-xs uppercase tracking-widest transition-all btn-magnetic-solid"
            >
              Testar 7 Dias Grátis
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <Link
              to="/planos"
              className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-extrabold text-xs uppercase tracking-widest border-2 transition-all ${
                dark
                  ? 'border-slate-700 text-slate-200 hover:border-indigo-400 hover:text-white'
                  : 'bg-white border-slate-200 text-slate-800 hover:border-indigo-500 hover:text-indigo-600'
              }`}
            >
              Ver Planos & Preços
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
