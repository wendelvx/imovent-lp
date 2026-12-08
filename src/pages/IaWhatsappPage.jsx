import React from 'react';
import { Sparkles } from 'lucide-react';
import PageBanner from '../components/landing/PageBanner';
import SilentAI from '../components/landing/SilentAI';
import Features from '../components/landing/Features';
import NextTabBanner from '../components/landing/NextTabBanner';

export default function IaWhatsappPage() {
  return (
    <div id="ia-whatsapp">
      <PageBanner
        dark
        badge="IA Invisível & Mobilidade"
        icon={Sparkles}
        title="Você conversa no WhatsApp."
        highlight="O Imovent organiza tudo nos bastidores."
        subtitle="Zero robôs afastando seu cliente. Una a inteligência silenciosa no atendimento com a Extensão do WhatsApp Web no escritório e o Assistente de Bolso na rua."
      />
      <SilentAI />
      <Features mode="whatsapp" />
      <NextTabBanner
        prev={{ to: '/crm', label: 'CRM & Gestão' }}
        next={{ to: '/vitrine', label: 'Site Próprio & Marketing' }}
      />
    </div>
  );
}
