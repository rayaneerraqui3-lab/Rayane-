import React from 'react';
import { motion } from 'framer-motion';
import type { SlideIconKey } from '../data/slideIcons';
import {
  HERO_DOCK_SPRING,
  MORPH_SPRING,
  SlideSectionIcon,
} from './MotionPrimitives';

interface ProminentVideoHeaderProps {
  slideId: string;
  iconKey: SlideIconKey;
  badge: string;
  title: string;
  subtitleFr?: string;
  dark?: boolean;
  maxWidthClass?: string;
}

/**
 * Sleek docked top header bar displayed during `phase === 'video-prominent'`.
 * Receives the shrunk PNG logo & title smoothly via shared Framer Motion `layoutId`,
 * while leaving the entire stage below completely open so the background video
 * plays prominently and unobstructed.
 */
export const ProminentVideoHeader: React.FC<ProminentVideoHeaderProps> = React.memo(
  ({
    slideId,
    iconKey,
    badge,
    title,
    subtitleFr,
    dark = false,
    maxWidthClass = 'max-w-[1200px]',
  }) => {
    return (
      <div
        className={`mx-auto flex w-full ${maxWidthClass} flex-1 flex-col justify-start px-4 pt-2 md:px-8`}
        data-testid="prominent-video-header"
      >
        <motion.div
          layoutId="main-stage-card"
          transition={MORPH_SPRING}
          className={`gpu-layer flex flex-wrap items-center justify-between gap-3 rounded-[18px] border px-5 py-3.5 shadow-sm backdrop-blur-md ${
            dark
              ? 'border-white/20 bg-[#1C1F26]/78 text-white'
              : 'border-[#E2E5EB]/85 bg-white/78 text-[#111827]'
          }`}
        >
          <div className="flex flex-wrap items-center gap-3">
            <motion.span
              layoutId="session-pill"
              transition={MORPH_SPRING}
              className={`inline-flex items-center rounded-full px-4 py-1 text-xs font-extrabold ${
                dark
                  ? 'border border-[#D1D5DB]/25 bg-white/10 text-[#D1D5DB]'
                  : 'bg-[#1F242D] text-white'
              }`}
            >
              {badge}
            </motion.span>

            <div className="flex items-center gap-3">
              <SlideSectionIcon
                iconKey={iconKey}
                size="sm"
                layoutId={`slide-icon-${slideId}`}
              />
              <motion.h1
                layout="position"
                layoutId={`slide-title-${slideId}`}
                transition={HERO_DOCK_SPRING}
                className={`text-balance text-lg font-black md:text-2xl ${
                  dark ? 'text-white' : 'text-[#111827]'
                }`}
              >
                {title}
              </motion.h1>
              {subtitleFr && (
                <span
                  dir="ltr"
                  className="hidden rounded-lg border border-[#D1D5DB] bg-[#ECEEF2] px-2.5 py-0.5 text-xs font-extrabold text-[#374151] sm:inline-flex"
                >
                  {subtitleFr}
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    );
  }
);

ProminentVideoHeader.displayName = 'ProminentVideoHeader';
