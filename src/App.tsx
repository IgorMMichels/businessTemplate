import { useState } from 'react';
import { businessConfig } from './data/content';
import type { HeroVariant } from './types';

import { HeaderNormal } from './components/layout/HeaderNormal';
import { VariantSelector } from './components/layout/VariantSelector';
import { WhatsAppButton } from './components/layout/WhatsAppButton';

import { HeroA } from './components/sections/HeroA';
import { HeroB } from './components/sections/HeroB';
import { HeroC } from './components/sections/HeroC';
import { Features } from './components/sections/Features';
import { Menu } from './components/sections/Menu';
import { About } from './components/sections/About';
import { Gallery } from './components/sections/Gallery';
import { Testimonials } from './components/sections/Testimonials';
import { Location } from './components/sections/Location';
import { Reservation } from './components/sections/Reservation';
import { FooterSection } from './components/sections/FooterSection';

const heroMap: Record<HeroVariant, React.FC<{ cfg: typeof businessConfig }>> = {
  A: HeroA,
  B: HeroB,
  C: HeroC,
};

export default function App() {
  const [heroVariant, setHeroVariant] = useState<HeroVariant>('A');
  const HeroComponent = heroMap[heroVariant];

  return (
    <>
      <HeaderNormal businessName={businessConfig.name} />

      <VariantSelector
        heroVariant={heroVariant}
        onHeroChange={setHeroVariant}
      />

      <main>
        <div id="top" />
        <HeroComponent cfg={businessConfig} />
        <Features cfg={businessConfig} />
        <Menu cfg={businessConfig} />
        <About cfg={businessConfig} />
        <Gallery cfg={businessConfig} />
        <Testimonials cfg={businessConfig} />
        <Location cfg={businessConfig} />
        <Reservation cfg={businessConfig} />
      </main>

      <FooterSection cfg={businessConfig} />
      <WhatsAppButton />
    </>
  );
}
