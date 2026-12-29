import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { VERBATIM_CONTENT } from '../data/slidesData';
import { STARTUP_LOGOS } from '../data/slideIcons';
import { STARTUP_SHOWCASE_ORDER } from '../data/videoChoreography';
import {
  resolveStartupPlaybackUrl,
  type StartupVideoAssetMap,
} from '../utils/startupVideoDb';
import {
  ClassicRule,
  HANDOVER_SPRING,
  HERO_DOCK_SPRING,
  MORPH_SPRING,
  SlideSectionIcon,
  TEXT_EASE,
} from './MotionPrimitives';
import { ArrowBranchItem, ArrowRevealList } from './ArrowReveal';

interface StartupShowcaseSlideProps {
  substep: number; // 0..7 -> even: brand card, odd: full-audio ad video
  importedVideos: StartupVideoAssetMap;
  onSelectSubstep: (step: number) => void;
  onAdvanceSubstep: () => void;
}

/**
 * Slide 16: أمثلة عن المقاولات المغربية
 * Exact Sequential Order:
 * 01 MIRATTI -> 02 CITRON -> 03 ANOU -> 04 AMAZ
 *
 * - Unified minimal icon-only ▶ Play button across ALL 4 startups (zero redundant text).
 * - Uses IndexedDB imported ObjectURL when present, otherwise falls back cleanly to
 *   `${import.meta.env.BASE_URL}assets/videos/<file>.mp4`.
 * - Full-audio visible <video> player (playsInline, preload="metadata", muted={false}, volume=1.0)
 *   with strict pause & cleanup when switching startups or slides.
 */
