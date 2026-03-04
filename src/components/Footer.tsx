import React from 'react';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-void dark-section pt-24 pb-8 px-6 md:px-12 rounded-t-[3rem] relative overflow-hidden mt-[-2rem] z-20">
      <div className="scanlines z-0"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
          
          <div className="col-span-1 md:col-span-1 flex flex-col gap-6">
            <div className="flex items-center gap-2 text-chalk">
              <Logo className="text-ocean" />
              <span className="font-sans font-bold text-2xl tracking-tight">Hasten</span>
            </div>
            <p className="font-sans text-mist text-sm max-w-[200px]">
              Payment Precision at pace…
            </p>
          </div>
          
          <div className="col-span-1 md:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="flex flex-col gap-4">
              <h4 className="font-sans font-bold text-chalk text-sm tracking-wider uppercase">Product</h4>
              <a href="#" className="font-sans text-mist hover:text-ocean text-sm transition-colors">Payments</a>
              <a href="#" className="font-sans text-mist hover:text-ocean text-sm transition-colors">Checkout</a>
              <a href="#" className="font-sans text-mist hover:text-ocean text-sm transition-colors">Routing</a>
              <a href="#" className="font-sans text-mist hover:text-ocean text-sm transition-colors">Ledger</a>
            </div>
            
            <div className="flex flex-col gap-4">
              <h4 className="font-sans font-bold text-chalk text-sm tracking-wider uppercase">Developers</h4>
              <a href="#" className="font-sans text-mist hover:text-ocean text-sm transition-colors">Documentation</a>
              <a href="#" className="font-sans text-mist hover:text-ocean text-sm transition-colors">API Reference</a>
              <a href="#" className="font-sans text-mist hover:text-ocean text-sm transition-colors">Status</a>
              <a href="#" className="font-sans text-mist hover:text-ocean text-sm transition-colors">GitHub</a>
            </div>
            
            <div className="flex flex-col gap-4">
              <h4 className="font-sans font-bold text-chalk text-sm tracking-wider uppercase">Company</h4>
              <a href="#" className="font-sans text-mist hover:text-ocean text-sm transition-colors">About</a>
              <a href="#" className="font-sans text-mist hover:text-ocean text-sm transition-colors">Blog</a>
              <a href="#" className="font-sans text-mist hover:text-ocean text-sm transition-colors">Careers</a>
              <a href="#" className="font-sans text-mist hover:text-ocean text-sm transition-colors">Contact</a>
            </div>
          </div>
          
          <div className="col-span-1 flex flex-col gap-4">
            <h4 className="font-sans font-bold text-chalk text-sm tracking-wider uppercase">Legal</h4>
            <a href="#" className="font-sans text-mist hover:text-ocean text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="font-sans text-mist hover:text-ocean text-sm transition-colors">Terms of Service</a>
            <a href="#" className="font-sans text-mist hover:text-ocean text-sm transition-colors">Compliance</a>
          </div>
          
        </div>
        
        <div className="border-t border-ocean/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 relative">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-ocean/40 to-transparent"></div>
          
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-signal animate-pulse shadow-[0_0_8px_rgba(0,229,160,0.6)]"></div>
            <span className="font-mono text-mist text-xs tracking-widest uppercase">System Operational</span>
          </div>
          
          <div className="font-sans text-mist/60 text-xs">
            &copy; {new Date().getFullYear()} Hasten Inc. All rights reserved.
          </div>
          
          <div className="font-sans text-mist/60 text-xs">
            Built on Hasten
          </div>
        </div>
      </div>
    </footer>
  );
}
