import type { ReactNode } from 'react';

interface CardProps {
  tone?: 'pearl' | 'petal' | 'glass' | 'darkGlass';
  className?: string;
  children: ReactNode;
}

const CARD_TONES = {
  pearl: 'bg-[#FBF8F5] border border-[#C9A66B]/25 text-[#2A1A2D]',
  petal: 'bg-[#F6E7E4]/75 border border-[#C9A66B]/25 text-[#2A1A2D]',
  glass:
    'bg-[#FBF8F5]/80 backdrop-blur-md border border-[#C9A66B]/30 text-[#2A1A2D] shadow-sm',
  darkGlass:
    'bg-[#FBF8F5]/[0.06] backdrop-blur-md border border-[#C9A66B]/25 text-[#FBF8F5]',
};

export function Card({ tone = 'pearl', className = '', children }: CardProps) {
  return (
    <div
      className={`rounded-[28px] md:rounded-[32px] p-6 sm:p-8 ${CARD_TONES[tone]} ${className}`}
    >
      {children}
    </div>
  );
}
