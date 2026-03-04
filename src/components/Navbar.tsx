import React, { useEffect, useState } from 'react';
import { Logo } from './Logo';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav 
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl rounded-full transition-all duration-300 ${
          scrolled 
            ? 'bg-void/70 backdrop-blur-xl border border-ocean/20 shadow-[0_0_0_1px_rgba(0,196,222,0.25)] py-3 px-6' 
            : 'bg-transparent border-transparent py-4 px-6'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-chalk">
            <Logo className="text-ocean" />
            <span className="font-sans font-bold text-xl tracking-tight">Hasten</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['Docs', 'Pricing', 'Blog', 'Company'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="group relative font-sans text-sm font-medium text-chalk/80 hover:text-chalk transition-colors duration-200"
              >
                <span className="inline-block transition-transform duration-200 group-hover:-translate-y-[1px]">
                  {item}
                </span>
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-ocean transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <button className="btn-magnetic bg-chalk hover:bg-mist text-void font-sans font-bold text-sm px-5 py-2.5 rounded-full transition-colors duration-200">
              Start Building
            </button>
          </div>

          <button 
            className="md:hidden text-chalk"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <div 
        className={`fixed inset-0 z-[60] bg-void transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-2 text-chalk">
              <Logo className="text-ocean" />
              <span className="font-sans font-bold text-xl tracking-tight">Hasten</span>
            </div>
            <button 
              className="text-chalk"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>
          
          <div className="flex flex-col gap-6 text-2xl font-sans font-bold text-chalk">
            {['Docs', 'Pricing', 'Blog', 'Company'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-ocean transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
          
          <div className="mt-auto pb-8">
            <button className="w-full btn-magnetic bg-chalk hover:bg-mist text-void font-sans font-bold text-lg px-6 py-4 rounded-full transition-colors duration-200">
              Start Building
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
