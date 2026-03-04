import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-element',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: 'power3.out', delay: 0.2 }
      );
    }, heroRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative w-full h-[100dvh] bg-void overflow-hidden flex items-end pb-32 md:pb-24">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=2400&auto=format&fit=crop" 
          alt="Aerial city grid at night" 
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/70 to-transparent"></div>
      </div>
      
      <div className="scanlines z-0"></div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-end h-full">
        <div className="max-w-3xl">
          <div className="hero-element font-mono text-ocean text-xs md:text-sm font-medium tracking-[0.2em] uppercase mb-6">
            Payment Infrastructure
          </div>
          
          <h1 className="hero-element font-sans font-bold text-chalk text-5xl md:text-[5rem] leading-[1.1] tracking-tight mb-2">
            Payments engineered for
          </h1>
          
          <div className="hero-element font-drama italic text-ocean text-6xl md:text-[9rem] leading-[0.9] mb-8">
            Scale.
          </div>
          
          <p className="hero-element font-sans text-mist text-lg md:text-xl max-w-[60ch] mb-10 leading-relaxed">
            Modern payment infrastructure designed for scale — the APIs and tools businesses need to accept payments and grow faster, globally.
          </p>
          
          <div className="hero-element flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <button className="btn-magnetic bg-chalk hover:bg-mist text-void font-sans font-bold text-base px-8 py-4 rounded-full transition-colors duration-200 w-full sm:w-auto text-center">
              Start Building
            </button>
            <a href="#docs" className="font-sans font-medium text-chalk hover:text-ocean transition-colors flex items-center gap-2">
              View Docs <span className="text-xl leading-none">&rarr;</span>
            </a>
          </div>
        </div>
      </div>

      {/* Floating Stats Bar */}
      <div className="hero-element absolute bottom-8 left-6 right-6 md:left-1/2 md:-translate-x-1/2 md:right-auto z-20">
        <div className="bg-void/40 backdrop-blur-md border border-mist/20 rounded-2xl md:rounded-full py-4 px-6 md:px-8 flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-12">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-ocean animate-pulse"></div>
            <StatCounter endValue={2.4} prefix="₦" suffix="B+ processed daily" decimals={1} />
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-ocean animate-pulse"></div>
            <StatCounter endValue={99.99} suffix="% uptime" decimals={2} />
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-ocean animate-pulse"></div>
            <StatCounter endValue={187} suffix="ms avg response" decimals={0} />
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
    <span className="font-mono text-chalk text-sm">
      {prefix}<span ref={countRef}>0</span>{suffix}
    </span>
  );
}
