import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Copy, CheckCircle2, MousePointer2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Features() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 bg-void dark-section relative overflow-hidden">
      <div className="scanlines"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Diagnostic Shuffler */}
          <div 
            ref={el => el && (cardsRef.current[0] = el)}
            className="bg-ink border border-mist/10 rounded-[2.5rem] p-8 flex flex-col h-[500px] relative overflow-hidden group"
          >
            <div className="flex-1 relative">
              <DiagnosticShuffler />
            </div>
            <div className="mt-auto pt-8">
              <h3 className="font-sans font-bold text-chalk text-2xl tracking-tight mb-3">Every channel. One API.</h3>
              <p className="font-sans text-mist text-sm leading-relaxed">
                Accept cards, transfers, USSD, and mobile money without stitching together multiple providers.
              </p>
            </div>
          </div>

          {/* Card 2: Telemetry Typewriter */}
          <div 
            ref={el => el && (cardsRef.current[1] = el)}
            className="bg-ink border border-mist/10 rounded-[2.5rem] p-8 flex flex-col h-[500px] relative overflow-hidden group"
          >
            <div className="absolute top-6 right-6 flex items-center gap-2 bg-void/50 border border-ocean/20 rounded-full px-3 py-1.5">
              <div className="w-2 h-2 rounded-full bg-signal animate-pulse"></div>
              <span className="font-mono text-signal text-[10px] tracking-wider font-bold">LIVE FEED</span>
            </div>
            
            <div className="flex-1 relative mt-12">
              <TelemetryTypewriter />
            </div>
            
            <div className="mt-auto pt-8">
              <h3 className="font-sans font-bold text-chalk text-2xl tracking-tight mb-3">Sub-200ms. Every event.</h3>
              <p className="font-sans text-mist text-sm leading-relaxed">
                Real-time webhooks, instant ledger updates, and settlement confirmation before your user blinks.
              </p>
            </div>
          </div>

          {/* Card 3: Cursor Protocol Scheduler */}
          <div 
            ref={el => el && (cardsRef.current[2] = el)}
            className="bg-ink border border-mist/10 rounded-[2.5rem] p-8 flex flex-col h-[500px] relative overflow-hidden group"
          >
            <div className="flex-1 relative">
              <CursorProtocol />
            </div>
            
            <div className="mt-auto pt-8">
              <h3 className="font-sans font-bold text-chalk text-2xl tracking-tight mb-3">Live in 10 minutes.</h3>
              <p className="font-sans text-mist text-sm leading-relaxed">
                From zero to accepting real payments — generate keys, run a test, flip the switch.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

// --- Subcomponents ---

function DiagnosticShuffler() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const cards = [
    { type: 'Card', amount: 45000, prefix: '₦', suffix: '.00', status: 'SETTLED', color: 'text-signal' },
    { type: 'Transfer', amount: 230, prefix: '$', suffix: '.00', status: 'PROCESSING', color: 'text-ocean' },
    { type: 'USSD *737#', amount: 12500, prefix: '₦', suffix: '', status: 'CONFIRMED', color: 'text-pulse' },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1 });
      
      cards.forEach((_, i) => {
        tl.to(`.shuffler-card`, {
          y: (index) => {
            const offset = (index - i + cards.length) % cards.length;
            return offset * 60;
          },
          scale: (index) => {
            const offset = (index - i + cards.length) % cards.length;
            return 1 - (offset * 0.05);
          },
          opacity: (index) => {
            const offset = (index - i + cards.length) % cards.length;
            return 1 - (offset * 0.3);
          },
          zIndex: (index) => {
            const offset = (index - i + cards.length) % cards.length;
            return cards.length - offset;
          },
          duration: 0.8,
          ease: 'back.inOut(1.2)',
        }, `+=${1.7}`);
      });
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full pt-12">
      {cards.map((card, i) => (
        <div 
          key={i}
          className="shuffler-card absolute top-0 left-0 w-full bg-void border border-mist/10 rounded-2xl p-5 shadow-2xl"
          style={{
            transform: `translateY(${i * 60}px) scale(${1 - i * 0.05})`,
            opacity: 1 - i * 0.3,
            zIndex: cards.length - i
          }}
        >
          <div className="flex justify-between items-center mb-4">
            <span className="font-sans font-medium text-chalk text-sm">{card.type}</span>
            <div className="flex items-center gap-2">
              <div className={`w-1.5 h-1.5 rounded-full ${card.status === 'SETTLED' ? 'bg-signal' : 'bg-ocean'}`}></div>
              <span className={`font-mono text-[10px] tracking-wider ${card.color}`}>{card.status}</span>
            </div>
          </div>
          <div className="font-mono text-chalk text-xl">
            <StatCounter endValue={card.amount} prefix={card.prefix} suffix={card.suffix} useGrouping={true} />
          </div>
        </div>
      ))}
    </div>
  );
}

