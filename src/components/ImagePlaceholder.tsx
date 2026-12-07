import { useState } from 'react';
import { Camera } from 'lucide-react';

interface ImagePlaceholderProps {
  src?: string;
  label: string;
  alt?: string;
  aspectRatio?: '4/5' | '3/4' | '4/3' | '16/9' | '1/1';
  tone?: 'light' | 'dark';
  className?: string;
}

const ASPECT_CLASS: Record<NonNullable<ImagePlaceholderProps['aspectRatio']>, string> = {
  '4/5': 'aspect-[4/5]',
  '3/4': 'aspect-[3/4]',
  '4/3': 'aspect-[4/3]',
  '16/9': 'aspect-[16/9]',
  '1/1': 'aspect-square',
};

export function ImagePlaceholder({
  src,
  label,
  alt,
  aspectRatio = '4/5',
  tone = 'light',
  className = '',
}: ImagePlaceholderProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showRealImage = Boolean(src && !imgFailed);

  const isDark = tone === 'dark';

  return (
    <div
      className={`relative overflow-hidden rounded-[28px] md:rounded-[36px] ${ASPECT_CLASS[aspectRatio]} ${
        isDark
          ? 'bg-gradient-to-br from-[#3a253e] via-[#2A1A2D] to-[#4a2f46] border border-[#C9A66B]/25'
          : 'bg-gradient-to-br from-[#FBF8F5] via-[#F6E7E4] to-[#efe0dc] border border-[#C9A66B]/30'
      } ${className}`}
    >
      {showRealImage ? (
        <img
          src={src}
          alt={alt ?? label}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="relative flex h-full w-full flex-col items-center justify-between p-6 sm:p-8">
          {/* Soft natural-light colour grade & botanical arch */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 ${
              isDark
                ? 'bg-[radial-gradient(circle_at_30%_25%,rgba(201,166,107,0.18),transparent_60%),radial-gradient(circle_at_75%_80%,rgba(140,90,122,0.28),transparent_65%)]'
                : 'bg-[radial-gradient(circle_at_28%_22%,rgba(255,255,255,0.85),transparent_58%),radial-gradient(circle_at_78%_78%,rgba(140,90,122,0.12),transparent_62%)]'
            }`}
          />

          {/* Subtle diagonal shimmer */}
          <div
            aria-hidden="true"
            className="placeholder-shimmer pointer-events-none absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />

          {/* Top quiet marker */}
          <div className="relative z-10 flex w-full items-center justify-between">
            <span
              className={`text-[11px] font-medium tracking-[0.14em] uppercase ${
                isDark ? 'text-[#C9A66B]' : 'text-[#7C6F72]'
              }`}
            >
              Clinic Photography
            </span>
            <Camera
              className={`h-4 w-4 ${isDark ? 'text-[#C9A66B]/80' : 'text-[#8C5A7A]/70'}`}
              aria-hidden="true"
            />
          </div>

          {/* Centre botanical arch line-art */}
          <svg
            viewBox="0 0 140 160"
            className="relative z-10 h-28 w-28 opacity-55 sm:h-36 sm:w-36"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M25 145 V70 C25 38, 45 20, 70 20 C95 20, 115 38, 115 70 V145"
              stroke={isDark ? '#C9A66B' : '#8C5A7A'}
              strokeWidth="1.2"
            />
            <path
              d="M70 124 C70 96, 86 76, 102 64 C84 68, 74 82, 70 98 C66 82, 56 68, 38 64 C54 76, 70 96, 70 124 Z"
              stroke={isDark ? '#F6E7E4' : '#8C5A7A'}
              strokeWidth="1.2"
              fill={isDark ? '#C9A66B' : '#F6E7E4'}
              fillOpacity="0.25"
            />
          </svg>

          {/* Bottom placeholder caption */}
          <div
            className={`relative z-10 w-full rounded-2xl px-4 py-3 backdrop-blur-sm ${
              isDark
                ? 'bg-[#2A1A2D]/60 border border-[#C9A66B]/20 text-[#F6E7E4]/90'
                : 'bg-[#FBF8F5]/75 border border-[#C9A66B]/25 text-[#2A1A2D]/85'
            }`}
          >
            <p className="text-xs leading-relaxed font-medium">{label}</p>
          </div>
        </div>
      )}
    </div>
  );
}
