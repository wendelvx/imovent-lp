import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft } from 'lucide-react';

export default function NextTabBanner({ prev, next }) {
  return (
    <section className="bg-slate-50 py-14 px-6 lg:px-12 border-t border-slate-200">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {prev ? (
          <Link
            to={prev.to}
            className="group flex items-center gap-4 px-6 py-4 bg-white border-2 border-slate-200 hover:border-indigo-500 rounded-2xl transition-all"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-100 group-hover:bg-indigo-50 text-slate-600 group-hover:text-indigo-600 flex items-center justify-center transition-colors">
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
            </div>
            <div>
              <span className="block text-[10px] font-black uppercase tracking-widest text-slate-400">
                Anterior
              </span>
              <span className="text-sm sm:text-base font-extrabold text-slate-900 group-hover:text-indigo-700">
                {prev.label}
              </span>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {next && (
          <Link
            to={next.to}
            className="group flex items-center justify-between sm:justify-end gap-4 px-6 py-4 bg-indigo-950 hover:bg-indigo-900 text-white border-2 border-indigo-950 rounded-2xl transition-all shadow-lg shadow-indigo-950/15"
          >
            <div className="text-left sm:text-right">
              <span className="block text-[10px] font-black uppercase tracking-widest text-indigo-300">
                Continuar Explorando
              </span>
              <span className="text-sm sm:text-base font-extrabold text-white">
                {next.label}
              </span>
            </div>
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
              <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>
        )}
      </div>
    </section>
  );
}
