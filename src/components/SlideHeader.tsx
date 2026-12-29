import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CHAPTERS, TOTAL_CONTENT_SLIDES, type SpeakerProfile } from '../data/slidesData';
import type { HandoverPhase } from '../utils/presentationEngine';
import {
  HANDOVER_SPRING,
  MORPH_SPRING,
  OdometerCounter,
  SpeakerAvatar,
  TEXT_EASE,
} from './MotionPrimitives';

interface SlideHeaderProps {
  profiles: SpeakerProfile[];
  displayedSpeakerId: number | null;
  handoverPhase: HandoverPhase;
  activeStation: number;
  formattedSlide: string;
  overallProgressRatio: number;
  ringPulseKey: number;
  onJumpToChapter: (chapterStartIndex: number) => void;
}

export const SlideHeader: React.FC<SlideHeaderProps> = React.memo(({
  profiles,
  displayedSpeakerId,
  handoverPhase,
  activeStation,
  formattedSlide,
  overallProgressRatio,
  ringPulseKey,
  onJumpToChapter,
}) => {
  const showDockedSpeaker =
    displayedSpeakerId !== null && handoverPhase !== 'step3-spotlight';
  const activeSpeaker =
    showDockedSpeaker && displayedSpeakerId !== null
      ? profiles[displayedSpeakerId] ?? profiles[0]
      : null;

  return (
    <>
      {/* Top Thin Classic Graphite Progress Hairline (Slide 01 -> 17) */}
      <div
        className="fixed inset-x-0 top-0 z-40 h-[2.5px] bg-[#E2E5EB] print:hidden"
        aria-hidden="true"
      >
        <motion.div
          className="gpu-layer h-full w-full origin-right bg-[#1F242D]"
          initial={false}
          animate={{ scaleX: overallProgressRatio }}
          transition={{ duration: 0.36, ease: TEXT_EASE }}
        />
      </div>

      <header
        className="relative z-20 mx-auto flex w-full max-w-[1360px] items-center justify-between gap-4 px-5 pt-5 pb-2 md:px-8 print:hidden"
        aria-label="شريط العرض العلوي"
      >
        {/* Zone 1 (Right in RTL): Active Speaker Profile Dock */}
        <div className="relative flex min-h-[58px] min-w-[200px] items-center sm:min-w-[250px]">
          <AnimatePresence mode="wait">
            {activeSpeaker ? (
              <motion.div
                key={`dock-speaker-${activeSpeaker.id}`}
                layoutId="active-speaker-profile"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{
                  y: 44,
                  opacity: 0,
                  transition: { duration: 0.24, ease: TEXT_EASE },
                }}
                transition={HANDOVER_SPRING}
                className="gpu-layer relative flex items-center gap-3 rounded-[16px] border border-[#E2E5EB] bg-white px-3.5 py-2 shadow-xs"
                data-testid="speaker-profile-dock"
              >
                <div className="relative">
                  <motion.span
                    key={`ring-${ringPulseKey}`}
                    initial={{ scale: 1, opacity: 0.5 }}
                    animate={{ scale: 1.38, opacity: 0 }}
                    transition={{ duration: 0.46, ease: TEXT_EASE }}
                    className="gpu-layer pointer-events-none absolute inset-0 rounded-full border border-[#6B7280]"
                    aria-hidden="true"
                  />
                  <SpeakerAvatar profile={activeSpeaker} size="sm" />
                </div>

                <div className="min-w-0 leading-tight">
                  <p className="truncate text-sm font-extrabold text-[#111827]">
                    {activeSpeaker.name}
                  </p>
                  <p className="truncate text-xs font-semibold text-[#6B7280]">
                    {activeSpeaker.role}
                  </p>
                </div>
              </motion.div>
            ) : (
              <div
                key="dock-team-mark"
                className="flex items-center gap-2.5 rounded-[16px] border border-[#E2E5EB] bg-white/80 px-3.5 py-2 text-xs font-extrabold text-[#374151]"
              >
                <span className="h-2 w-2 rotate-45 bg-[#1F242D]" aria-hidden="true" />
                <span>فريق برنامج PIE</span>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Zone 2 (Center): Classic Monochrome Chapter Navigation */}
        <nav
          aria-label="محطات العرض"
          className="hidden items-center gap-1 rounded-[16px] border border-[#E2E5EB] bg-white/90 p-1.5 shadow-2xs lg:flex"
        >
          {CHAPTERS.map((chapter) => {
            const isActive = activeStation === chapter.id;

            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onJumpToChapter(chapter.startIndex)}
                aria-current={isActive ? 'step' : undefined}
                className={`relative flex items-center gap-1.5 rounded-[11px] px-3.5 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F242D] ${
                  isActive
                    ? 'text-white'
                    : 'text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-journey-dot"
                    transition={MORPH_SPRING}
                    className="gpu-layer absolute inset-0 rounded-[11px] bg-[#1F242D] shadow-2xs"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{chapter.shortLabel}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3 (Left in RTL): Mechanical Odometer Counter (01 / 17 .. 17 / 17) */}
        <div className="flex shrink-0 items-center gap-3">
          <span
            className="hidden text-xs font-extrabold tracking-[0.14em] text-[#6B7280] sm:inline"
            dir="ltr"
          >
            PIE
          </span>
          <div
            dir="ltr"
            className="flex items-center gap-1.5 rounded-[12px] border border-[#E2E5EB] bg-white px-3.5 py-2 text-sm font-extrabold text-[#111827] shadow-2xs"
            aria-label={`الشريحة ${formattedSlide} من ${TOTAL_CONTENT_SLIDES}`}
          >
            <OdometerCounter value={formattedSlide} className="text-[#111827]" />
            <span className="text-[#D1D5DB]">/</span>
            <span className="tabular-nums text-[#6B7280]">
              {String(TOTAL_CONTENT_SLIDES).padStart(2, '0')}
            </span>
          </div>
        </div>
      </header>
    </>
  );
});
