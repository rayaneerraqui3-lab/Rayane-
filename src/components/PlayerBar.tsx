import React from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Printer,
} from 'lucide-react';
import {
  CHAPTERS,
  FINALE_INDEX,
  TOTAL_CONTENT_SLIDES,
} from '../data/slidesData';
import { getChapterFillRatio, type SlideRevealPhase } from '../utils/presentationEngine';
import { OdometerCounter, TEXT_EASE } from './MotionPrimitives';

interface PlayerBarProps {
  activeStepIndex: number;
  slidePhase: SlideRevealPhase;
  startupSubstep: number;
  formattedSlide: string;
  isFullscreen: boolean;
  onPrev: () => void;
  onNext: () => void;
  onJumpToChapter: (startIndex: number) => void;
  onOpenProfiles: () => void;
  onPrint: () => void;
  onToggleFullscreen: () => void;
}

export const PlayerBar: React.FC<PlayerBarProps> = React.memo(({
  activeStepIndex,
  slidePhase,
  formattedSlide,
  isFullscreen,
  onPrev,
  onNext,
  onJumpToChapter,
  onOpenProfiles,
  onPrint,
  onToggleFullscreen,
}) => {
  const canGoPrev = activeStepIndex > 0 || slidePhase === 'outro';
  const canGoNext =
    activeStepIndex < FINALE_INDEX ||
    slidePhase === 'intro' ||
    slidePhase === 'video-prominent' ||
    slidePhase === 'docked';
  const overallProgressRatio = Math.min(1, (activeStepIndex + 1) / (FINALE_INDEX + 1));

  let nextButtonLabel = 'التالي';
  if (slidePhase === 'intro' || slidePhase === 'video-prominent') {
    nextButtonLabel = 'التالي';
  } else if (activeStepIndex === FINALE_INDEX && slidePhase === 'docked') {
    nextButtonLabel = 'فيديو الختام';
  } else if (activeStepIndex === FINALE_INDEX - 1 && slidePhase === 'docked') {
    nextButtonLabel = 'الخاتمة';
  }

  return (
    <footer
      className="fixed inset-x-0 bottom-3 z-30 mx-auto w-full max-w-[1320px] px-3 md:bottom-4 md:px-8 print:hidden"
      aria-label="شريط التحكم في العرض"
    >
      <div className="relative overflow-hidden rounded-[18px] border border-[#E2E5EB] bg-white/85 px-3 py-2 shadow-[0_12px_32px_-10px_rgba(17,24,39,0.12)] backdrop-blur-md transition-opacity duration-200 opacity-85 hover:opacity-100 focus-within:opacity-100 md:px-4 md:py-2">
        {/* Compact hairline progress on mobile (GPU scaleX only) */}
        <div className="absolute inset-x-0 top-0 h-[2px] bg-[#E2E5EB] md:hidden" aria-hidden="true">
          <motion.div
            className="gpu-layer h-full w-full origin-right bg-[#1F242D]"
            initial={false}
            animate={{ scaleX: overallProgressRatio }}
            transition={{ duration: 0.32, ease: TEXT_EASE }}
          />
        </div>

        <div className="flex items-center justify-between gap-2 md:gap-4">
          {/* Navigation Controls (RTL: Right = Prev, Left = Next) */}
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={onPrev}
              disabled={!canGoPrev}
              aria-label="الشريحة السابقة"
              title="السابق (سهم يمين أو Backspace)"
              className="flex h-9 w-9 items-center justify-center rounded-[11px] border border-[#E2E5EB] bg-[#F4F5F7] text-[#1F242D] transition-colors hover:bg-[#1F242D] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F242D]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <motion.button
              type="button"
              onClick={onNext}
              disabled={!canGoNext}
              whileHover={canGoNext ? { scale: 1.03 } : undefined}
              whileTap={canGoNext ? { scale: 0.97 } : undefined}
              aria-label="الشريحة التالية"
              title="التالي (Space أو سهم يسار)"
              className="flex h-9 items-center gap-1.5 rounded-[11px] bg-[#1F242D] px-3.5 text-xs font-extrabold text-white transition-colors hover:bg-[#111827] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F242D] sm:text-sm"
            >
              <span className="whitespace-nowrap">{nextButtonLabel}</span>
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </motion.button>

            <div
              dir="ltr"
              className="mr-1 hidden items-center gap-1 rounded-[10px] border border-[#E2E5EB] bg-[#F4F5F7] px-2.5 py-1.5 text-xs font-extrabold text-[#111827] sm:flex"
              aria-live="polite"
            >
              <OdometerCounter value={formattedSlide} className="text-[#111827]" />
              <span className="text-[#D1D5DB]">/</span>
              <span className="tabular-nums text-[#6B7280]">
                {String(TOTAL_CONTENT_SLIDES).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Interactive 6-Chapter Segmented Monochrome Timeline (tablet & desktop) */}
          <div
            className="hidden flex-1 items-center gap-1.5 md:flex"
            role="group"
            aria-label="الخط الزمني للفصول"
          >
            {CHAPTERS.map((chapter) => {
              const fillRatio = getChapterFillRatio(chapter, activeStepIndex);
              const isCurrentChapter =
                activeStepIndex >= chapter.startIndex && activeStepIndex <= chapter.endIndex;

              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => onJumpToChapter(chapter.startIndex)}
                  aria-label={`الانتقال إلى ${chapter.label}`}
                  aria-current={isCurrentChapter ? 'step' : undefined}
                  className="group flex flex-1 flex-col items-stretch gap-1 rounded-lg px-1 py-0.5 text-right focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F242D]"
                >
                  <span
                    className={`truncate text-center text-[11px] font-extrabold whitespace-nowrap transition-colors ${
                      isCurrentChapter
                        ? 'text-[#111827]'
                        : fillRatio === 1
                          ? 'text-[#374151]'
                          : 'text-[#6B7280] group-hover:text-[#111827]'
                    }`}
                  >
                    {chapter.label}
                  </span>
                  <span className="relative h-1.5 w-full overflow-hidden rounded-full bg-[#E2E5EB]">
                    <motion.span
                      className={`gpu-layer absolute inset-0 origin-right rounded-full ${
                        isCurrentChapter ? 'bg-[#1F242D]' : 'bg-[#6B7280]'
                      }`}
                      initial={false}
                      animate={{ scaleX: fillRatio }}
                      transition={{ duration: 0.32, ease: TEXT_EASE }}
                    />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Presenter Utility Controls */}
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={onPrint}
              aria-label="طباعة أو تصدير PDF"
              title="طباعة / PDF"
              className="flex h-9 items-center gap-1.5 rounded-[11px] border border-[#E2E5EB] bg-[#F4F5F7] px-3 text-xs font-extrabold text-[#374151] whitespace-nowrap shrink-0 transition-colors hover:border-[#9CA3AF] hover:bg-white hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F242D]"
            >
              <Printer className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden lg:inline">طباعة / PDF</span>
            </button>

            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'إنهاء ملء الشاشة' : 'ملء الشاشة'}
              title="ملء الشاشة (F)"
              className="flex h-9 w-9 items-center justify-center rounded-[11px] border border-[#E2E5EB] bg-[#F4F5F7] text-[#374151] shrink-0 transition-colors hover:border-[#9CA3AF] hover:bg-white hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F242D]"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>

            {/* Discreet Stealth Profile Editor Trigger: 7px solid black dot inside a 24px transparent hit target (no text, no icon, no border, no tooltip) */}
            <button
              type="button"
              onClick={onOpenProfiles}
              aria-label="تعديل البروفيلات"
              data-testid="stealth-profile-trigger"
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F242D]"
            >
              <span className="block h-[7px] w-[7px] rounded-full bg-[#111827]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
});
