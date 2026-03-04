import React from 'react';

export function Logo({ className = '' }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 40 40" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={`w-8 h-8 ${className}`}
    >
      <path 
        d="M12 8V32M12 20C12 20 18 12 26 12C31 12 34 16 34 22V32" 
        stroke="currentColor" 
        strokeWidth="4" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <circle cx="26" cy="22" r="3" fill="currentColor" />
    </svg>
  );
}
