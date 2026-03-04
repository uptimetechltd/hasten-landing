import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Protocol() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card');
      
      cards.forEach((card: any, i) => {
        if (i < cards.length - 1) {
          ScrollTrigger.create({
            trigger: card,
            start: 'top top',
            endTrigger: '.protocol-container',
            end: 'bottom bottom',
            pin: true,
            pinSpacing: false,
            scrub: true,
            animation: gsap.to(card, {
              scale: 0.92,
              filter: 'blur(18px)',
              opacity: 0.4,
              ease: 'none',
            }),
          });
        } else {
          ScrollTrigger.create({
            trigger: card,
            start: 'top top',
            endTrigger: '.protocol-container',
            end: 'bottom bottom',
            pin: true,
            pinSpacing: false,
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="protocol-container relative bg-void dark-section">
      <div className="scanlines z-0"></div>
      
      <div className="relative z-10">
        <ProtocolCard 
          step="01 / INITIATE"
          title="Your customer checks out."
          description="Hasten intercepts the moment of intent — card tap, USSD dial, bank transfer — and routes it through the optimal processing path in real time."
          Visual={InitiateVisual}
          zIndex={10}
        />
        
        <ProtocolCard 
          step="02 / ROUTE"
          title="Intelligent transaction routing."
          description="Every transaction is scored, risk-checked, and routed dynamically across processors to maximize approval rates and minimize latency."
          Visual={RouteVisual}
          zIndex={20}
        />
        
        <ProtocolCard 
          step="03 / SETTLE"
          title="Funds confirmed. Webhook delivered."
          description="Settlement confirmation hits your webhook before your server finishes processing the response. Your ledger updates. Your customer sees success."
          Visual={SettleVisual}
          zIndex={30}
        />
      </div>
    </section>
  );
}

function ProtocolCard({ step, title, description, Visual, zIndex }: any) {
  return (
    <div 
      className="protocol-card w-full h-screen flex items-center justify-center sticky top-0 bg-void"
      style={{ zIndex }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        <div className="order-2 lg:order-1">
          <div className="w-full aspect-square max-w-md mx-auto relative rounded-[2.5rem] bg-ink border border-ocean/15 overflow-hidden flex items-center justify-center">
            <Visual />
          </div>
        </div>
        
        <div className="order-1 lg:order-2 flex flex-col justify-center">
          <div className="font-mono text-ocean text-sm tracking-[0.2em] mb-6 font-medium">
            {step}
          </div>
          <h2 className="font-sans font-bold text-chalk text-4xl md:text-5xl lg:text-6xl tracking-tight mb-6 leading-tight">
            {title}
          </h2>
          <p className="font-sans text-mist text-lg md:text-xl leading-relaxed max-w-lg">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

// --- Visuals ---

function InitiateVisual() {
  const svgRef = useRef<SVGSVGElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.radar-sweep', {
        rotation: 360,
        transformOrigin: '50% 50%',
        duration: 4,
        repeat: -1,
        ease: 'linear'
      });
      
      gsap.to('.radar-ring', {
        strokeDashoffset: -100,
        duration: 8,
        repeat: -1,
        ease: 'linear'
      });
    }, svgRef);
    return () => ctx.revert();
  }, []);

  return (
    <svg ref={svgRef} viewBox="0 0 200 200" className="w-full h-full p-8" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="80" stroke="var(--color-ocean)" strokeWidth="1" strokeOpacity="0.2" />
      <circle cx="100" cy="100" r="50" stroke="var(--color-ocean)" strokeWidth="1" strokeOpacity="0.4" />
      <circle cx="100" cy="100" r="20" stroke="var(--color-ocean)" strokeWidth="1" strokeOpacity="0.6" />
      
      <circle className="radar-ring" cx="100" cy="100" r="65" stroke="var(--color-pulse)" strokeWidth="2" strokeDasharray="4 8" strokeOpacity="0.8" />
      
      <g className="radar-sweep">
        <path d="M100 100 L100 20 A80 80 0 0 1 180 100 Z" fill="url(#radarGradient)" />
      </g>
      
      <circle cx="100" cy="100" r="4" fill="var(--color-chalk)" />
      
      <defs>
        <linearGradient id="radarGradient" x1="100" y1="100" x2="180" y2="20" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--color-ocean)" stopOpacity="0.4" />
          <stop offset="1" stopColor="var(--color-ocean)" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function RouteVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1 });
      
      tl.fromTo('.laser-line', 
        { y: 0 },
        { y: 200, duration: 3, ease: 'linear' }
      );
      
      // Animate dots as laser passes
      const dots = gsap.utils.toArray('.route-dot');
      dots.forEach((dot: any) => {
        const dotY = dot.offsetTop;
        const delay = (dotY / 200) * 3;
        
        gsap.to(dot, {
          backgroundColor: 'var(--color-ocean)',
          scale: 1.5,
          duration: 0.2,
          yoyo: true,
          repeat: 1,
          delay: delay,
          repeatRefresh: true,
        });
      });
      
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full relative p-8 flex items-center justify-center">
      <div className="relative w-[200px] h-[200px]">
        <div className="absolute inset-0 grid grid-cols-5 grid-rows-5 gap-4">
          {Array.from({ length: 25 }).map((_, i) => (
            <div key={i} className="flex items-center justify-center">
              <div className="route-dot w-2 h-2 rounded-full bg-mist/20 transition-colors"></div>
            </div>
          ))}
        </div>
        
        <div className="laser-line absolute top-0 left-0 w-full h-[2px] bg-pulse shadow-[0_0_10px_rgba(0,196,222,0.8)] z-10"></div>
      </div>
    </div>
  );
}

function SettleVisual() {
  const svgRef = useRef<SVGSVGElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      const path = document.querySelector('.ekg-path') as SVGPathElement;
      const length = path.getTotalLength();
      
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 2,
        ease: 'linear',
        repeat: -1,
      });
    }, svgRef);
    return () => ctx.revert();
  }, []);

  return (
    <svg ref={svgRef} viewBox="0 0 200 100" className="w-full h-full px-8" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path 
        className="ekg-path"
        d="M0 50 L60 50 L70 20 L85 80 L100 10 L115 90 L130 50 L200 50" 
        stroke="var(--color-pulse)" 
        strokeWidth="3" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        style={{ filter: 'drop-shadow(0 0 8px rgba(0,196,222,0.6))' }}
      />
    </svg>
  );
}
