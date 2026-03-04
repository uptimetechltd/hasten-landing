import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Pricing() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="pricing" className="py-32 bg-void dark-section relative z-40 overflow-hidden">
      <div className="scanlines z-0"></div>
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="font-sans font-bold text-chalk text-4xl md:text-5xl tracking-tight mb-6">
            Transparent pricing for scale.
          </h2>
          <p className="font-sans text-mist text-lg">
            No hidden fees. No complex tiers. Just simple, predictable pricing that scales with your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
          
          {/* Starter */}
          <div 
            ref={el => el && (cardsRef.current[0] = el)}
            className="bg-ink border border-mist/10 rounded-[2rem] p-8 shadow-sm flex flex-col h-full"
          >
            <div className="mb-8">
              <div className="font-sans font-bold text-chalk text-xl mb-2">Starter</div>
              <div className="font-sans text-mist text-sm mb-6">For early-stage startups</div>
              <div className="font-mono text-chalk text-3xl font-medium tracking-tight">
                <StatCounter endValue={1.5} suffix="%" decimals={1} />
                <span className="text-lg text-mist ml-1">+ ₦<StatCounter endValue={50} />/txn</span>
              </div>
            </div>
            
            <div className="flex-1">
              <ul className="flex flex-col gap-4 mb-8">
                {['All payment channels', 'Standard support', 'Basic analytics', 'Next-day settlement'].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="text-signal shrink-0 mt-0.5" size={18} />
                    <span className="font-sans text-mist text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <button className="w-full btn-magnetic bg-void hover:bg-mist/10 text-chalk font-sans font-bold text-sm px-6 py-3.5 rounded-full transition-colors border border-mist/20">
              Get Started
            </button>
          </div>

          {/* Growth (Middle) */}
          <div 
            ref={el => el && (cardsRef.current[1] = el)}
            className="bg-void border border-mist/20 rounded-[2.5rem] p-10 shadow-xl flex flex-col h-full relative md:scale-105 z-10 ring-1 ring-ocean/30"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-ocean text-chalk font-sans font-bold text-[10px] tracking-widest uppercase px-4 py-1.5 rounded-full">
              Most Popular
            </div>
            
            <div className="mb-8">
              <div className="font-sans font-bold text-chalk text-2xl mb-2">Growth</div>
              <div className="font-sans text-mist text-sm mb-6">For scaling businesses</div>
              <div className="font-mono text-chalk text-4xl font-medium tracking-tight">
                <StatCounter endValue={1.2} suffix="%" decimals={1} />
                <span className="text-xl text-mist ml-1">+ ₦<StatCounter endValue={30} />/txn</span>
              </div>
            </div>
            
            <div className="flex-1">
              <ul className="flex flex-col gap-4 mb-8">
                {['Everything in Starter', 'Priority 24/7 support', 'Advanced transaction routing', 'Real-time webhooks', 'Instant settlement'].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="text-signal shrink-0 mt-0.5" size={18} />
                    <span className="font-sans text-chalk/90 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <button className="w-full btn-magnetic bg-chalk hover:bg-mist text-void font-sans font-bold text-sm px-6 py-4 rounded-full transition-colors shadow-lg">
              Start Building
            </button>
          </div>

          {/* Enterprise */}
          <div 
            ref={el => el && (cardsRef.current[2] = el)}
            className="bg-ink border border-mist/10 rounded-[2rem] p-8 shadow-sm flex flex-col h-full"
          >
            <div className="mb-8">
              <div className="font-sans font-bold text-chalk text-xl mb-2">Enterprise</div>
              <div className="font-sans text-mist text-sm mb-6">For scale</div>
              <div className="font-mono text-chalk text-3xl font-medium tracking-tight">Custom</div>
            </div>
            
            <div className="flex-1">
              <ul className="flex flex-col gap-4 mb-8">
                {['Everything in Growth', 'Dedicated account manager', 'Custom SLA', 'Volume discounts', 'White-label checkout'].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="text-signal shrink-0 mt-0.5" size={18} />
                    <span className="font-sans text-mist text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <button className="w-full btn-magnetic bg-transparent hover:bg-mist/10 text-ocean font-sans font-bold text-sm px-6 py-3.5 rounded-full transition-colors border border-ocean/30 flex items-center justify-center gap-2">
              Talk to us <span>&rarr;</span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}

function StatCounter({ endValue, prefix = '', suffix = '', decimals = 0 }: { endValue: number, prefix?: string, suffix?: string, decimals?: number }) {
  const countRef = useRef<HTMLSpanElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(countRef.current, 
        { innerHTML: 0 }, 
        { 
          innerHTML: endValue, 
          duration: 2, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: countRef.current,
            start: "top 95%"
          },
          onUpdate: function() {
            if (countRef.current) {
              countRef.current.innerHTML = Number(this.targets()[0].innerHTML).toFixed(decimals);
            }
          }
        }
      );
    }, countRef);
    return () => ctx.revert();
  }, [endValue, decimals]);

  return (
    <span>
      {prefix}<span ref={countRef}>0</span>{suffix}
    </span>
  );
}
