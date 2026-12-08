import React from 'react';
import Pricing from '../components/landing/Pricing';
import FaqCTA from '../components/landing/FaqCTA';
import NextTabBanner from '../components/landing/NextTabBanner';

export default function PlanosPage() {
  return (
    <div id="precos" className="pt-14 lg:pt-8">
      <Pricing />
      <FaqCTA showFaq={true} />
      <NextTabBanner
        prev={{ to: '/vitrine', label: 'Site & Marketing' }}
        next={{ to: '/', label: 'Voltar ao Início' }}
      />
    </div>
  );
}
