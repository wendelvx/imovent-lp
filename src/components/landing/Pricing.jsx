import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, ShieldCheck, Plus, CheckSquare, Wallet, Sparkles, Coins } from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } }
};

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  // Fonte de dados estrita baseada no SUBSCRIPTION_CONFIG do backend
  const plans = {
    SOLO: {
      name: 'Solo',
      badge: 'Sua Vitrine Digital',
      monthlyPrice: 127,
      annualPrice: 97, // Faturado anualmente (x12)
      description: 'Ideal para quem está começando ou atua sozinho.',
      features: [
        'Site Imobiliário (SEO Otimizado)',
        <><strong>Extensão Marketplace</strong> (Postagem 1 clique)</>,
        <><strong>Extensão WhatsApp Web</strong> Exclusiva</>,
        '1 Conta de Acesso (Gestor)',
        'Até 100 Imóveis no Portfólio',
        'Até 50 fotos por imóvel'
      ],
      aiTrial: '14 dias de IA Grátis (50 Créditos cortesia)',
      addons: [
        { label: '+1 Corretor na conta', price: 'R$ 59,90/mês' },
        { label: '+50 Vagas de Imóveis', price: 'R$ 39,90/mês' },
        { label: '+20 Fotos por imóvel', price: 'R$ 29,90/mês' },
        { label: 'Assento IA extra (+150 créditos)', price: 'R$ 49,90/mês' }
      ],
      theme: 'light'
    },
    TEAM: {
      name: 'Team',
      badge: 'Gestão e Equipe',
      popular: true,
      monthlyPrice: 347,
      annualPrice: 287,
      description: 'Sua imobiliária organizada e dados protegidos.',
      features: [
        'Tudo do plano Solo, e mais:',
        'Controle de Acessos e Permissões',
        'Repasse Automático de Leads (Roleta)',
        'Incluso 5 Usuários (Gestor + Equipe)',
        'Até 500 Imóveis no Portfólio',
        'Até 70 fotos por imóvel'
      ],
      aiTrial: '1 Assento de IA incluso (150 Créditos/mês)',
      addons: [
        { label: '+1 Novo Usuário', price: 'R$ 29,90/mês' },
        { label: '+100 Vagas de Imóveis', price: 'R$ 39,90/mês' },
        { label: '+30 Fotos por imóvel', price: 'R$ 39,90/mês' },
        { label: 'Assento IA extra (+150 créditos)', price: 'R$ 44,90/mês' }
      ],
      theme: 'dark'
    },
    SCALE: {
      name: 'Scale',
      badge: 'Expansão e Escala',
      monthlyPrice: 697,
      annualPrice: 577,
      description: 'Estrutura robusta para grandes operações.',
      features: [
        'Tudo do plano Team, e mais:',
        'Suporte Prioritário e Onboarding',
        'Incluso 15 Usuários',
        'Até 1.500 Imóveis no Portfólio',
        'Até 100 fotos por imóvel'
      ],
      aiTrial: '3 Assentos de IA inclusos (450 Créditos/mês)',
      addons: [
        { label: '+1 Novo Usuário', price: 'R$ 22,90/mês' },
        { label: '+250 Vagas de Imóveis', price: 'R$ 49,90/mês' },
        { label: 'Fotos Ilimitadas (até 999)', price: 'R$ 59,90/mês' },
        { label: 'Assento IA extra (+150 créditos)', price: 'R$ 39,90/mês' }
      ],
      theme: 'light'
    }
  };

  const creditPackages = [
    { credits: 100, price: 'R$ 29,90', perCredit: 'R$ 0,30' },
    { credits: 300, price: 'R$ 69,90', perCredit: 'R$ 0,23', popular: true },
    { credits: 500, price: 'R$ 99,90', perCredit: 'R$ 0,19' }
  ];

  return (
    <section className="bg-slate-50 py-32 px-4 sm:px-6 lg:px-8 border-y-2 border-slate-900 relative overflow-hidden">
      
      {/* Background Decorativo */}
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-indigo-50/50 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto text-center mb-16 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 border-2 border-indigo-200 shadow-[2px_2px_0px_0px_rgba(79,70,229,0.2)] mb-6 rounded-lg">
            <Wallet className="w-4 h-4 text-indigo-700" />
            <span className="text-[11px] font-black text-indigo-900 tracking-widest uppercase">Investimento que se paga</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-950 mb-6 tracking-tighter leading-[1.05]">
            O sistema que custa menos que <br className="hidden md:block"/>
            <span className="text-indigo-600">uma venda perdida.</span>
          </h2>
          <p className="text-lg text-slate-600 font-medium px-4 max-w-2xl mx-auto leading-relaxed mb-10">
            Comece com 7 dias de teste grátis no cartão. Infraestrutura completa de vitrine, CRM e inteligência artificial que cresce junto com sua imobiliária.
          </p>

          {/* Toggle Mensal/Anual */}
          <div className="flex items-center justify-center gap-3">
            <span className={`text-sm font-bold ${!isAnnual ? 'text-slate-900' : 'text-slate-500'}`}>Mensal</span>
            <button 
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative inline-flex h-7 w-14 items-center rounded-full bg-slate-900 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${isAnnual ? 'translate-x-8' : 'translate-x-1'}`} />
            </button>
            <span className={`text-sm font-bold flex items-center gap-2 ${isAnnual ? 'text-slate-900' : 'text-slate-500'}`}>
              Anual 
              <span className="bg-emerald-100 text-emerald-800 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-emerald-200">
                Economize ~20%
              </span>
            </span>
          </div>
        </motion.div>
      </div>

      {/* Cards de Preço */}
      <motion.div 
        variants={staggerContainer} 
        initial="hidden" 
        whileInView="visible" 
        viewport={{ once: true, margin: "-50px" }} 
        className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-8 items-stretch relative z-10"
      >
        {Object.entries(plans).map(([key, plan]) => {
          const isDark = plan.theme === 'dark';
          const currentPrice = isAnnual ? plan.annualPrice : plan.monthlyPrice;
          const cycleQuery = isAnnual ? 'ANNUALLY' : 'MONTHLY';

          return (
            <motion.div 
              key={key}
              variants={fadeInUp} 
              className={`flex flex-col h-full rounded-3xl p-8 border-2 transition-transform hover:-translate-y-2 relative
                ${isDark 
                  ? 'bg-slate-950 border-indigo-500 shadow-[8px_8px_0px_0px_rgba(79,70,229,1)] transform lg:-translate-y-4' 
                  : 'bg-white border-slate-900 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]'}
              `}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest py-1.5 px-4 border-2 border-indigo-400 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] flex items-center gap-2 whitespace-nowrap rounded-full">
                  <Zap className="w-3 h-3 fill-amber-400 text-amber-400" />
                  Mais Escolhido
                </div>
              )}

              <div className="mb-6 border-b-2 pb-6 border-opacity-20 border-slate-500">
                <h3 className={`text-2xl font-black tracking-tight uppercase mb-2 ${isDark ? 'text-white' : 'text-slate-950'}`}>
                  {plan.name}
                </h3>
                <p className={`text-xs font-bold uppercase tracking-wide inline-block px-2 py-1 rounded border ${isDark ? 'text-indigo-300 bg-indigo-950 border-indigo-800' : 'text-slate-600 bg-slate-100 border-slate-200'}`}>
                  {plan.badge}
                </p>
              </div>

              <div className="mb-2 flex items-baseline gap-1">
                <span className={`text-5xl font-black tracking-tighter ${isDark ? 'text-white' : 'text-slate-950'}`}>
                  R$ {currentPrice}
                </span>
                <span className={`text-sm font-black uppercase tracking-widest ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  /mês
                </span>
              </div>
              
              {isAnnual && (
                <p className={`text-[11px] font-medium mb-1 ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>
                  Faturado anualmente (R$ {currentPrice * 12}/ano)
                </p>
              )}

              <div className={`mt-4 mb-8 text-[11px] font-black inline-block px-3 py-1.5 border rounded self-start uppercase tracking-wider ${isDark ? 'text-indigo-200 bg-indigo-900/30 border-indigo-800' : 'text-slate-700 bg-slate-50 border-slate-200'}`}>
                {plan.description}
              </div>

              {/* Box da IA Destacado */}
              <div className={`mb-6 p-4 rounded-xl border flex items-start gap-3 ${isDark ? 'bg-indigo-950/50 border-indigo-500/50' : 'bg-indigo-50 border-indigo-100'}`}>
                <Sparkles className={`w-5 h-5 flex-shrink-0 mt-0.5 ${isDark ? 'text-indigo-400 fill-indigo-400/20' : 'text-indigo-600 fill-indigo-100'}`} />
                <div>
                  <p className={`text-xs font-black uppercase tracking-wider mb-1 ${isDark ? 'text-indigo-300' : 'text-indigo-800'}`}>
                    Inteligência Artificial
                  </p>
                  <p className={`text-sm font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    {plan.aiTrial}
                  </p>
                </div>
              </div>

              {/* Lista de Features */}
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className={`flex items-start gap-3 text-sm font-medium ${isDark ? 'text-slate-300' : 'text-slate-900'}`}>
                    <CheckSquare className={`w-5 h-5 flex-shrink-0 mt-0.5 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Preços Opcionais (Add-ons) */}
              <div className="mt-auto">
                <div className={`p-4 border-2 mb-6 flex flex-col gap-2 rounded-xl ${isDark ? 'bg-[#0B0F19] border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <span className={`uppercase tracking-widest text-[10px] font-black flex items-center gap-2 mb-1 ${isDark ? 'text-indigo-400' : 'text-indigo-700'}`}>
                    <Plus className="w-3 h-3" /> Precisa crescer? (Add-ons Recorrentes)
                  </span>
                  {plan.addons.map((addon, idx) => (
                    <div key={idx} className={`flex justify-between items-center text-xs font-bold border-b pb-2 last:border-0 last:pb-0 ${isDark ? 'text-slate-400 border-slate-800' : 'text-slate-600 border-slate-200'}`}>
                      <span>{addon.label}</span> 
                      <span className={`font-black ${isDark ? 'text-white' : 'text-slate-950'}`}>{addon.price}</span>
                    </div>
                  ))}
                </div>

                <a href={`/register?plan=${key}&cycle=${cycleQuery}`} className="block">
                  <button className={`w-full py-4 text-sm font-black uppercase tracking-widest rounded-xl transition-all duration-300 active:translate-y-1 ${
                    isDark 
                      ? 'bg-indigo-600 text-white border-2 border-indigo-400 hover:bg-indigo-700 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none' 
                      : 'bg-white border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:shadow-none'
                  }`}>
                    Começar 7 Dias Grátis
                  </button>
                </a>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Box Transparente: Recargas Avulsas de IA (Top-ups) */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true }} 
        className="max-w-4xl mx-auto mt-20 bg-white border-2 border-slate-900 p-8 rounded-3xl shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] relative z-10"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-slate-200 pb-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-100 border border-indigo-200 rounded-2xl">
              <Coins className="w-8 h-8 text-indigo-600" />
            </div>
            <div>
              <h4 className="text-xl font-black text-slate-900 tracking-tight">Acabaram os créditos de IA no mês?</h4>
              <p className="text-sm text-slate-500 font-medium mt-0.5">Recarregue sob demanda a qualquer momento sem alterar o valor do seu plano fixo.</p>
            </div>
          </div>
          <span className="text-xs font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-200 px-3 py-1.5 rounded-xl whitespace-nowrap">
            Sem fidelidade ou mensalidade extra
          </span>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          {creditPackages.map((pkg, i) => (
            <div 
              key={i} 
              className={`p-4 rounded-2xl border-2 flex flex-col justify-between ${pkg.popular ? 'border-indigo-600 bg-indigo-50/40 shadow-sm' : 'border-slate-200 bg-slate-50/50'}`}
            >
              <div>
                {pkg.popular && (
                  <span className="text-[10px] font-black uppercase text-indigo-600 bg-indigo-100 px-2 py-0.5 rounded mb-2 inline-block">
                    Melhor Custo-Benefício
                  </span>
                )}
                <p className="font-extrabold text-slate-900 text-base">+{pkg.credits} Créditos</p>
                <p className="text-xs text-slate-500 font-medium mt-0.5">({pkg.perCredit} por qualificação)</p>
              </div>
              <p className="text-xl font-black text-slate-900 mt-4">{pkg.price}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Footer de Confiança */}
      <motion.div 
        initial={{ opacity: 0 }} 
        whileInView={{ opacity: 1 }} 
        viewport={{ once: true }} 
        transition={{ delay: 0.2 }} 
        className="mt-20 text-center flex flex-col sm:flex-row items-center justify-center gap-3 text-slate-600 font-bold uppercase tracking-wide text-xs px-4"
      >
        <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
        <p>Pagamento Seguro pelo Asaas. Cancele sua assinatura quando quiser diretamente pelo painel.</p>
      </motion.div>

    </section>
  );
}