import React from 'react';
import { Layers } from 'lucide-react';
import PageBanner from '../components/landing/PageBanner';
import EngineCustomization from '../components/landing/EngineCustomization';
import LeadDossier from '../components/landing/LeadDossier';
import GovernanceSecurity from '../components/landing/GovernanceSecurity';
import NextTabBanner from '../components/landing/NextTabBanner';

export default function CrmPage() {
  return (
    <div id="solucao">
      <PageBanner
        badge="CRM & Gestão Imobiliária"
        icon={Layers}
        title="Controle total do funil, histórico e"
        highlight="segurança da sua carteira."
        subtitle="Desenhe seus próprios funis de venda ou locação, preserve cada detalhe do cliente em um dossiê blindado e nunca mais deixe um lead esfriar na mão da equipe."
      />
      <EngineCustomization />
      <LeadDossier />
      <GovernanceSecurity />
      <NextTabBanner
        prev={{ to: '/', label: 'Voltar ao Início' }}
        next={{ to: '/ia-whatsapp', label: 'IA Invisível & WhatsApp' }}
      />
    </div>
  );
}
