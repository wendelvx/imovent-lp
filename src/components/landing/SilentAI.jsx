import React from 'react';
import { motion } from 'framer-motion';
import { 
  BotOff, Sparkles, Database, Home, 
  CalendarClock, CheckCircle2, ArrowRight, User
} from 'lucide-react';

const ultraSmoothEase = [0.16, 1, 0.3, 1];

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: ultraSmoothEase } }
};

const popIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 100, damping: 20 } }
};

export default function SilentAI() {
  return (
    <section className="bg-slate-950 py-32 px-6 lg:px-12 border-y-2 border-slate-900 relative overflow-hidden antialiased">
      
      {/* Background Sutil (Grid escuro e Glow) */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-[1fr_1.2fr] gap-16 lg:gap-20 items-center">
        
        {/* ==========================================
            COLUNA ESQUERDA: A Narrativa (Copy Afiada)
        ========================================== */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }} 
          variants={staggerContainer}
          className="flex flex-col items-start"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full mb-8 shadow-sm">
            <BotOff className="w-4 h-4 text-rose-400" />
            <span className="text-[10px] font-black text-slate-300 tracking-[0.2em] uppercase">Zero Robôs Falando</span>
          </motion.div>

          <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold text-white leading-[1.05] tracking-tight mb-8">
            Você conversa. <br/>
            <span className="text-indigo-400">O Imovent cuida do resto.</span>
          </motion.h2>

          <motion.p variants={fadeInUp} className="text-lg md:text-xl text-slate-400 font-medium leading-relaxed mb-12 max-w-xl">
            A conversa acontece no WhatsApp como sempre. Sem robô respondendo seu cliente. Sem formulário para preencher. Enquanto você foca no cliente, nossa tecnologia cuida dos dados e dos prazos.
          </motion.p>

          <motion.div variants={staggerContainer} className="space-y-6 w-full">
            {[
              { 
                icon: Database, 
                title: "Entende e Organiza", 
                desc: "Identifica o que o cliente procura, o orçamento e a região. As informações da conversa viram dados no CRM automaticamente." 
              },
              { 
                icon: Home, 
                title: "Encontra os Imóveis", 
                desc: "Quando o cliente descreve o que quer, o sistema já cruza as necessidades com o seu portfólio disponível." 
              },
              { 
                icon: CalendarClock, 
                title: "Não deixa o negócio morrer", 
                desc: 'O cliente disse "Me procure em dois meses"? O sistema agenda a tarefa na data exata para você nunca perder o timing.' 
              }
            ].map((item, i) => (
              <motion.div variants={fadeInUp} key={i} className="flex items-start gap-5 group">
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center flex-shrink-0 group-hover:border-indigo-500/50 group-hover:bg-indigo-900/20 transition-colors duration-300">
                  <item.icon className="w-5 h-5 text-slate-400 group-hover:text-indigo-400 transition-colors" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white mb-1.5 tracking-wide">{item.title}</h4>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed max-w-md">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-14 p-6 bg-indigo-950/30 border border-indigo-500/30 rounded-2xl w-full relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 rounded-l-2xl" />
            <p className="text-indigo-200 font-medium italic text-base sm:text-lg leading-relaxed pl-2">
              "O papel do corretor é negociar e fechar vendas. O papel da tecnologia é garantir que nenhuma oportunidade se perca no processo."
            </p>
          </motion.div>

        </motion.div>

        {/* ==========================================
            COLUNA DIREITA: Visualização Sem Sobreposição
        ========================================== */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={staggerContainer}
          className="relative w-full flex flex-col xl:flex-row items-center justify-center gap-6 xl:gap-8"
        >
          {/* O Telefone (WhatsApp Fake) */}
          <motion.div 
            variants={popIn} 
            className="w-full max-w-[290px] sm:max-w-[300px] bg-white rounded-[2.2rem] border-8 border-slate-900 shadow-2xl overflow-hidden flex flex-col h-[490px] shrink-0"
          >
            <div className="bg-emerald-600 px-4 py-3 flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <div>
                <h4 className="text-white text-sm font-bold leading-tight">Carlos Cliente</h4>
                <p className="text-emerald-100 text-[10px]">online</p>
              </div>
            </div>
            
            <div className="flex-1 bg-[#efeae2] p-4 flex flex-col gap-3 relative">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:12px_12px]" />
              
              <motion.div 
                initial={{ opacity: 0, x: -15 }} 
                whileInView={{ opacity: 1, x: 0 }} 
                transition={{ delay: 0.4, duration: 0.5 }}
                className="bg-white p-2.5 rounded-xl rounded-tl-none shadow-sm max-w-[90%] self-start relative z-10 text-xs text-slate-800 leading-snug"
              >
                Gostei da casa. Mas meu consórcio só libera em 60 dias. Tem algo no bairro Aeroporto até R$ 450 mil?
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: 15 }} 
                whileInView={{ opacity: 1, x: 0 }} 
                transition={{ delay: 1.2, duration: 0.5 }}
                className="bg-[#dcf8c6] p-2.5 rounded-xl rounded-tr-none shadow-sm max-w-[90%] self-end relative z-10 text-xs text-slate-800 leading-snug"
              >
                Perfeito, Carlos! Já tenho opções aqui. Vou te enviar os detalhes e te procuro assim que liberar.
              </motion.div>

              {/* Indicador de "IA Lendo" */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.85 }} 
                whileInView={{ opacity: 1, scale: 1 }} 
                transition={{ delay: 2.0, duration: 0.5 }}
                className="mt-auto bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center justify-center gap-2 border border-slate-700 shadow-xl self-center"
              >
                <Sparkles className="w-3 h-3 text-indigo-400" />
                <span className="text-[9px] font-bold text-white uppercase tracking-widest">Analisando Contexto...</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Seta Indicativa (Aparece em telas maiores) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }} 
            whileInView={{ opacity: 1, scale: 1 }} 
            transition={{ delay: 2.5 }}
            className="hidden xl:flex items-center justify-center text-indigo-400"
          >
            <div className="w-8 h-[2px] bg-gradient-to-r from-transparent to-indigo-500" />
            <ArrowRight className="w-5 h-5 -ml-1 text-indigo-400" />
          </motion.div>

          {/* O CRM Sincronizando (Sem cortar nada) */}
          <motion.div 
            variants={popIn} 
            className="w-full max-w-[340px] sm:max-w-[360px] bg-[#0f172a] rounded-2xl border border-slate-800 shadow-[0_10px_40px_rgba(79,70,229,0.15)] flex flex-col overflow-hidden shrink-0"
          >
            <div className="bg-slate-900 px-5 py-3.5 border-b border-slate-800 flex items-center justify-between">
              <span className="text-xs font-black text-slate-300 uppercase tracking-widest">Painel CRM</span>
              <span className="flex items-center gap-1.5 text-[9px] font-bold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded uppercase">
                <CheckCircle2 className="w-3 h-3" /> Atualizado Automaticamente
              </span>
            </div>

            <div className="p-5 flex flex-col gap-4">
              
              {/* Extração de Dados */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                transition={{ delay: 2.8 }}
              >
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Dados Extraídos da Conversa</p>
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-xs font-semibold text-slate-200 bg-slate-800 px-2.5 py-1 rounded-md border border-slate-700">R$ 450.000</span>
                  <span className="text-xs font-semibold text-slate-200 bg-slate-800 px-2.5 py-1 rounded-md border border-slate-700">Aeroporto</span>
                  <span className="text-xs font-semibold text-slate-200 bg-slate-800 px-2.5 py-1 rounded-md border border-slate-700">Compra (Consórcio)</span>
                </div>
              </motion.div>

              {/* Match de Imóveis */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                transition={{ delay: 3.3 }}
              >
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Imóveis Compatíveis Encontrados</p>
                <div className="bg-indigo-950/30 border border-indigo-500/30 p-3 rounded-xl flex items-center gap-3">
                  <div className="w-9 h-9 bg-indigo-900/60 border border-indigo-500/40 rounded-lg flex items-center justify-center shrink-0">
                    <Home className="w-4 h-4 text-indigo-300" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-indigo-200 truncate">Casa 3 Qts - Bairro Aeroporto</p>
                    <p className="text-[10px] text-indigo-400/80 font-mono mt-0.5">Ref: CA-104 • R$ 420.000</p>
                  </div>
                </div>
              </motion.div>

              {/* Follow-up Automático */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                transition={{ delay: 3.8 }}
              >
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Follow-up Programado</p>
                <div className="bg-emerald-950/30 border border-emerald-500/30 p-3 rounded-xl flex items-start gap-3">
                  <CalendarClock className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-emerald-200">Retomar Contato (Liberação de Consórcio)</p>
                    <p className="text-[10px] text-emerald-400/80 mt-0.5">Agendado automaticamente para daqui a 60 dias.</p>
                  </div>
                </div>
              </motion.div>

            </div>
          </motion.div>
          
        </motion.div>
      </div>
    </section>
  );
}