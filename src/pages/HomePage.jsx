import React from 'react';
import Hero from '../components/landing/Hero';
import AgitacaoDor from '../components/landing/AgitacaoDor';
import EcosystemHub from '../components/landing/EcosystemHub';
import FaqCTA from '../components/landing/FaqCTA';

export default function HomePage() {
  return (
    <div id="topo" className="pt-8 lg:pt-0">
      <Hero />
      <AgitacaoDor />
      <EcosystemHub />
      <FaqCTA showFaq={false} />
    </div>
  );
}
