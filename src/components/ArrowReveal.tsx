import React from 'react';
import { motion } from 'framer-motion';

const ARROW_EASE = [0.22, 1, 0.36, 1] as const;

interface ArrowRevealListProps {
  children: React.ReactNode;
  variant?: 'light' | 'dark';
  delay?: number;
  className?: string;
}

/**
 * Minimalist downward thin arrow spine ("la flèche") extending smoothly from
 * beneath the docked header along the RTL start rail, with delicate horizontal
 * arrowheads branching toward each revealed Arabic content item.
 */
export const ArrowRevealList: React.FC<ArrowRevealListProps> = React.memo(
  ({ children, variant = 'light', delay = 0.06, className = '' }) => {
    const strokeClass = variant === 'dark' ? 'text-[#D1D5DB]/70' : 'text-[#374151]/75';

    return (
      <div
        className={`relative pr-10 sm:pr-12 ${className}`}
        data-arrow-reveal="spine"
      >
        {/* Vertical hairline spine drawing cleanly downward from header (center at right: 12px) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 16 100"
          preserveAspectRatio="none"
          className={`pointer-events-none absolute top-1 bottom-2 right-1 w-4 h-[calc(100%-0.75rem)] overflow-visible ${strokeClass}`}
        >
          <motion.line
            x1="8"
            y1="0"
            x2="8"
            y2="98"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0, opacity: 0.3 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.58, delay, ease: ARROW_EASE }}
          />
          {/* Subtle terminal downward tip */}
          <motion.path
            d="M4.5 94 L8 99 L11.5 94"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ duration: 0.25, delay: delay + 0.48, ease: ARROW_EASE }}
          />
        </svg>

        <div className="space-y-3 sm:space-y-3.5">{children}</div>
      </div>
    );
  }
);

ArrowRevealList.displayName = 'ArrowRevealList';

interface ArrowBranchItemProps {
  children: React.ReactNode;
  index?: number;
  variant?: 'light' | 'dark';
  baseDelay?: number;
  className?: string;
}

export const ArrowBranchItem: React.FC<ArrowBranchItemProps> = React.memo(
  ({ children, index = 0, variant = 'light', baseDelay = 0.14, className = '' }) => {
    const itemDelay = baseDelay + index * 0.085;
    const strokeClass = variant === 'dark' ? 'text-[#D1D5DB]/80' : 'text-[#374151]/80';

    return (
      <div className={`relative ${className}`} data-arrow-branch={index}>
        {/* Horizontal delicate RTL branch arrow (←) starting cleanly on the vertical spine with breathing gap before text */}
        <svg
          aria-hidden="true"
          viewBox="0 0 28 16"
          className={`pointer-events-none absolute top-3.5 sm:top-4 -right-7 sm:-right-9 w-5 sm:w-7 h-4 overflow-visible ${strokeClass}`}
        >
          <motion.line
            x1="28"
            y1="8"
            x2="4"
            y2="8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: itemDelay, ease: ARROW_EASE }}
          />
          <motion.path
            d="M8.5 4.2 L3.5 8 L8.5 11.8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2, delay: itemDelay + 0.18, ease: ARROW_EASE }}
          />
        </svg>

        <motion.div
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.38, delay: itemDelay + 0.05, ease: ARROW_EASE }}
          className="gpu-layer"
        >
          {children}
        </motion.div>
      </div>
    );
  }
);

ArrowBranchItem.displayName = 'ArrowBranchItem';

interface HeaderDownArrowProps {
  variant?: 'light' | 'dark';
  delay?: number;
  className?: string;
}

/**
 * Short thin vertical lead-in arrow connecting the docked title header to the
 * content area on compact or grid-based slides.
 */
export const HeaderDownArrow: React.FC<HeaderDownArrowProps> = React.memo(
  ({ variant = 'light', delay = 0.05, className = '' }) => {
    const strokeClass = variant === 'dark' ? 'text-[#D1D5DB]/70' : 'text-[#374151]/70';

    return (
      <div className={`flex items-center justify-start pr-5 ${className}`} aria-hidden="true">
        <svg viewBox="0 0 18 28" className={`w-4 h-6 overflow-visible ${strokeClass}`}>
          <motion.line
            x1="9"
            y1="1"
            x2="9"
            y2="24"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0.3 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.34, delay, ease: ARROW_EASE }}
          />
          <motion.path
            d="M4.5 19.5 L9 25 L13.5 19.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2, delay: delay + 0.24, ease: ARROW_EASE }}
          />
        </svg>
      </div>
    );
  }
);

HeaderDownArrow.displayName = 'HeaderDownArrow';
