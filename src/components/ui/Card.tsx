import { ReactNode } from 'react';

export default function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-cloud-400 bg-white p-6 shadow-card transition-shadow duration-200 hover:shadow-soft ${className}`}>
      {children}
    </div>
  );
}
