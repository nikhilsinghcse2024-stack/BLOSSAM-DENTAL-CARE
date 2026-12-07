import { motion } from 'motion/react';
import { useMotionConfig } from '../hooks/useMotionConfig';

interface BlossomPillProps {
  className?: string;
}

/**
 * 44x44px circular glass logo pill:
 * Five soft blossom petals with a tooth in the centre (Orchid #8C5A7A)
 * and a subtle Champagne (#C9A66B) sparkle.
 */
export function BlossomLogoPill({ className = '' }: BlossomPillProps) {
  const { prefersReducedMotion } = useMotionConfig();

  return (
    <motion.span
      whileHover={prefersReducedMotion ? undefined : { rotate: -6, scale: 1.04 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C9A66B]/40 bg-[#FBF8F5]/85 backdrop-blur-md shadow-sm ${className}`}
    >
      <svg
        viewBox="0 0 64 64"
        className="h-7 w-7"
        fill="none"
        aria-hidden="true"
      >
        <g
          stroke="#8C5A7A"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Five soft petals */}
          <path d="M32 10c4.5 0 7.5 4.2 6 8.6-1.5-1-3.8-1.6-6-1.6s-4.5.6-6 1.6c-1.5-4.4 1.5-8.6 6-8.6Z" />
          <path d="M51 24c1.4 4.3-1.7 8.4-6.3 8.3.5-1.7.3-4-.4-6-.7-2-2-3.8-3.4-4.9 3.7-2.8 8.7-1.7 10.1 2.6Z" />
          <path d="M43.8 48c-3.7 2.7-8.6 1-9.9-3.4 1.8-.1 3.9-.9 5.5-2.1 1.7-1.2 2.9-3 3.5-4.7 3.8 2.6 4.6 7.5.9 10.2Z" />
          <path d="M20.2 48c-3.7-2.7-2.9-7.6.9-10.2.6 1.7 1.8 3.5 3.5 4.7 1.6 1.2 3.7 2 5.5 2.1-1.3 4.4-6.2 6.1-9.9 3.4Z" />
          <path d="M13 24c1.4-4.3 6.4-5.4 10.1-2.6-1.4 1.1-2.7 2.9-3.4 4.9-.7 2-.9 4.3-.4 6-4.6.1-7.7-4-6.3-8.3Z" />
          {/* Centre tooth */}
          <path
            d="M25.5 26.5c0-3 2.5-4.8 4.8-4.2 1 .3 1.7.5 1.7.5s.7-.2 1.7-.5c2.3-.6 4.8 1.2 4.8 4.2 0 3.3-1.7 6.3-2.5 10-.4 1.9-1.8 2.8-2.8 1.3-.6-.9-.9-2.2-1.2-2.2s-.6 1.3-1.2 2.2c-1 1.5-2.4.6-2.8-1.3-.8-3.7-2.5-6.7-2.5-10Z"
            fill="#F6E7E4"
          />
        </g>
        {/* Champagne sparkle */}
        <path
          d="M49 12l1.2 3.1L53.3 16.3l-3.1 1.2L49 20.6l-1.2-3.1-3.1-1.2 3.1-1.2Z"
          fill="#C9A66B"
          className="sparkle-twinkle"
        />
      </svg>
    </motion.span>
  );
}

/**
 * Large Hero line-art illustration: Blossom with tooth that draws itself on load.
 */
export function BlossomToothIllustration({ className = '' }: { className?: string }) {
  const { prefersReducedMotion } = useMotionConfig();

  const drawTransition = (delay: number) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { duration: 1.15, delay, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <svg
      viewBox="0 0 260 260"
      className={className}
      fill="none"
      aria-label="Botanical blossom with a central tooth emblem"
      role="img"
    >
      {/* Delicate outer champagne halo ring */}
      <motion.circle
        cx="130"
        cy="130"
        r="116"
        stroke="#C9A66B"
        strokeWidth="0.9"
        strokeDasharray="3 6"
        initial={prefersReducedMotion ? { opacity: 0.45 } : { opacity: 0, rotate: -10 }}
        animate={{ opacity: 0.5, rotate: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      />

      {/* Five botanical petals */}
      <g
        stroke="#8C5A7A"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <motion.path
          d="M130 28 C156 28, 168 62, 152 84 C143 78, 136 76, 130 76 C124 76, 117 78, 108 84 C92 62, 104 28, 130 28 Z"
          fill="#F6E7E4"
          fillOpacity="0.45"
          initial={prefersReducedMotion ? false : { pathLength: 0, fillOpacity: 0 }}
          animate={{ pathLength: 1, fillOpacity: 0.45 }}
          transition={drawTransition(0.1)}
        />
        <motion.path
          d="M225 97 C233 122, 206 144, 180 137 C181 126, 179 116, 174 106 C170 98, 165 92, 158 87 C180 71, 217 72, 225 97 Z"
          fill="#F6E7E4"
          fillOpacity="0.35"
          initial={prefersReducedMotion ? false : { pathLength: 0, fillOpacity: 0 }}
          animate={{ pathLength: 1, fillOpacity: 0.35 }}
          transition={drawTransition(0.2)}
        />
        <motion.path
          d="M189 211 C167 227, 139 209, 137 182 C147 180, 157 175, 166 168 C174 162, 180 154, 183 145 C206 161, 211 195, 189 211 Z"
          fill="#F6E7E4"
          fillOpacity="0.45"
          initial={prefersReducedMotion ? false : { pathLength: 0, fillOpacity: 0 }}
          animate={{ pathLength: 1, fillOpacity: 0.45 }}
          transition={drawTransition(0.3)}
        />
        <motion.path
          d="M71 211 C49 195, 54 161, 77 145 C80 154, 86 162, 94 168 C103 175, 113 180, 123 182 C121 209, 93 227, 71 211 Z"
          fill="#F6E7E4"
          fillOpacity="0.35"
          initial={prefersReducedMotion ? false : { pathLength: 0, fillOpacity: 0 }}
          animate={{ pathLength: 1, fillOpacity: 0.35 }}
          transition={drawTransition(0.4)}
        />
        <motion.path
          d="M35 97 C43 72, 80 71, 102 87 C95 92, 90 98, 86 106 C81 116, 79 126, 80 137 C54 144, 27 122, 35 97 Z"
          fill="#F6E7E4"
          fillOpacity="0.45"
          initial={prefersReducedMotion ? false : { pathLength: 0, fillOpacity: 0 }}
          animate={{ pathLength: 1, fillOpacity: 0.45 }}
          transition={drawTransition(0.5)}
        />

        {/* Central tooth silhouette */}
        <motion.path
          d="M101 111 C101 94, 114 86, 124 90 C128 91.5, 130 92.5, 130 92.5 C130 92.5, 132 91.5, 136 90 C146 86, 159 94, 159 111 C159 128, 151 142, 147 161 C145 170, 139 174, 134 166 C131.5 162, 130.5 155, 130 155 C129.5 155, 128.5 162, 126 166 C121 174, 115 170, 113 161 C109 142, 101 128, 101 111 Z"
          fill="#FBF8F5"
          stroke="#2A1A2D"
          strokeWidth="2"
          initial={prefersReducedMotion ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition(0.55)}
        />
      </g>

      {/* Champagne botanical sparkle */}
      <motion.path
        d="M204 42 L207 51 L216 54 L207 57 L204 66 L201 57 L192 54 L201 51 Z"
        fill="#C9A66B"
        className="sparkle-twinkle"
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
      />
    </svg>
  );
}
