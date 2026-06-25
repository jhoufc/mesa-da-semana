import type { ReactNode } from 'react';

interface CardProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export function Card({ title, children, className = '' }: CardProps) {
  return (
    <div className={`bg-white rounded-2xl border border-earth-100 p-4 ${className}`}>
      {title && <h3 className="font-semibold text-sm text-gray-800 mb-3">{title}</h3>}
      {children}
    </div>
  );
}
