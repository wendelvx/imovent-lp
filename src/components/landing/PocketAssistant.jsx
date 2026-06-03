import React from 'react';
import { Smartphone, UserPlus, ArrowRightLeft, BellRing } from 'lucide-react';

export default function PocketAssistant() {
  return (
    <>
      {/* ==========================================
          1. EXTENSÃO OPERACIONAL (ASSISTENTE)
      ========================================== */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-24">
        <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-sm p-8 lg:p-12">
          
          {/* Cabeçalho do Bloco */}
          <div className="flex flex-col md:flex-row gap-12 items-start md:items-center mb-12">
            <div className="flex-1">
              
              {/* Tag com o mesmo estilo "Brutalista Premium" das Features */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-50 border-2 border-indigo-200 shadow-[2px_2px_0px_0px_rgba(79,70,229,0.2)] mb-6">
                <span className="flex w-2 h-2 rounded-full bg-indigo-600"></span>
                <span className="text-[10px] font-black text-indigo-900 tracking-widest uppercase">
                  Novo • Assistente de Bolso
                </span>
              </div>
              
              {/* Headline Pesada e Apertada */}
              <h3 className="text-4xl lg:text-5xl font-extrabold text-slate-950 mb-6 tracking-tighter leading-[1.1]">
                O corretor está na rua.<br/> A operação não pode ficar parada.
              </h3>
              
              {/* Parágrafos com text-lg e font-medium */}
              <p className="text-lg text-slate-600 leading-relaxed font-medium mb-6 max-w-2xl">
                Entre visitas, trânsito e dezenas de conversas acontecendo ao mesmo tempo, atualizar o CRM acaba ficando para depois. E é exatamente nesse intervalo que leads esfriam, retornos atrasam e oportunidades se perdem no meio das conversas.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed font-medium max-w-2xl">
                O Assistente de Bolso conecta o WhatsApp diretamente à operação do Imovent para que o corretor consiga continuar organizando tudo sem depender de computador, planilhas ou memória.
              </p>
            </div>
            
            {/* Ilustração / Mockup Minimalista */}
            <div className="hidden md:flex shrink-0 w-64 h-64 bg-slate-50 rounded-2xl border-2 border-slate-200 items-center justify-center p-6 relative overflow-hidden">
              <div className="absolute inset-0 bg-dotted-pattern opacity-50"></div>
              <div className="relative z-10 w-full bg-white rounded-xl shadow-sm border-2 border-slate-900 p-4 space-y-3">
                <div className="flex items-center gap-2 text-xs font-black tracking-wide text-slate-900 mb-2 border-b-2 border-slate-100 pb-2 uppercase">
                  <Smartphone className="w-4 h-4" />
                  <span>Extensão Ativa</span>
                </div>
                <div className="bg-indigo-50 border-2 border-indigo-200 text-indigo-800 text-[10px] px-3 py-2 font-bold tracking-wide uppercase">
                  Contato recebido. Ficha criada.
                </div>
                <div className="bg-slate-50 border-2 border-slate-200 text-slate-700 text-[11px] px-3 py-2 font-mono font-bold">
                  /agendar Visita amanhã 14h
                </div>
              </div>
            </div>
          </div>

          {/* 3 Mini Blocos Operacionais */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t-2 border-slate-100">
            
            {/* Mini Bloco 1 */}
            <div className="group flex flex-col gap-4 items-start">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0 border-2 border-indigo-200 shadow-[2px_2px_0px_0px_rgba(79,70,229,0.2)]">
                <UserPlus className="w-6 h-6 text-indigo-700" />
              </div>
              <div>
                <h4 className="text-lg font-extrabold text-slate-950 mb-2 leading-tight tracking-tight">
                  O lead entra no sistema antes mesmo de você abrir o notebook.
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  Compartilhe o contato do cliente no WhatsApp e o Imovent cria a ficha automaticamente dentro do funil. Sem copiar número. Sem cadastrar manualmente depois.
                </p>
              </div>
            </div>

            {/* Mini Bloco 2 */}
            <div className="group flex flex-col gap-4 items-start">
              <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 border-2 border-slate-200 shadow-[2px_2px_0px_0px_rgba(15,23,42,0.1)]">
                <ArrowRightLeft className="w-6 h-6 text-slate-800" />
              </div>
              <div>
                <h4 className="text-lg font-extrabold text-slate-950 mb-2 leading-tight tracking-tight">
                  Atualize o funil no ritmo da conversa.
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  Agende visitas, registre observações e mova etapas usando comandos simples no próprio WhatsApp. O sistema sincroniza tudo com a operação em tempo real.
                </p>
              </div>
            </div>

            {/* Mini Bloco 3 */}
            <div className="group flex flex-col gap-4 items-start">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0 border-2 border-emerald-200 shadow-[2px_2px_0px_0px_rgba(16,185,129,0.2)]">
                <BellRing className="w-6 h-6 text-emerald-700" />
              </div>
              <div>
                <h4 className="text-lg font-extrabold text-slate-950 mb-2 leading-tight tracking-tight">
                  O follow-up não morre no esquecimento.
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  Receba alertas de visitas, retornos pendentes e negociações paradas diretamente no WhatsApp para não deixar clientes esfriarem por falta de acompanhamento.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ==========================================
          2. O MANIFESTO OPERACIONAL (Ponte p/ Pricing)
      ========================================== */}
      <div className="mt-32 mb-16 max-w-4xl mx-auto text-center px-6">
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
    </>
  );
}