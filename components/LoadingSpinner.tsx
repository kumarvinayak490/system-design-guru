
import React from 'react';

interface LoadingSpinnerProps {
    message?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ message = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center text-slate-400">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 text-cyan-500 animate-spin-slow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
      <p className="text-lg font-medium">{message}</p>
      <p className="text-sm">The AI is thinking... Please wait a moment.</p>
    </div>
  );
};
