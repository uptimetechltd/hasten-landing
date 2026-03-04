import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function SplashScreen({ onComplete }: { onComplete: () => void }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const logoRef = useRef<HTMLImageElement>(null);
    const textRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        // Lock scroll while splash screen is active
        document.body.style.overflow = 'hidden';

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                onComplete: () => {
                    document.body.style.overflow = '';
                    onComplete();
                }
            });

            // Initial state
            tl.set(containerRef.current, { autoAlpha: 1 });
            tl.set(logoRef.current, { scale: 0.8, opacity: 0 });
            tl.set(textRef.current, { y: 20, opacity: 0 });

            // Animate in
            tl.to(logoRef.current, {
                scale: 1,
                opacity: 1,
                duration: 0.8,
                ease: 'back.out(1.5)',
            })
                .to(textRef.current, {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    ease: 'power3.out',
                }, '-=0.4')

                // Hold for a moment to let the user see it
                .to({}, { duration: 0.8 })

                // Animate out
                .to([logoRef.current, textRef.current], {
                    y: -30,
                    opacity: 0,
                    stagger: 0.1,
                    duration: 0.6,
                    ease: 'power3.in',
                })
                .to(containerRef.current, {
                    opacity: 0,
                    duration: 0.5,
                    ease: 'power2.inOut',
                });

        }, containerRef);

        return () => {
            document.body.style.overflow = '';
            ctx.revert();
        };
    }, [onComplete]);

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-void"
        >
            <div className="absolute inset-0 bg-gradient-to-t from-void via-void/70 to-transparent z-0"></div>
            <div className="scanlines z-0"></div>
            <div className="noise-overlay z-0"></div>

            <div className="relative z-10 flex flex-col items-center gap-6">
                <img
                    ref={logoRef}
                    src="/logo-t.png"
                    alt="Hasten Logo"
                    className="w-24 h-auto md:w-32 drop-shadow-[0_0_15px_rgba(0,196,222,0.3)]"
                />
                <span
                    ref={textRef}
                    className="font-sans font-bold text-3xl md:text-4xl tracking-tight text-chalk"
                >
                    Hasten
                </span>

                {/* Loading progress bar line */}
                <div className="w-48 h-[2px] mt-8 bg-mist/10 rounded-full overflow-hidden relative">
                    <div className="absolute top-0 left-0 h-full w-full bg-ocean animate-[shimmer_1.5s_infinite] origin-left rounded-full" style={{
                        background: 'linear-gradient(90deg, transparent 0%, var(--color-ocean) 50%, transparent 100%)',
                        backgroundSize: '200% 100%',
                        animation: 'shimmer 1.5s infinite linear'
                    }}></div>
                </div>
            </div>
        </div>
    );
}
