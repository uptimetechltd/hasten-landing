import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Philosophy() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Split text animation
      const elements = gsap.utils.toArray('.reveal-text');
      
      gsap.fromTo(
        elements,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.04,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 80%',
          },
        }
      );
      
      // Parallax background
      gsap.to('.parallax-bg', {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-40 bg-void overflow-hidden flex items-center justify-center min-h-[80vh]">
      {/* Parallax Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2400&auto=format&fit=crop" 
          alt="Fiber optic trails" 
          className="parallax-bg w-full h-[120%] object-cover opacity-10 -top-[10%]"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="scanlines z-0"></div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-12 text-center" ref={textRef}>
        <div className="flex flex-col items-center gap-8">
          <div className="flex flex-col items-center gap-2">
            <span className="reveal-text font-sans text-mist text-lg md:text-xl">
              Most payment platforms focus on:
            </span>
            <span className="reveal-text font-sans font-extrabold text-chalk text-4xl md:text-6xl tracking-tight">
              "Getting out of the way."
            </span>
          </div>
          
          <div className="w-px h-16 bg-gradient-to-b from-ocean/50 to-transparent reveal-text"></div>
          
          <div className="flex flex-col items-center gap-4">
            <span className="reveal-text font-sans text-mist text-lg md:text-xl">
              We focus on:
            </span>
            <span className="reveal-text font-drama italic text-ocean text-6xl md:text-[8rem] leading-[0.9]">
              "Getting you there faster."
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
