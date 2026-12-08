import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  MessageCircle, Zap, Wand2, ArrowRight, Plus, CheckSquare, Globe, 
  Search, LayoutDashboard, Database, Image as ImageIcon, User, Star, 
  ChevronLeft, ChevronRight, Smartphone, UserPlus, ArrowRightLeft, BellRing 
} from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const abstractUIStagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
};

const popIn = {
  hidden: { opacity: 0, scale: 0.95, y: 10 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
};

export default function Features({ mode = 'all' }) {
  const [activeSite, setActiveSite] = useState(0);

  const showWhatsapp = mode === 'all' || mode === 'whatsapp';
  const showVitrine = mode === 'all' || mode === 'vitrine';
  
  const sites = [
    "/executive-hero.webp",
    "/architect-hero.webp",
    "/visionary-hero.webp"
  ];

  const nextSite = () => setActiveSite((prev) => (prev + 1) % sites.length);
  const prevSite = () => setActiveSite((prev) => (prev - 1 + sites.length) % sites.length);

  return (
    <section className={`bg-white ${mode === 'all' ? 'py-32' : 'py-20 md:py-24'} px-6 lg:px-12 relative overflow-hidden border-b border-slate-200`}>
      
      {/* Título de Comando */}
      {mode === 'all' && (
        <div className="max-w-6xl mx-auto mb-32 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-[11px] font-[800] text-indigo-700 uppercase tracking-[0.3em] mb-4">Ferramentas que trabalham por você</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-slate-950 tracking-tighter">
              A infraestrutura que <span className="text-indigo-600">organiza a casa</span> e acelera as vendas.
            </h3>
          </motion.div>
        </div>
      )}

      <div className="max-w-6xl mx-auto flex flex-col gap-24 lg:gap-32">
        
        {/* ==========================================
            1. EXTENSÃO WEB (PC) - Produtividade na Mesa
        ========================================== */}
        {showWhatsapp && (
        <motion.div id="crm-engine" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <motion.div variants={fadeInUp} className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border-2 border-emerald-200 shadow-[2px_2px_0px_0px_rgba(16,185,129,0.2)] mb-6">
              <MessageCircle className="w-4 h-4 text-emerald-700" />
              <span className="text-[10px] font-black text-emerald-900 tracking-widest uppercase">Operação em Tempo Real</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-950 mb-6 tracking-tighter leading-[1.1]">
              Pare de perder vendas no meio das conversas do <span className="text-emerald-600">WhatsApp.</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed font-medium mb-8">
              Você passa o dia no WhatsApp Web negociando, mas o CRM fica em outra aba, esquecido. Nossa <strong>Extensão Exclusiva</strong> acopla o Imovent diretamente à tela do seu chat. Salve contatos e atualize o funil no ritmo da conversa, sem nunca trocar de tela.
            </p>
            <ul className="space-y-4">
              {[
                <><strong>Fim do "Copia e Cola":</strong> Salve o número, nome e o que o cliente quer no sistema com apenas um clique, direto da conversa.</>,
                <><strong>Gestão Simultânea:</strong> Mova o cliente de etapa, adicione notas e agende visitas pela própria interface do WhatsApp Web.</>,
                <><strong>Follow-up Blindado:</strong> Tudo o que é anotado vai pro dossiê. Alertas garantem que nenhuma negociação morra por falta de retorno.</>
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-900 font-bold text-sm tracking-wide">
                  <CheckSquare className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" /> 
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div variants={fadeInUp} className="order-1 lg:order-2 bg-slate-50 border-2 border-slate-900 p-8 shadow-solid-premium relative">
            <motion.div variants={abstractUIStagger} className="w-full max-w-sm mx-auto bg-white border-2 border-slate-900 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] relative z-10 overflow-hidden">
              
              {/* Chrome Fake Header */}
              <div className="bg-slate-100 border-b-2 border-slate-900 px-3 py-2 flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-400 border border-slate-900"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400 border border-slate-900"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 border border-slate-900"></div>
                </div>
                <div className="bg-white border border-slate-300 text-[9px] px-3 py-1 rounded flex-1 font-mono text-slate-400 flex items-center gap-2">
                  <Globe className="w-3 h-3 opacity-50" /> web.whatsapp.com
                </div>
              </div>

              <div className="p-0 flex flex-col">
                <div className="flex">
                   <div className="w-16 border-r-2 border-slate-100 bg-slate-50 p-2 space-y-3 hidden sm:block">
                     {[...Array(4)].map((_, i) => (
                       <div key={i} className={`h-10 w-10 rounded-full border-2 border-slate-200 bg-white ${i === 0 ? 'border-emerald-500' : ''}`}></div>
                     ))}
                   </div>
                   
                   <div className="flex-1 p-6 bg-white">
                     <div className="flex items-center gap-4 border-b-2 border-slate-100 pb-4 mb-6">
                       <div className="w-12 h-12 bg-emerald-500 border-2 border-slate-900 flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                         <User className="text-white w-6 h-6"/>
                       </div>
                       <div className="flex-1">
                         <h4 className="text-sm font-black text-slate-900 leading-tight">Ricardo Almeida</h4>
                         <p className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest italic">Digitando...</p>
                       </div>
                     </div>
                     
                     <div className="space-y-4">
                       <motion.div variants={popIn} className="w-[90%] bg-slate-50 border-2 border-slate-200 p-3 relative rounded-r-xl rounded-bl-xl">
                          <p className="text-[10px] text-slate-700 font-bold leading-relaxed">"Gostei muito daquela casa com 3 suítes no Aeroporto. Como fazemos?"</p>
                       </motion.div>

                       <motion.div variants={popIn} className="w-full bg-white border-2 border-indigo-600 shadow-[4px_4px_0px_0px_rgba(79,70,229,1)] mt-2 overflow-hidden">
                          <div className="bg-indigo-600 px-3 py-1.5 flex justify-between items-center">
                             <span className="text-[8px] font-black text-white uppercase tracking-tighter">Imovent: Gestão de Lead</span>
                             <Zap className="w-3 h-3 text-amber-400 fill-amber-400" />
                          </div>
                          <div className="p-3 space-y-2.5">
                             <div className="flex flex-col gap-1">
                                <label className="text-[7px] font-black text-slate-400 uppercase">Status no Funil</label>
                                <div className="h-7 w-full bg-indigo-50 border border-indigo-100 flex items-center px-2 text-[9px] font-black text-indigo-700 italic">
                                   Visita Marcada
                                </div>
                             </div>
                             <button className="h-9 w-full bg-slate-900 text-white flex items-center justify-center gap-2 hover:bg-slate-800 transition-all">
                                <Plus className="w-3 h-3 text-emerald-400" />
                                <span className="text-[9px] font-black uppercase tracking-widest">Salvar no CRM</span>
                             </button>
                          </div>
                       </motion.div>
                     </div>
                   </div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={popIn} className="absolute -right-4 -bottom-4 bg-amber-400 border-2 border-slate-900 p-3 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] rotate-3 z-20 hidden md:block">
               <span className="text-[9px] font-black text-slate-950 uppercase tracking-widest block text-center">Gestão Sem<br/>Trocar de Aba</span>
            </motion.div>

            <div className="absolute inset-0 bg-dotted-pattern opacity-30 pointer-events-none"></div>
          </motion.div>
        </motion.div>
        )}

        {/* ==========================================
            1.5 ASSISTENTE DE BOLSO (RUA/MOBILE) - Mobilidade
        ========================================== */}
        {showWhatsapp && (
        <motion.div id="pocket-assistant" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp} className="w-full">
          <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-sm p-8 lg:p-12">
            
            {/* Cabeçalho do Bloco */}
            <div className="flex flex-col md:flex-row gap-12 items-start md:items-center mb-12">
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-50 border-2 border-indigo-200 shadow-[2px_2px_0px_0px_rgba(79,70,229,0.2)] mb-6">
                  <span className="flex w-2 h-2 rounded-full bg-indigo-600"></span>
                  <span className="text-[10px] font-black text-indigo-900 tracking-widest uppercase">
                    Novo • Assistente de Bolso
                  </span>
                </div>
                
                <h3 className="text-4xl lg:text-5xl font-extrabold text-slate-950 mb-6 tracking-tighter leading-[1.1]">
                  O corretor está na rua.<br/> A operação não pode ficar parada.
                </h3>
                
                <p className="text-lg text-slate-600 leading-relaxed font-medium mb-6 max-w-2xl">
                  A maioria dos CRMs funciona bem até você sair do escritório. Depois disso, informações ficam presas na memória, em anotações soltas ou para serem cadastradas "mais tarde". E é aí que oportunidades se perdem.
                </p>
                <p className="text-lg text-slate-600 leading-relaxed font-medium max-w-2xl">
                  Seu CRM não deveria depender da sua memória. O <strong>Assistente de Bolso</strong> funciona como um braço direito operacional dentro do WhatsApp, ajudando a registrar informações, organizar negociações e manter o funil atualizado mesmo durante visitas, reuniões e deslocamentos.
                </p>
              </div>
              
              <div className="hidden md:flex shrink-0 w-64 h-64 bg-slate-50 rounded-2xl border-2 border-slate-200 items-center justify-center p-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-dotted-pattern opacity-50"></div>
                <div className="relative z-10 w-full bg-white rounded-xl shadow-sm border-2 border-slate-900 p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-black tracking-wide text-slate-900 mb-2 border-b-2 border-slate-100 pb-2 uppercase">
                    <Smartphone className="w-4 h-4" />
                    <span>Bot Assistente</span>
                  </div>
                  <div className="bg-indigo-50 border-2 border-indigo-200 text-indigo-800 text-[10px] px-3 py-2 font-bold tracking-wide uppercase">
                    Visita registrada com sucesso.
                  </div>
                  <div className="bg-slate-50 border-2 border-slate-200 text-slate-700 text-[11px] px-3 py-2 font-mono font-bold">
                    /nota Cliente gostou do quintal
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Mini Blocos Operacionais - Foco na Mobilidade */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t-2 border-slate-100">
              <div className="group flex flex-col gap-4 items-start">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0 border-2 border-indigo-200 shadow-[2px_2px_0px_0px_rgba(79,70,229,0.2)]">
                  <CheckSquare className="w-6 h-6 text-indigo-700" />
                </div>
                <div>
                  <h4 className="text-lg font-extrabold text-slate-950 mb-2 leading-tight tracking-tight">
                    A visita termina. O CRM já está atualizado.
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed font-medium">
                    Registre observações, propostas e próximos passos diretamente pelo WhatsApp antes mesmo de entrar no carro.
                  </p>
                </div>
              </div>

              <div className="group flex flex-col gap-4 items-start">
                <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 border-2 border-slate-200 shadow-[2px_2px_0px_0px_rgba(15,23,42,0.1)]">
                  <ArrowRightLeft className="w-6 h-6 text-slate-800" />
                </div>
                <div>
                  <h4 className="text-lg font-extrabold text-slate-950 mb-2 leading-tight tracking-tight">
                    Continue movendo negociações sem voltar ao escritório.
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed font-medium">
                    Atualize etapas, agende visitas e organize o funil usando comandos simples enquanto está na rua.
                  </p>
                </div>
              </div>

              <div className="group flex flex-col gap-4 items-start">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0 border-2 border-emerald-200 shadow-[2px_2px_0px_0px_rgba(16,185,129,0.2)]">
                  <BellRing className="w-6 h-6 text-emerald-700" />
                </div>
                <div>
                  <h4 className="text-lg font-extrabold text-slate-950 mb-2 leading-tight tracking-tight">
                    O sistema lembra do que sua rotina tenta esquecer.
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed font-medium">
                    Receba alertas de retornos pendentes, visitas e negociações paradas diretamente no WhatsApp para não deixar oportunidades esfriarem.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        )}

        {/* ==========================================
            2. VITRINE DIGITAL
        ========================================== */}
        {showVitrine && (
        <motion.div id="vitrine-digital" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center lg:flex-row-reverse">
          <motion.div variants={fadeInUp} className="lg:order-2">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-50 border-2 border-amber-200 shadow-[2px_2px_0px_0px_rgba(245,158,11,0.2)] mb-6">
              <Star className="w-4 h-4 text-amber-600 fill-amber-600" />
              <span className="text-[10px] font-black text-amber-900 tracking-widest uppercase">Vitrine de Alto Padrão</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-950 mb-6 tracking-tighter leading-[1.1]">
              Deixe de ser só mais um. Torne-se a referência na sua região.
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed font-medium mb-8">
              Anunciar em portais é dividir a atenção do seu cliente com dezenas de concorrentes. Ter um site próprio de alto padrão é construir a sua autoridade. Mostre exclusividade, passe credibilidade imediata e feche negócios sem disputar o clique.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 border-2 border-slate-200 flex items-center gap-3 shadow-[2px_2px_0px_0px_rgba(15,23,42,0.05)]">
                <Globe className="w-5 h-5 text-indigo-600" />
                <span className="text-xs font-[800] text-slate-900 uppercase tracking-wide">Design Exclusivo</span>
              </div>
              <div className="p-4 bg-slate-50 border-2 border-slate-200 flex items-center gap-3 shadow-[2px_2px_0px_0px_rgba(15,23,42,0.05)]">
                <Database className="w-5 h-5 text-indigo-600" />
                <span className="text-xs font-[800] text-slate-900 uppercase tracking-wide">Leads Seus</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div variants={fadeInUp} className="lg:order-1 bg-slate-50 border-2 border-slate-900 p-6 md:p-8 shadow-solid-premium relative">
            <motion.div variants={abstractUIStagger} className="relative z-10 w-full bg-white border-2 border-slate-900 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] overflow-hidden group flex flex-col">
               <div className="w-full bg-slate-100 border-b-2 border-slate-900 px-4 py-3 flex items-center justify-between z-20">
                  <div className="flex gap-2">
                     <div className="w-3 h-3 rounded-full bg-rose-400 border-2 border-slate-900"></div>
                     <div className="w-3 h-3 rounded-full bg-amber-400 border-2 border-slate-900"></div>
                     <div className="w-3 h-3 rounded-full bg-emerald-400 border-2 border-slate-900"></div>
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Modelo {activeSite + 1} / {sites.length}</span>
                  <div className="w-10"></div>
               </div>

               <div className="relative w-full">
                  <motion.img 
                     key={activeSite}
                     src={sites[activeSite]} 
                     alt={`Template de Site ${activeSite + 1}`} 
                     className="w-full h-auto object-cover block"
                     initial={{ opacity: 0, x: 20 }}
                     animate={{ opacity: 1, x: 0 }}
                     transition={{ duration: 0.4 }}
                  />

                  <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-2 md:px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                     <button onClick={prevSite} className="bg-white border-2 border-slate-900 p-2 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:bg-slate-100 active:translate-y-[2px] active:translate-x-[2px] active:shadow-none transition-all">
                        <ChevronLeft className="w-6 h-6 text-slate-900" />
                     </button>
                     <button onClick={nextSite} className="bg-white border-2 border-slate-900 p-2 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:bg-slate-100 active:translate-y-[2px] active:translate-x-[2px] active:shadow-none transition-all">
                        <ChevronRight className="w-6 h-6 text-slate-900" />
                     </button>
                  </div>

                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 bg-slate-900/80 backdrop-blur-md px-3 py-2 rounded-full border-2 border-slate-900">
                     {sites.map((_, i) => (
                       <button 
                         key={i} 
                         onClick={() => setActiveSite(i)} 
                         className={`w-2.5 h-2.5 border-2 border-slate-900 rounded-full transition-colors ${i === activeSite ? 'bg-amber-400' : 'bg-white'}`} 
                       />
                     ))}
                  </div>
               </div>
            </motion.div>

            <motion.div variants={popIn} className="absolute -bottom-6 -left-6 bg-emerald-400 border-2 border-slate-900 p-4 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] rotate-[-6deg] z-20 pointer-events-none">
              <span className="text-[11px] font-black uppercase tracking-widest text-emerald-950 block text-center">Alto<br/>Padrão</span>
            </motion.div>

            <div className="absolute inset-0 bg-dotted-pattern opacity-50 pointer-events-none"></div>
          </motion.div>
        </motion.div>
        )}

        {/* ==========================================
            3. AUTOMAÇÕES
        ========================================== */}
        {showVitrine && (
        <motion.div id="automacoes" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <motion.div variants={fadeInUp}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-rose-50 border-2 border-rose-200 shadow-[2px_2px_0px_0px_rgba(225,29,72,0.2)] mb-6">
              <Zap className="w-4 h-4 text-rose-600" />
              <span className="text-[10px] font-black text-rose-900 tracking-widest uppercase">Trabalho no Automático</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-950 mb-6 tracking-tighter leading-[1.1]">
              Deixe o trabalho braçal e chato com a gente.
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed font-medium mb-8">
              Seu tempo deve ser gasto fechando negócios, não fazendo tarefas repetitivas. Use nosso sistema para anunciar no <strong>Facebook Marketplace com um clique</strong> e crie artes prontas para o Instagram direto na plataforma — sem complicação.
            </p>
            <Link
              to="/planos"
              className="inline-flex items-center gap-3 text-indigo-700 font-[800] uppercase tracking-wide text-sm group hover:text-indigo-900 transition-colors"
            >
              Ver Planos com Automações <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
          
          <motion.div variants={fadeInUp} className="bg-slate-50 border-2 border-slate-900 p-8 shadow-solid-premium relative">
            <div className="grid grid-cols-1 gap-4 relative z-10">
               
               <motion.div whileHover={{ x: 4 }} className="bg-white border-2 border-slate-900 p-4 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex items-center gap-5 transition-transform">
                  <div className="w-14 h-14 bg-indigo-600 border-2 border-slate-900 flex items-center justify-center flex-shrink-0">
                     <Wand2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                     <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide mb-1">Facebook Marketplace</h4>
                     <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                        <span className="w-2 h-2 bg-emerald-500 inline-block"></span>
                        Postagem Rápida em Massa
                     </p>
                  </div>
               </motion.div>

               <motion.div whileHover={{ x: 4 }} className="bg-white border-2 border-slate-900 p-4 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex items-center gap-5 transition-transform">
                  <div className="w-14 h-14 bg-rose-500 border-2 border-slate-900 flex items-center justify-center flex-shrink-0">
                     <ImageIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                     <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide mb-1">Criação de Artes</h4>
                     <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                        <span className="w-2 h-2 bg-indigo-500 inline-block"></span>
                        Templates Prontos para Uso
                     </p>
                  </div>
               </motion.div>

               <div className="absolute -bottom-6 -right-6 bg-slate-900 text-white border-2 border-slate-800 p-3 shadow-solid-dark rotate-[-5deg]">
                 <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 block text-center">Tempo<br/>Livre</span>
               </div>
            </div>
          </motion.div>
        </motion.div>
        )}

      </div>

      {/* ==========================================
          O MANIFESTO OPERACIONAL (Ponte p/ Pricing)
      ========================================== */}
      {showVitrine && (
      <div className="mt-24 mb-8 max-w-4xl mx-auto text-center px-6 relative z-10">
        <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-950 mb-8 tracking-tighter leading-[1.1]">
          Parece que o sistema foi desenhado sob medida para a rotina do corretor?
        </h2>
        
        <p className="text-2xl font-black text-indigo-600 uppercase tracking-widest mb-10">
          Porque foi.
        </p>
        
        <p className="text-lg text-slate-600 leading-relaxed font-medium mb-6">
          O Imovent nasceu de dentro da operação imobiliária, convivendo com o caos real do WhatsApp, dos leads esquecidos e da correria de quem passa o dia inteiro entre visitas e negociações.
        </p>
        
        <p className="text-lg text-slate-600 leading-relaxed font-medium">
          Cada detalhe da plataforma existe para resolver problemas que <strong className="font-extrabold text-slate-950">quem nunca vendeu imóvel simplesmente não vê.</strong>
        </p>
      </div>
      )}

    </section>
  );
}