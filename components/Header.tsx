
import React from 'react';

const BrainIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.871 4.167c1.383-1.42 3.332-2.327 5.49-2.327 4.343 0 7.85 3.352 7.85 7.472 0 1.93-1.079 3.68-2.825 5.232-1.745 1.552-2.798 2.49-2.798 3.737 0 .532.447.962.999.962.553 0 1-.43 1-.962 0-1.247 1.053-2.185 2.798-3.737C20.02 13.68 21.1 11.93 21.1 10.002c0-4.93-4.018-8.91-8.989-8.91-2.583 0-4.895 1.06-6.533 2.784m-1.127 8.877c-1.383 1.42-3.332 2.327-5.49 2.327-4.343 0-7.85-3.352-7.85-7.472 0-1.93 1.079-3.68 2.825-5.232C-1.245 6.996-2.298 6.06-.298 4.813c0-.532-.447-.962-.999-.962-.553 0-1 .43-1 .962 0 1.247-1.053 2.185-2.798 3.737C-7.21 11.32-8.29 13.07-8.29 15c0 4.93 4.018 8.91 8.989 8.91 2.583 0 4.895-1.06 6.533-2.784" />
  </svg>
);


export const Header: React.FC = () => {
  return (
    <header className="py-4 px-8 border-b border-slate-700/50">
      <div className="container mx-auto flex items-center gap-4">
        <BrainIcon />
        <div>
            <h1 className="text-2xl md:text-3xl font-bold text-cyan-400">System Design Guru</h1>
            <p className="text-sm text-slate-400">Your AI-powered guide to mastering system design</p>
        </div>
      </div>
    </header>
  );
};
