import { type ButtonHTMLAttributes, type ReactNode, useRef, useState } from 'react';
import { useMotionConfig } from '../hooks/useMotionConfig';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'light';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  magnetic?: boolean;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#8C5A7A] text-[#FBF8F5] hover:bg-[#754764] border border-transparent shadow-sm',
  secondary:
    'bg-[#F6E7E4] text-[#2A1A2D] hover:bg-[#edd7d2] border border-[#C9A66B]/40',
  ghost:
    'bg-transparent text-[#2A1A2D] hover:bg-[#F6E7E4]/70 border border-[#2A1A2D]/15',
  light:
    'bg-[#FBF8F5] text-[#2A1A2D] hover:bg-[#F6E7E4] border border-transparent shadow-sm',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-sm',
  md: 'min-h-[44px] px-6 py-2.5 text-[15px]',
  lg: 'min-h-[50px] px-7 py-3 text-base',
};

export function Button({
  variant = 'primary',
  size = 'md',
  magnetic = false,
  className = '',
  children,
  onMouseMove,
  onMouseLeave,
  ...rest
}: ButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const { allowHeavyMotion } = useMotionConfig();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (magnetic && allowHeavyMotion && ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const relX = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
      const relY = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
      setOffset({
        x: Math.max(-6, Math.min(6, relX)),
        y: Math.max(-5, Math.min(5, relY)),
      });
    }
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (magnetic) {
      setOffset({ x: 0, y: 0 });
    }
    onMouseLeave?.(e);
  };

  return (
    <button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        magnetic && allowHeavyMotion
          ? { transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }
          : undefined
      }
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