export const StartupShowcaseSlide: React.FC<StartupShowcaseSlideProps> = React.memo(
  ({ substep, importedVideos, onSelectSubstep, onAdvanceSubstep }) => {
    const safeSubstep = Math.max(0, Math.min(STARTUP_SHOWCASE_ORDER.length * 2 - 1, substep));
    const brandIndex = Math.floor(safeSubstep / 2);
    const isVideoStep = safeSubstep % 2 === 1;
    const activeItem = STARTUP_SHOWCASE_ORDER[brandIndex] ?? STARTUP_SHOWCASE_ORDER[0];
    const activeLogo = STARTUP_LOGOS[activeItem.brand];
    const activeVideoSrc = resolveStartupPlaybackUrl(
      activeItem.brand,
      activeItem.videoFilename,
      importedVideos
    );

    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [failedSources, setFailedSources] = useState<Record<string, boolean>>({});
    const [isPlaying, setIsPlaying] = useState<boolean>(false);
    const [needsManualPlay, setNeedsManualPlay] = useState<boolean>(false);

    const isCurrentVideoFailed = Boolean(failedSources[activeVideoSrc]);

    // Mount, unmute, play, and guarantee clean pause/teardown on startup, source, or slide switch
    useEffect(() => {
      setIsPlaying(false);
      setNeedsManualPlay(false);

      const el = videoRef.current;
      if (!el || !isVideoStep || isCurrentVideoFailed) return;

      el.muted = false;
      el.volume = 1.0;

      const playPromise = el.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setNeedsManualPlay(false);
          })
          .catch(() => {
            setIsPlaying(false);
            setNeedsManualPlay(true);
          });
      }

      return () => {
        try {
          el.pause();
          el.muted = true;
          el.removeAttribute('src');
          el.load();
        } catch {
          // Ignore media teardown errors
        }
      };
    }, [isVideoStep, activeVideoSrc, isCurrentVideoFailed]);

    const handleToggleVideoPlayback = () => {
      const el = videoRef.current;
      if (!el) return;
      if (el.paused) {
        el.muted = false;
        el.volume = 1.0;
        el.play()
          .then(() => {
            setIsPlaying(true);
            setNeedsManualPlay(false);
          })
          .catch(() => {
            setNeedsManualPlay(true);
          });
      } else {
        el.pause();
        setIsPlaying(false);
      }
    };

    return (
      <div
        className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col justify-center gap-4 px-4 py-2 md:px-8"
        data-testid="slide-16"
        data-showcase-brand={activeItem.brand}
        data-showcase-mode={isVideoStep ? 'video' : 'card'}
      >
        <motion.section
          layoutId="main-stage-card"
          transition={MORPH_SPRING}
          className="gpu-layer editorial-card-shadow flex min-h-[470px] w-full flex-col justify-between gap-5 rounded-[20px] border border-[#E2E5EB] bg-white p-6 md:min-h-[550px] md:p-9"
        >
          {/* Docked Header + Direct-Click 4-Brand Selector (Exact Order: 01 MIRATTI -> 02 CITRON -> 03 ANOU -> 04 AMAZ) */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <motion.span
                  layoutId="session-pill"
                  transition={MORPH_SPRING}
                  className="inline-flex items-center rounded-full bg-[#1F242D] px-5 py-1.5 text-sm font-bold text-white"
                >
                  {VERBATIM_CONTENT.slide14.badge}
                </motion.span>
                <div className="flex items-center gap-3">
                  <SlideSectionIcon
                    iconKey="slide14Mindset"
                    size="sm"
                    layoutId="slide-icon-s16-startups"
                  />
                  <motion.h1
                    layout="position"
                    layoutId="slide-title-s16-startups"
                    transition={HERO_DOCK_SPRING}
                    className="text-balance text-xl font-black text-[#111827] md:text-3xl"
                  >
                    {VERBATIM_CONTENT.slide14.examplesHeading}
                  </motion.h1>
                </div>
              </div>

              <span className="text-sm font-bold text-[#6B7280]">
                {VERBATIM_CONTENT.slide14.examplesLead}
              </span>
            </div>

            <ClassicRule />

            {/* 4-Brand Selector Strip: 01 MIRATTI -> 02 CITRON -> 03 ANOU -> 04 AMAZ */}
            <div
              className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
              role="tablist"
              aria-label="المقاولات المغربية الأربع"
              data-testid="startup-brand-tabs"
            >
              {STARTUP_SHOWCASE_ORDER.map((item, idx) => {
                const isSelected = idx === brandIndex;
                const isCompleted = idx < brandIndex;
                const logo = STARTUP_LOGOS[item.brand];

                return (
                  <button
                    key={item.brand}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    data-testid={`startup-tab-${item.brand}`}
                    onClick={() => onSelectSubstep(idx * 2)}
                    className={`group flex items-center justify-between gap-2.5 rounded-[14px] border px-3 py-2 text-right transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F242D] ${
                      isSelected
                        ? 'border-[#1F242D] bg-[#1F242D] text-white shadow-xs'
                        : isCompleted
                          ? 'border-[#D1D5DB] bg-[#F4F5F7] text-[#374151] hover:border-[#9CA3AF]'
                          : 'border-[#E2E5EB] bg-white text-[#6B7280] hover:border-[#9CA3AF] hover:text-[#111827]'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        dir="ltr"
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-black tabular-nums ${
                          isSelected
                            ? 'bg-white/15 text-white'
                            : 'bg-[#ECEEF2] text-[#374151]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span dir="ltr" className="truncate text-xs font-black tracking-wider">
                        {item.brand}
                      </span>
                    </div>
                    <span className="flex h-7 w-12 shrink-0 items-center justify-center rounded-md border border-[#E5E7EB] bg-white px-1 py-0.5">
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        className="max-h-full max-w-full object-contain"
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center Showcase Stage: Identical Minimal Icon-Only ▶ Button for ALL 4 Startups */}
          <div className="flex flex-1 items-center justify-center">
            <AnimatePresence mode="wait">
              {!isVideoStep ? (
                <motion.div
                  key={`card-${activeItem.brand}`}
                  initial={{ opacity: 0, x: 28, scale: 0.985 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -24, scale: 0.985 }}
                  transition={{ duration: 0.36, ease: TEXT_EASE }}
                  className="gpu-layer grid w-full grid-cols-1 items-center gap-6 rounded-[20px] border border-[#E2E5EB] bg-[#F8F9FA] p-6 md:grid-cols-12 md:p-8"
                  data-testid="startup-reading-card"
                >
                  {/* Prominent Pure-White Brand Logo Frame */}
                  <div className="flex items-center justify-center md:col-span-5">
                    <div className="flex h-40 w-full max-w-[300px] items-center justify-center rounded-[18px] border border-[#E2E5EB] bg-white p-6 shadow-xs md:h-48">
                      <img
                        src={activeLogo.src}
                        alt={activeLogo.alt}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  </div>

                  {/* Arabic Reading Content + Thin Downward Arrow + Unified Minimal ▶ Icon Button */}
                  <div className="space-y-5 text-right md:col-span-7">
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        dir="ltr"
                        className="inline-flex items-center rounded-lg bg-[#1F242D] px-3.5 py-1 text-sm font-black tracking-wider text-white"
                      >
                        {activeItem.brand}
                      </span>
                      <span className="text-xs font-extrabold text-[#6B7280]" dir="ltr">
                        0{brandIndex + 1} / 0{STARTUP_SHOWCASE_ORDER.length}
                      </span>
                    </div>

                    <ArrowRevealList>
                      <ArrowBranchItem index={0}>
                        <p className="text-2xl font-black leading-relaxed text-[#111827] md:text-3xl">
                          {activeItem.description}
                        </p>
                      </ArrowBranchItem>
                    </ArrowRevealList>

                    {/* Unified Minimal Play Icon Button (▶ only — identical on MIRATTI, CITRON, ANOU, AMAZ) */}
                    <div className="pt-1">
                      <motion.button
                        type="button"
                        onClick={() => onSelectSubstep(brandIndex * 2 + 1)}
                        whileHover={{ scale: 1.07 }}
                        whileTap={{ scale: 0.94 }}
                        transition={HANDOVER_SPRING}
                        aria-label={activeItem.brand}
                        data-testid={`play-ad-${activeItem.brand}`}
                        className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#D1D5DB] bg-white text-[#111827] shadow-xs transition-colors hover:border-[#1F242D] hover:bg-[#1F242D] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F242D]"
                      >
                        <Play
                          className="h-5 w-5 translate-x-[1px] fill-current"
                          aria-hidden="true"
                        />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={`video-${activeItem.brand}`}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.36, ease: TEXT_EASE }}
                  className="gpu-layer dark-matte-card relative flex w-full flex-col overflow-hidden rounded-[20px] border border-[#374151]/45"
                  data-testid="startup-video-stage"
                >
                  {/* Slim Brand Header Strip */}
                  <div className="flex items-center justify-between border-b border-white/10 bg-[#1C1F26]/95 px-5 py-2.5 text-white">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-16 items-center justify-center rounded-md bg-white px-1.5 py-1">
                        <img
                          src={activeLogo.src}
                          alt={activeLogo.alt}
                          className="max-h-full max-w-full object-contain"
                        />
                      </span>
                      <div>
                        <p dir="ltr" className="text-sm font-black tracking-wider text-white">
                          {activeItem.brand}
                        </p>
                        <p className="text-xs font-semibold text-[#D1D5DB]">
                          {activeItem.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {!isCurrentVideoFailed && (
                        <button
                          type="button"
                          onClick={handleToggleVideoPlayback}
                          aria-label={isPlaying ? 'إيقاف مؤقت' : 'تشغيل'}
                          data-testid="video-play-pause-toggle"
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                          {isPlaying ? (
                            <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                          ) : (
                            <Play
                              className="h-3.5 w-3.5 translate-x-[0.5px] fill-current"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => onSelectSubstep(brandIndex * 2)}
                        className="rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold text-[#E5E7EB] transition-colors hover:bg-white/20"
                      >
                        العودة للبطاقة
                      </button>
                    </div>
                  </div>

                  {/* Visible Full-Audio Video Stage (playsInline, preload="metadata", muted={false}, volume=1.0) */}
                  {!isCurrentVideoFailed ? (
                    <div className="relative flex h-[310px] w-full items-center justify-center bg-[#0F1116] sm:h-[360px]">
                      <video
                        key={activeVideoSrc}
                        ref={videoRef}
                        src={activeVideoSrc}
                        autoPlay
                        playsInline
                        controls={false}
                        muted={false}
                        loop={false}
                        preload="metadata"
                        onClick={handleToggleVideoPlayback}
                        onPlay={() => {
                          setIsPlaying(true);
                          setNeedsManualPlay(false);
                        }}
                        onPause={() => {
                          setIsPlaying(false);
                        }}
                        onEnded={() => {
                          setIsPlaying(false);
                          if (brandIndex < STARTUP_SHOWCASE_ORDER.length - 1) {
                            onAdvanceSubstep();
                          }
                        }}
                        onError={() => {
                          setIsPlaying(false);
                          setFailedSources((prev) => ({
                            ...prev,
                            [activeVideoSrc]: true,
                          }));
                        }}
                        className="h-full w-full cursor-pointer object-contain gpu-layer"
                        data-testid={`startup-video-${activeItem.brand}`}
                      />

                      {needsManualPlay && (
                        <button
                          type="button"
                          onClick={handleToggleVideoPlayback}
                          aria-label={activeItem.brand}
                          className="absolute inset-0 flex items-center justify-center bg-black/35 transition-colors hover:bg-black/25"
                        >
                          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-[#1C1F26]/90 text-white shadow-lg">
                            <Play
                              className="h-7 w-7 translate-x-[1.5px] fill-current"
                              aria-hidden="true"
                            />
                          </span>
                        </button>
                      )}
                    </div>
                  ) : (
                    <div
                      className="flex min-h-[300px] flex-col items-center justify-center gap-4 px-6 py-10 text-center text-white"
                      data-testid={`startup-video-fallback-${activeItem.brand}`}
                    >
                      <div className="flex h-20 w-40 items-center justify-center rounded-[14px] bg-white p-3 shadow-sm">
                        <img
                          src={activeLogo.src}
                          alt={activeLogo.alt}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-sm font-bold text-[#E5E7EB]">
                          ملف الفيديو غير متوفر حالياً أو تعذر تشغيله
                        </p>
                        <p
                          dir="ltr"
                          className="inline-block rounded-lg border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-[#D1D5DB]"
                        >
                          public/assets/videos/{activeItem.videoFilename}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={onAdvanceSubstep}
                        aria-label="المتابعة"
                        className="mt-1 rounded-[11px] bg-white px-4 py-2 text-xs font-extrabold text-[#111827] transition-colors hover:bg-[#ECEEF2]"
                      >
                        التالي
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.section>
      </div>
    );
  }
);

StartupShowcaseSlide.displayName = 'StartupShowcaseSlide';
