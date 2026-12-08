import React from 'react';
import { Globe } from 'lucide-react';
import PageBanner from '../components/landing/PageBanner';
import Features from '../components/landing/Features';
import NextTabBanner from '../components/landing/NextTabBanner';

export default function VitrinePage() {
  return (
    <div id="vitrine">
      <PageBanner
        badge="Vitrine Digital & Marketing"
        icon={Globe}
        title="Sua marca em destaque, sem"
        highlight="dividir atenção em portais."
        subtitle="Tenha um site imobiliário de alto padrão otimizado para o Google, publique no Facebook Marketplace em 1 clique e gere artes prontas para o Instagram direto da plataforma."
      />
      <Features mode="vitrine" />
      <NextTabBanner
        prev={{ to: '/ia-whatsapp', label: 'IA & WhatsApp' }}
        next={{ to: '/planos', label: 'Ver Planos & FAQ' }}
      />
    </div>
  );
}
