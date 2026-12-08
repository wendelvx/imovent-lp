import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Layers,
  Sparkles,
  Globe,
  Wallet,
  ArrowRight,
  Compass
} from 'lucide-react';

const CARDS = [
  {
    to: '/crm',
    tag: 'CRM & Governança',
    title: 'CRM, Dossiê e Controle Total',
    description:
      'Funis personalizáveis, linha do tempo completa do cliente, permissões granulares por corretor e redistribuição automática (roleta).',
    highlights: ['Funis sob medida', 'Dossiê blindado', 'Roleta anti-esfriamento'],
    cta: 'Explorar CRM & Gestão',
    icon: Layers,
    accentBg: 'bg-indigo-50',
    accentBorder: 'border-indigo-200',
    accentText: 'text-indigo-700',
    iconBg: 'bg-indigo-600'
  },
  {
    to: '/ia-whatsapp',
    tag: 'IA & Mobilidade',
    title: 'IA Invisível & WhatsApp Integrado',
    description:
      'Sem robôs falando com seu cliente. A IA lê a conversa em silêncio, organiza o CRM, sugere imóveis e você opera direto no WhatsApp Web ou na rua.',
    highlights: ['IA Invisível 24/7', 'Extensão WhatsApp Web', 'Assistente de Bolso'],
    cta: 'Ver IA & WhatsApp',
    icon: Sparkles,
    accentBg: 'bg-emerald-50',
    accentBorder: 'border-emerald-200',
    accentText: 'text-emerald-700',
    iconBg: 'bg-emerald-600'
  },
  {
    to: '/vitrine',
    tag: 'Marca & Captação',
    title: 'Site Próprio, Marketplace & Artes',
    description:
      'Sua vitrine imobiliária de alto padrão otimizada para o Google, postagem em 1 clique no Facebook Marketplace e artes prontas para Instagram.',
    highlights: ['Site SEO exclusivo', 'Postagem 1 clique', 'Studio Criativo'],
    cta: 'Ver Site & Marketing',
    icon: Globe,
    accentBg: 'bg-amber-50',
    accentBorder: 'border-amber-200',
    accentText: 'text-amber-800',
    iconBg: 'bg-amber-500'
  },
  {
    to: '/planos',
    tag: 'Investimento',
    title: 'Planos Transparentes & FAQ',
    description:
      'Comece com 7 dias grátis no Solo, Team ou Scale, compare limites de corretores, imóveis, créditos de IA e tire todas as suas dúvidas.',
    highlights: ['A partir de R$ 97/mês', '7 dias grátis', 'Perguntas frequentes'],
    cta: 'Comparar Planos',
    icon: Wallet,
    accentBg: 'bg-slate-900',
    accentBorder: 'border-slate-800',
    accentText: 'text-indigo-300',
    iconBg: 'bg-indigo-500',
    dark: true
  }
];

export default function EcosystemHub() {
  return (
    <section className="bg-slate-50 py-24 md:py-28 px-6 lg:px-12 border-b border-slate-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white border border-slate-200 rounded-full mb-6 shadow-sm">
            <Compass className="w-4 h-4 text-indigo-600" />
            <span className="text-[11px] font-black text-slate-600 uppercase tracking-[0.2em]">
              Navegue direto ao que importa
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-950 tracking-tighter leading-[1.08] mb-5">
            Tudo o que sua operação precisa, <span className="text-indigo-600">em um só ecossistema.</span>
          </h2>
          <p className="text-base md:text-lg text-slate-600 font-medium leading-relaxed">
            Escolha a área que você quer conhecer em detalhes sem precisar rolar páginas infinitas.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CARDS.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.to}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <Link
                  to={card.to}
                  className={`group flex flex-col justify-between h-full p-7 sm:p-9 rounded-3xl border-2 transition-all duration-300 hover:-translate-y-1.5 ${
                    card.dark
                      ? 'bg-[#0B0F19] border-slate-900 text-white shadow-[5px_5px_0px_0px_rgba(15,23,42,0.35)] hover:border-indigo-500'
                      : 'bg-white border-slate-200 text-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,0.06)] hover:border-indigo-500 hover:shadow-[6px_6px_0px_0px_rgba(79,70,229,0.14)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-lg border text-[10px] font-black uppercase tracking-widest ${card.accentBg} ${card.accentBorder} ${card.accentText}`}
                      >
                        {card.tag}
                      </span>
                      <div
                        className={`w-11 h-11 rounded-2xl ${card.iconBg} text-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <h3
                      className={`text-2xl sm:text-3xl font-extrabold tracking-tight mb-3 ${
                        card.dark ? 'text-white' : 'text-slate-950 group-hover:text-indigo-700'
                      } transition-colors`}
                    >
                      {card.title}
                    </h3>

                    <p
                      className={`text-sm sm:text-base font-medium leading-relaxed mb-6 ${
                        card.dark ? 'text-slate-400' : 'text-slate-600'
                      }`}
                    >
                      {card.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-8">
                      {card.highlights.map((item) => (
                        <span
                          key={item}
                          className={`text-[11px] font-bold px-3 py-1 rounded-full ${
                            card.dark
                              ? 'bg-slate-800 text-slate-300 border border-slate-700'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`flex items-center justify-between pt-5 border-t ${
                      card.dark ? 'border-slate-800' : 'border-slate-100'
                    }`}
                  >
                    <span
                      className={`text-xs font-black uppercase tracking-widest ${
                        card.dark ? 'text-indigo-400 group-hover:text-indigo-300' : 'text-indigo-600 group-hover:text-indigo-800'
                      }`}
                    >
                      {card.cta}
                    </span>
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                        card.dark
                          ? 'bg-indigo-600 text-white group-hover:translate-x-1'
                          : 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white group-hover:translate-x-1'
                      }`}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
