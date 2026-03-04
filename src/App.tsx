import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Philosophy } from './components/Philosophy';
import { Protocol } from './components/Protocol';
import { Pricing } from './components/Pricing';
import { Footer } from './components/Footer';
import { SplashScreen } from './components/SplashScreen';
import { WaitlistSection } from './components/WaitlistSection';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <>
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}

      <div className={`relative bg-chalk min-h-screen selection:bg-pulse selection:text-void ${showSplash ? 'opacity-0' : 'opacity-100 transition-opacity duration-1000'}`}>
        <div className="noise-overlay"></div>
        <Navbar />
        <main>
          <Hero />
          <Features />
          <Philosophy />
          <Protocol />
          <Pricing />
          <WaitlistSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
