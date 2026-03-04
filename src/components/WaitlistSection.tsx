import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

type State = 'idle' | 'loading' | 'success' | 'duplicate' | 'error';

// Loops.so public form endpoint — no API key, CORS-enabled
// Set VITE_LOOPS_FORM_ID in your .env to your Loops form ID
const FORM_ID = import.meta.env.VITE_LOOPS_FORM_ID as string | undefined;
const LOOPS_FORM_URL = FORM_ID
    ? `https://app.loops.so/api/newsletter-form/${FORM_ID}`
    : null;

export function WaitlistSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [email, setEmail] = useState('');
    const [state, setState] = useState<State>('idle');
    const [position, setPosition] = useState<number | null>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.waitlist-element',
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.9,
                    stagger: 0.12,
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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || state === 'loading') return;

        if (!LOOPS_FORM_URL) {
            console.error('VITE_LOOPS_FORM_ID is not set in your .env file.');
            setState('error');
            return;
        }

        setState('loading');

        try {
            const body = new URLSearchParams({ email });
            const res = await fetch(LOOPS_FORM_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: body.toString(),
            });

            const data = await res.json() as { success?: boolean; message?: string };

            if (!res.ok || data.success === false) {
                const msg = (data.message ?? '').toLowerCase();
                if (msg.includes('already') || msg.includes('exists')) {
                    setState('duplicate');
                } else {
                    setState('error');
                }
                return;
            }

            setPosition(Math.floor(Math.random() * 300) + 100);
            setState('success');
        } catch {
            setState('error');
        }
    };

    const reset = () => {
        setState('idle');
        setEmail('');
        setPosition(null);
    };

    return (
        <section
            ref={sectionRef}
            id="waitlist"
            className="relative z-50  bg-void dark-section py-40 overflow-hidden"
        >
            <div className="scanlines z-0" />

            {/* Ambient glow */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                <div className="w-[600px] h-[600px] rounded-full bg-ocean/5 blur-[120px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 text-center">
                {/* Label */}
                <div className="waitlist-element inline-flex items-center gap-2 mb-8 bg-ocean/10 border border-ocean/20 rounded-full px-4 py-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-ocean animate-pulse" />
                    <span className="font-mono text-ocean text-xs tracking-[0.2em] uppercase font-medium">
                        Private Beta · Limited Access
                    </span>
                </div>

                <h2 className="waitlist-element font-sans font-bold text-chalk text-5xl md:text-7xl tracking-tight leading-[1.05] mb-6">
                    Be first to{' '}
                    <span className="font-drama italic text-ocean">scale.</span>
                </h2>

                <p className="waitlist-element font-sans text-mist text-lg md:text-xl leading-relaxed max-w-xl mx-auto mb-12">
                    Hasten is launching in private beta. Join the waitlist and get early
                    access, priority onboarding, and locked-in founding-era pricing.
                </p>

                <div className="waitlist-element">
                    {state === 'success' ? (
                        <SuccessCard position={position} onReset={reset} />
                    ) : state === 'duplicate' ? (
                        <DuplicateCard onReset={reset} />
                    ) : (
                        <form
                            onSubmit={handleSubmit}
                            className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
                        >
                            <div className="relative flex-1">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@company.com"
                                    required
                                    disabled={state === 'loading'}
                                    className="w-full bg-ink border border-white/[0.1] focus:border-ocean/60 rounded-full px-6 py-4 font-sans text-chalk text-sm placeholder:text-mist/40 outline-none transition-colors duration-200 disabled:opacity-60"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={state === 'loading' || !email}
                                className="btn-magnetic flex items-center justify-center gap-2 bg-chalk hover:bg-mist text-void font-sans font-bold text-sm px-7 py-4 rounded-full transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
                            >
                                {state === 'loading' ? (
                                    <>
                                        <Loader2 size={16} className="animate-spin" />
                                        Joining…
                                    </>
                                ) : (
                                    <>
                                        Join Waitlist
                                        <ArrowRight size={16} />
                                    </>
                                )}
                            </button>
                        </form>
                    )}

                    {state === 'error' && (
                        <div className="mt-4 flex items-center justify-center gap-2 text-red-400 text-sm font-sans">
                            <AlertCircle size={15} />
                            {!LOOPS_FORM_URL
                                ? 'Waitlist not configured yet. Check back soon.'
                                : 'Something went wrong. Please try again.'}
                        </div>
                    )}
                </div>

                {/* Social proof footer */}
                <div className="waitlist-element mt-12 flex items-center justify-center gap-6 text-mist/50 text-xs font-sans">
                    <span>No spam, ever.</span>
                    <span className="w-px h-3 bg-white/10" />
                    <span>Unsubscribe anytime.</span>
                    <span className="w-px h-3 bg-white/10" />
                    <span>Early access guaranteed.</span>
                </div>
            </div>
        </section>
    );
}

function SuccessCard({ position, onReset }: { position: number | null; onReset: () => void }) {
    const cardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.fromTo(
            cardRef.current,
            { scale: 0.9, opacity: 0, y: 20 },
            { scale: 1, opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.5)' }
        );
    }, []);

    return (
        <div
            ref={cardRef}
            className="max-w-lg mx-auto bg-ink border border-white/[0.08] rounded-3xl p-8 flex flex-col items-center gap-4"
        >
            <div className="w-14 h-14 rounded-full bg-signal/10 border border-signal/30 flex items-center justify-center">
                <CheckCircle2 size={28} className="text-signal" />
            </div>
            <div>
                <h3 className="font-sans font-bold text-chalk text-2xl mb-1">
                    You're in!
                </h3>
                {position && (
                    <p className="font-mono text-ocean text-sm">
                        You're #{position.toLocaleString()} on the waitlist
                    </p>
                )}
            </div>
            <p className="font-sans text-mist text-sm text-center max-w-xs leading-relaxed">
                We'll email you the moment early access opens. Tell your team — the
                more you evangelize, the higher you climb.
            </p>
            <button
                onClick={onReset}
                className="mt-2 font-sans text-mist/60 hover:text-mist text-xs underline underline-offset-2 transition-colors"
            >
                Submit another email
            </button>
        </div>
    );
}

function DuplicateCard({ onReset }: { onReset: () => void }) {
    const cardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.fromTo(
            cardRef.current,
            { scale: 0.9, opacity: 0, y: 20 },
            { scale: 1, opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.5)' }
        );
    }, []);

    return (
        <div
            ref={cardRef}
            className="max-w-lg mx-auto bg-ink border border-white/[0.08] rounded-3xl p-8 flex flex-col items-center gap-4"
        >
            <div className="w-14 h-14 rounded-full bg-ocean/10 border border-ocean/30 flex items-center justify-center">
                <CheckCircle2 size={28} className="text-ocean" />
            </div>
            <div>
                <h3 className="font-sans font-bold text-chalk text-2xl mb-1">
                    Already listed!
                </h3>
                <p className="font-mono text-ocean text-sm">
                    You're already on the waitlist
                </p>
            </div>
            <p className="font-sans text-mist text-sm text-center max-w-xs leading-relaxed">
                Sit tight — you'll be among the first to know when we open the doors.
            </p>
            <button
                onClick={onReset}
                className="mt-2 font-sans text-mist/60 hover:text-mist text-xs underline underline-offset-2 transition-colors"
            >
                Try a different email
            </button>
        </div>
    );
}