function StatCounter({ endValue, prefix = '', suffix = '', decimals = 0, useGrouping = false }: { endValue: number, prefix?: string, suffix?: string, decimals?: number, useGrouping?: boolean }) {
  const countRef = useRef<HTMLSpanElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: endValue,
        duration: 2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: countRef.current,
          start: "top 95%"
        },
        onUpdate: () => {
          if (countRef.current) {
            let formatted = Number(obj.val).toFixed(decimals);
            if (useGrouping) {
              const parts = formatted.split('.');
              parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
              formatted = parts.join('.');
            }
            countRef.current.innerHTML = formatted;
          }
        }
      });
    }, countRef);
    return () => ctx.revert();
  }, [endValue, decimals, useGrouping]);

  return (
    <span>
      {prefix}<span ref={countRef}>0</span>{suffix}
    </span>
  );
}

function TelemetryTypewriter() {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);
  const fullText = `→ charge.success { ref: HST_a4f2c... }\n→ transfer.queued { amount: 150000 }\n→ settlement.credit { batch: #0041 }`;
  
  useEffect(() => {
    let i = 0;
    let timer: NodeJS.Timeout;
    
    const typeWriter = () => {
      if (i < fullText.length) {
        setText(fullText.substring(0, i + 1));
        i++;
        timer = setTimeout(typeWriter, Math.random() * 30 + 20);
      } else {
        timer = setTimeout(() => {
          i = 0;
          setText('');
          typeWriter();
        }, 3000);
      }
    };
    
    timer = setTimeout(typeWriter, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group h-full w-full">
      <div className="font-mono text-sm text-mist leading-relaxed whitespace-pre-wrap">
        {text}
        <span className="inline-block w-2 h-4 bg-pulse ml-1 animate-pulse align-middle"></span>
      </div>
      <button 
        onClick={handleCopy}
        className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity bg-void/80 border border-ocean/30 rounded-md px-3 py-1.5 flex items-center gap-1.5 text-xs text-mist hover:text-chalk"
        aria-label="Copy code"
      >
        {copied ? (
          <><CheckCircle2 size={14} className="text-signal" /> <span className="text-signal font-medium">Copied</span></>
        ) : (
          <><Copy size={14} /> <span>Copy</span></>
        )}
      </button>
    </div>
  );
}

function CursorProtocol() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
      
      // Reset
      tl.set('.cursor', { x: 0, y: 150, opacity: 0 });
      tl.set('.step-1', { borderColor: 'rgba(184, 212, 220, 0.1)', color: 'var(--color-mist)' });
      tl.set('.step-2-status', { opacity: 0 });
      tl.set('.step-3-icon', { opacity: 0, scale: 0 });
      tl.set('.deploy-btn', { backgroundColor: 'transparent' });
      
      // Enter
      tl.to('.cursor', { opacity: 1, duration: 0.3 });
      
      // Step 1
      tl.to('.cursor', { x: 20, y: 20, duration: 0.6, ease: 'power2.inOut' });
      tl.to('.cursor', { scale: 0.9, duration: 0.1, yoyo: true, repeat: 1 });
      tl.to('.step-1', { borderColor: 'var(--color-ocean)', color: 'var(--color-chalk)', duration: 0.2 });
      
      // Step 2
      tl.to('.cursor', { x: 20, y: 80, duration: 0.5, ease: 'power2.inOut', delay: 0.2 });
      tl.to('.cursor', { scale: 0.9, duration: 0.1, yoyo: true, repeat: 1 });
      tl.to('.step-2-status', { opacity: 1, duration: 0.2 });
      
      // Step 3
      tl.to('.cursor', { x: 20, y: 140, duration: 0.5, ease: 'power2.inOut', delay: 0.2 });
      tl.to('.cursor', { scale: 0.9, duration: 0.1, yoyo: true, repeat: 1 });
      tl.to('.step-3-icon', { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2)' });
      
      // Deploy
      tl.to('.cursor', { x: 150, y: 200, duration: 0.6, ease: 'power2.inOut', delay: 0.3 });
      tl.to('.cursor', { scale: 0.9, duration: 0.1, yoyo: true, repeat: 1 });
      tl.to('.deploy-btn', { backgroundColor: 'var(--color-chalk)', color: 'var(--color-void)', duration: 0.2 });
      
      // Exit
      tl.to('.cursor', { opacity: 0, duration: 0.3, delay: 0.5 });
      
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full pt-4">
      <div className="flex flex-col gap-4">
        <div className="step-1 border border-mist/10 rounded-xl p-4 transition-colors flex items-center justify-between">
          <span className="font-mono text-sm">1. Generate API Keys</span>
        </div>
        
        <div className="border border-mist/10 rounded-xl p-4 flex items-center justify-between text-mist">
          <span className="font-mono text-sm">2. Run Test Charge</span>
          <span className="step-2-status font-mono text-xs text-signal bg-signal/10 px-2 py-1 rounded">200 OK</span>
        </div>
        
        <div className="border border-mist/10 rounded-xl p-4 flex items-center justify-between text-mist">
          <span className="font-mono text-sm">3. Go Live</span>
          <CheckCircle2 className="step-3-icon text-signal" size={18} />
        </div>
        
        <div className="mt-4 flex justify-end">
          <div className="deploy-btn border border-chalk text-chalk font-sans font-bold text-xs px-6 py-2 rounded-full transition-colors">
            Deploy
          </div>
        </div>
      </div>
      
      <div className="cursor absolute top-0 left-0 z-20 text-chalk drop-shadow-lg" style={{ pointerEvents: 'none' }}>
        <MousePointer2 size={24} fill="currentColor" />
      </div>
    </div>
  );
}
