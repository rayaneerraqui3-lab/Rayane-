import React from 'react';
import { motion } from 'framer-motion';
import {
  BriefcaseBusiness,
  Bus,
  Clapperboard,
  Droplets,
  GraduationCap,
  HeartPulse,
  Leaf,
  Play,
  RotateCcw,
  Trophy,
} from 'lucide-react';
import {
  FINALE_INDEX,
  SLIDES_META,
  STARTUP_SHOWCASE_INDEX,
  VERBATIM_CONTENT,
  type SpeakerProfile,
} from '../data/slidesData';
import type { SlideRevealPhase } from '../utils/presentationEngine';
import type { StartupVideoAssetMap } from '../utils/startupVideoDb';
import {
  ClassicRule,
  dockedCardStaggerContainer,
  dockedContentContainer,
  HANDOVER_SPRING,
  HERO_DOCK_SPRING,
  MORPH_SPRING,
  rtlGlideItem,
  SlideHeroIntro,
  SlideSectionIcon,
  SpeakerAvatar,
  TEXT_EASE,
} from './MotionPrimitives';
import { ArrowBranchItem, ArrowRevealList, HeaderDownArrow } from './ArrowReveal';
import { ProminentVideoHeader } from './ProminentVideoHeader';
import { StartupShowcaseSlide } from './StartupShowcaseSlide';
import { FinalOutroStage } from './FinalOutroStage';

interface SlideRendererProps {
  activeStepIndex: number;
  phase: SlideRevealPhase;
  profiles: SpeakerProfile[];
  startupSubstep: number;
  importedVideos: StartupVideoAssetMap;
  isVideoActive: boolean;
  onSelectStartupSubstep: (step: number) => void;
  onAdvanceNext: () => void;
  onEnterOutro: () => void;
  onExitOutro: () => void;
  onReplay: () => void;
  onJumpToSlide: (index: number) => void;
}

const SECTOR_ICONS = [
  GraduationCap,
  HeartPulse,
  Bus,
  BriefcaseBusiness,
  Leaf,
  Droplets,
  Trophy,
  Clapperboard,
];

export const SlideRenderer: React.FC<SlideRendererProps> = React.memo(({
  activeStepIndex,
  phase,
  profiles,
  startupSubstep,
  importedVideos,
  isVideoActive,
  onSelectStartupSubstep,
  onAdvanceNext,
  onEnterOutro,
  onExitOutro,
  onReplay,
  onJumpToSlide,
}) => {
  // Subtle translucent card glass when a MODE B video is gently finishing behind a card
  const whiteCardSurface = isVideoActive
    ? 'bg-white/92 backdrop-blur-[2px]'
    : 'bg-white';

  // =========================================================================
  // SLIDE 19 (INDEX 18 — FINALE): خاتمة — رحلة رائد الأعمال + Click-Triggered Outro (19.mp4)
  // =========================================================================
  if (activeStepIndex === FINALE_INDEX) {
    const presenterProfile = profiles[0];

    if (phase === 'intro') {
      return (
        <SlideHeroIntro
          slideId="s19"
          iconKey="slide17"
          badge={VERBATIM_CONTENT.finale.badge}
          title={VERBATIM_CONTENT.finale.title}
          maxWidthClass="max-w-[1320px]"
        />
      );
    }

    if (phase === 'outro') {
      return (
        <FinalOutroStage
          presenterProfile={presenterProfile}
          onReplay={onReplay}
          onExitOutro={onExitOutro}
        />
      );
    }

    return (
      <div className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center gap-3.5 px-4 py-1 md:gap-4 md:px-8">
        {/* Top Classic Header (NO video plays on Conclusion until final click) */}
        <motion.div
          layoutId="main-stage-card"
          transition={MORPH_SPRING}
          className="gpu-layer editorial-card-shadow relative overflow-hidden rounded-[20px] border border-[#E2E5EB] bg-white px-6 py-4 text-center md:px-10 md:py-5"
          data-testid="slide-19-finale"
        >
          <div className="mx-auto flex max-w-3xl flex-col items-center space-y-2">
            <motion.span
              layoutId="session-pill"
              transition={MORPH_SPRING}
              className="gpu-layer inline-flex items-center rounded-full border border-[#E2E5EB] bg-[#ECEEF2] px-4 py-0.5 text-xs font-extrabold text-[#374151]"
            >
              {VERBATIM_CONTENT.finale.badge}
            </motion.span>

            <div className="flex items-center justify-center gap-3.5">
              <SlideSectionIcon iconKey="slide17" layoutId="slide-icon-s19" />
              <motion.h1
                layout="position"
                layoutId="slide-title-s19"
                transition={HERO_DOCK_SPRING}
                className="gpu-layer text-balance text-2xl font-black tracking-tight text-[#111827] md:text-4xl"
              >
                {VERBATIM_CONTENT.finale.title}
              </motion.h1>
            </div>

            <ClassicRule centered className="pt-0.5" />
          </div>
        </motion.div>

        {/* 4-Part Journey Recap Grid (Staggered RTL GPU Glide + Synced Team Profiles) */}
        <div
          className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
          data-testid="finale-recap-grid"
        >
          {VERBATIM_CONTENT.finale.recapCards.map((card, idx) => {
            const matchedProfile = profiles[card.speakerId];
            const syncedName = matchedProfile?.name ?? card.speakerName;
            return (
              <motion.article
                key={card.number}
                initial={{ opacity: 0, x: 36, y: 14, scale: 0.985 }}
                animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                transition={{
                  delay: 0.22 + idx * 0.08,
                  duration: 0.42,
                  ease: TEXT_EASE,
                }}
                whileHover={{ y: -3, transition: HANDOVER_SPRING }}
                className="gpu-layer editorial-card-shadow flex flex-col justify-between rounded-[20px] border border-[#E2E5EB] bg-white p-4 text-right md:p-5"
              >
                <div>
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1F242D] text-sm font-black text-white tabular-nums shadow-2xs"
                      dir="ltr"
                    >
                      {card.number}
                    </span>
                    {matchedProfile && (
                      <div className="flex min-w-0 items-center gap-2 rounded-full border border-[#E2E5EB] bg-[#F4F5F7] py-1 pr-1.5 pl-3">
                        <SpeakerAvatar profile={matchedProfile} size="xs" />
                        <span className="truncate text-xs font-extrabold text-[#111827]">
                          {syncedName}
                        </span>
                      </div>
                    )}
                  </div>

                  <h2 className="text-[15px] font-black leading-snug text-[#111827] md:text-base">
                    {syncedName} — {card.topicTitle}
                  </h2>

                  <div className="my-2.5 h-px w-full bg-[#E2E5EB]" aria-hidden="true" />

                  <p className="text-[13px] font-semibold leading-[1.72] text-[#374151] md:text-[13.5px]">
                    {card.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Classic Finale Banner (2 balanced blocks with Profile 0 synced inside الخلاصة) */}
        <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.54, duration: 0.44, ease: TEXT_EASE }}
            className="gpu-layer dark-matte-card ambient-sheen relative flex flex-col justify-between gap-4 overflow-hidden rounded-[20px] border border-[#D1D5DB]/25 px-6 py-5 text-white md:flex-row md:items-center md:px-8 md:py-6 lg:col-span-7"
            data-testid="finale-summary-card"
          >
            <div className="relative z-10 flex-1 space-y-2.5">
              <span className="inline-flex items-center rounded-full border border-[#D1D5DB]/25 bg-white/10 px-3.5 py-0.5 text-xs font-extrabold text-[#D1D5DB]">
                {VERBATIM_CONTENT.finale.summaryLabel}
              </span>
              <blockquote className="text-balance text-xl font-black leading-[1.6] text-white md:text-2xl">
                {VERBATIM_CONTENT.finale.summaryQuote}
              </blockquote>
            </div>

            {presenterProfile && (
              <div
                className="relative z-10 flex shrink-0 items-center gap-3 rounded-[16px] border border-white/15 bg-white/[0.07] px-4 py-3 md:flex-col md:items-center md:px-5 md:py-3.5 md:text-center"
                data-testid="finale-presenter-profile"
              >
                <SpeakerAvatar profile={presenterProfile} size="md" inverted />
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-sm font-black text-white">
                    {presenterProfile.name}
                  </p>
                  <p className="mt-0.5 text-[11px] font-bold text-[#D1D5DB]">
                    {VERBATIM_CONTENT.finale.presenterLabel}
                  </p>
                </div>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.62, duration: 0.44, ease: TEXT_EASE }}
            className="gpu-layer editorial-card-shadow flex flex-col items-center justify-center gap-3 rounded-[20px] border border-[#E2E5EB] bg-white px-6 py-5 text-center md:px-8 md:py-6 lg:col-span-5"
          >
            <div className="space-y-1">
              <h2 className="text-xl font-black text-[#111827] md:text-2xl">
                {VERBATIM_CONTENT.finale.closingTitle}
              </h2>
              <p className="text-xs font-bold text-[#6B7280] md:text-sm">
                {VERBATIM_CONTENT.finale.closingSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <motion.button
                type="button"
                onClick={onEnterOutro}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                data-testid="trigger-outro-button"
                className="inline-flex items-center gap-2 rounded-[12px] bg-[#1F242D] px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition-colors hover:bg-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F242D] md:text-sm"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>فيديو الختام</span>
              </motion.button>

              <motion.button
                type="button"
                onClick={onReplay}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-[12px] border border-[#E2E5EB] bg-[#F4F5F7] px-4 py-2.5 text-xs font-extrabold text-[#1F242D] transition-colors hover:bg-[#ECEEF2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F242D] md:text-sm"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{VERBATIM_CONTENT.finale.replayLabel}</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // SLIDE 01 (INDEX 0): COVER — رحلة رائد الأعمال (NO VIDEO + Thin Downward Arrow)
  // =========================================================================
  if (activeStepIndex === 0) {
    if (phase === 'intro') {
      return (
        <SlideHeroIntro
          slideId="s01"
          iconKey="slide01"
          badge={VERBATIM_CONTENT.slide01.programTag}
          title={VERBATIM_CONTENT.slide01.title}
          dark
          maxWidthClass="max-w-[1320px]"
        />
      );
    }

    return (
      <div className="mx-auto flex w-full max-w-[1320px] flex-1 items-center justify-center px-4 py-2 md:px-8">
        <motion.section
          layoutId="main-stage-card"
          transition={MORPH_SPRING}
          className="gpu-layer dark-matte-card ambient-sheen relative flex min-h-[460px] w-full flex-col justify-center overflow-hidden rounded-[20px] border border-[#D1D5DB]/25 px-7 py-10 text-white md:min-h-[540px] md:px-16 md:py-16"
          data-testid="slide-01"
        >
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
            viewBox="0 0 1200 640"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="140"
              cy="540"
              r="260"
              stroke="#D1D5DB"
              strokeWidth="1"
              strokeDasharray="6 10"
            />
            <circle cx="1010" cy="120" r="175" stroke="#9CA3AF" strokeWidth="1" />
            <line x1="0" y1="540" x2="1200" y2="540" stroke="#D1D5DB" strokeWidth="0.7" />
          </svg>

          <div className="relative z-10 max-w-4xl space-y-6">
            <motion.div
              layoutId="session-pill"
              transition={MORPH_SPRING}
              className="inline-flex items-center rounded-full border border-[#D1D5DB]/25 bg-white/10 px-5 py-1.5 text-sm font-bold text-[#D1D5DB]"
            >
              {VERBATIM_CONTENT.slide01.programTag}
            </motion.div>

            <div className="flex items-center gap-4">
              <SlideSectionIcon iconKey="slide01" layoutId="slide-icon-s01" />
              <motion.h1
                layout="position"
                layoutId="slide-title-s01"
                transition={HERO_DOCK_SPRING}
                className="text-balance text-5xl font-black tracking-tight text-white md:text-7xl"
              >
                {VERBATIM_CONTENT.slide01.title}
              </motion.h1>
            </div>

            <ClassicRule dark className="max-w-md" />

            <ArrowRevealList variant="dark" className="pt-1">
              {VERBATIM_CONTENT.slide01.lines.map((line, i) => (
                <ArrowBranchItem key={i} index={i} variant="dark">
                  <p
                    className={
                      i === 0
                        ? 'text-2xl font-bold leading-relaxed text-white md:text-3xl'
                        : i === 2
                          ? 'pt-1 text-2xl font-extrabold text-[#D1D5DB] md:text-3xl'
                          : 'max-w-3xl text-lg font-semibold leading-loose text-[#D1D5DB]/90 md:text-2xl'
                    }
                  >
                    {line}
                  </p>
                </ArrowBranchItem>
              ))}
            </ArrowRevealList>
          </div>
        </motion.section>
      </div>
    );
  }

  // =========================================================================
  // SLIDE 02 (INDEX 1): JOURNEY MAP — محطات الرحلة (02.mp4 prominent 4s -> dims -> disappears)
  // =========================================================================
  if (activeStepIndex === 1) {
    if (phase === 'intro') {
      return (
        <SlideHeroIntro
          slideId="s02"
          iconKey="slide02"
          badge={VERBATIM_CONTENT.slide02.badge}
          title={VERBATIM_CONTENT.slide02.title}
          dark
          maxWidthClass="max-w-[1320px]"
        />
      );
    }

    if (phase === 'video-prominent') {
      return (
        <ProminentVideoHeader
          slideId="s02"
          iconKey="slide02"
          badge={VERBATIM_CONTENT.slide02.badge}
          title={VERBATIM_CONTENT.slide02.title}
          dark
          maxWidthClass="max-w-[1320px]"
        />
      );
    }

    const stationTargetStarts = [2, 5, 8, 12];

    return (
      <div className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center gap-5 px-4 py-2 md:px-8">
        <motion.div
          layoutId="main-stage-card"
          transition={MORPH_SPRING}
          className="dark-matte-card relative overflow-hidden rounded-[20px] border border-[#D1D5DB]/25 px-7 py-6 text-white md:px-10 md:py-7"
          data-testid="slide-02"
        >
          <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
            <div className="space-y-2">
              <motion.div
                layoutId="session-pill"
                transition={MORPH_SPRING}
                className="inline-flex items-center rounded-full border border-[#D1D5DB]/25 bg-white/10 px-4 py-1 text-xs font-bold text-[#D1D5DB]"
              >
                {VERBATIM_CONTENT.slide02.badge}
              </motion.div>
              <div className="flex items-center gap-3.5">
                <SlideSectionIcon iconKey="slide02" layoutId="slide-icon-s02" />
                <motion.h1
                  layout="position"
                  layoutId="slide-title-s02"
                  transition={HERO_DOCK_SPRING}
                  className="text-balance text-2xl font-black text-white md:text-4xl"
                >
                  {VERBATIM_CONTENT.slide02.title}
                </motion.h1>
              </div>
            </div>
            <div className="hidden w-40 md:block">
              <ClassicRule dark />
            </div>
          </div>
        </motion.div>

        <HeaderDownArrow />

        <div className="relative space-y-5">
          <div className="relative mx-auto hidden w-full items-center justify-between px-12 lg:flex">
            <svg
              className="pointer-events-none absolute inset-x-16 top-1/2 h-4 w-[calc(100%-8rem)] -translate-y-1/2"
              viewBox="0 0 1000 16"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <motion.path
                d="M 992 8 L 8 8"
                stroke="#9CA3AF"
                strokeWidth="2"
                strokeDasharray="8 8"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0.35 }}
                animate={{ pathLength: 1, opacity: 0.9 }}
                transition={{ duration: 0.78, delay: 0.24, ease: TEXT_EASE }}
              />
            </svg>

            {VERBATIM_CONTENT.slide02.stations.map((station, idx) => (
              <motion.button
                key={`node-${station.number}`}
                type="button"
                onClick={() => onJumpToSlide(stationTargetStarts[idx])}
                aria-label={`المحطة ${station.ordinal}: ${station.title}`}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.24 + idx * 0.08, ...HANDOVER_SPRING }}
                whileHover={{ scale: 1.08 }}
                className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[#D1D5DB] bg-[#1F242D] text-xl font-black text-white shadow-sm ring-4 ring-[#F4F5F7]"
              >
                {station.number}
              </motion.button>
            ))}
          </div>

          <motion.div
            variants={dockedCardStaggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {VERBATIM_CONTENT.slide02.stations.map((station, idx) => {
              const ownerProfile = profiles[station.speakerId] ?? profiles[1];
              return (
                <motion.button
                  key={station.number}
                  type="button"
                  onClick={() => onJumpToSlide(stationTargetStarts[idx])}
                  variants={rtlGlideItem}
                  whileHover={{ y: -3, transition: HANDOVER_SPRING }}
                  className={`editorial-card-shadow group relative flex flex-col items-start rounded-[20px] border border-[#E2E5EB] ${whiteCardSurface} p-5 text-right transition-colors hover:border-[#9CA3AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F242D]`}
                >
                  <div className="mb-3 flex w-full items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1F242D] text-base font-black text-white lg:hidden">
                      {station.number}
                    </div>
                    <span className="rounded-full bg-[#ECEEF2] px-3 py-0.5 text-xs font-extrabold text-[#374151]">
                      {station.ordinal}
                    </span>
                    <span
                      className="hidden text-xs font-extrabold text-[#9CA3AF] tabular-nums lg:inline"
                      dir="ltr"
                    >
                      0{station.number}
                    </span>
                  </div>

                  <h2 className="text-xl font-extrabold text-[#111827]">{station.title}</h2>

                  <p className="mt-2.5 flex-1 text-sm font-semibold leading-relaxed text-[#374151] md:text-[15px]">
                    {station.description}
                  </p>

                  <div className="mt-5 flex w-full items-center gap-2.5 border-t border-[#E2E5EB] pt-3.5">
                    <SpeakerAvatar profile={ownerProfile} size="xs" />
                    <div className="min-w-0 leading-tight">
                      <p className="truncate text-xs font-bold text-[#111827]">
                        {ownerProfile.name}
                      </p>
                      <p className="truncate text-[11px] font-semibold text-[#6B7280]">
                        {ownerProfile.sessionLabel}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </div>
    );
  }

  const meta = SLIDES_META[activeStepIndex];

  // =========================================================================
  // SLIDE 03 (INDEX 2): الحصة الأولى — برنامج الابتكار والمقاولاتي (03.mp4 prominent 10s)
  // =========================================================================
  if (activeStepIndex === 2) {
    if (phase === 'intro') {
      return (
        <SlideHeroIntro
          slideId="s03"
          iconKey="slide03"
          badge={VERBATIM_CONTENT.slide03.badge}
          title={VERBATIM_CONTENT.slide03.title}
          maxWidthClass="max-w-[1140px]"
        />
      );
    }

    if (phase === 'video-prominent') {
      return (
        <ProminentVideoHeader
          slideId="s03"
          iconKey="slide03"
          badge={VERBATIM_CONTENT.slide03.badge}
          title={VERBATIM_CONTENT.slide03.title}
          maxWidthClass="max-w-[1140px]"
        />
      );
    }

    return (
      <div className="mx-auto flex w-full max-w-[1140px] flex-1 items-center justify-center px-4 py-2 md:px-8">
        <motion.section
          layoutId="main-stage-card"
          transition={MORPH_SPRING}
          className={`editorial-card-shadow relative flex min-h-[460px] w-full flex-col justify-center overflow-hidden rounded-[20px] border border-[#E2E5EB] ${whiteCardSurface} p-8 md:min-h-[540px] md:p-14`}
          data-testid="slide-03"
        >
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <motion.span
                layoutId="session-pill"
                transition={MORPH_SPRING}
                className="inline-flex items-center rounded-full bg-[#1F242D] px-5 py-1.5 text-sm font-bold text-white"
              >
                {VERBATIM_CONTENT.slide03.badge}
              </motion.span>
              <span className="text-4xl font-black text-[#E2E5EB] tabular-nums" dir="ltr">
                01
              </span>
            </div>

            <div className="flex items-center gap-4">
              <SlideSectionIcon iconKey="slide03" layoutId="slide-icon-s03" />
              <motion.h1
                layout="position"
                layoutId="slide-title-s03"
                transition={HERO_DOCK_SPRING}
                className="text-balance text-3xl font-black text-[#111827] md:text-5xl"
              >
                {VERBATIM_CONTENT.slide03.title}
              </motion.h1>
            </div>

            <ClassicRule />

            <ArrowRevealList>
              <ArrowBranchItem index={0}>
                <p className="pt-1 text-xl font-semibold leading-[2] text-[#374151] md:text-[26px]">
                  {VERBATIM_CONTENT.slide03.paragraph}
                </p>
              </ArrowBranchItem>
            </ArrowRevealList>
          </div>
        </motion.section>
      </div>
    );
  }

  // =========================================================================
  // SLIDE 04 (INDEX 3): الحصة الأولى — ما تعلمناه (NO VIDEO + Thin Arrow)
  // =========================================================================
  if (activeStepIndex === 3) {
    if (phase === 'intro') {
      return (
        <SlideHeroIntro
          slideId="s04"
          iconKey="slide04"
          badge={VERBATIM_CONTENT.slide04.badge}
          title={VERBATIM_CONTENT.slide04.title}
          maxWidthClass="max-w-[1040px]"
        />
      );
    }

    return (
      <div className="mx-auto flex w-full max-w-[1040px] flex-1 items-center justify-center px-4 py-2 md:px-8">
        <motion.section
          layoutId="main-stage-card"
          transition={MORPH_SPRING}
          className="editorial-card-shadow relative flex min-h-[460px] w-full flex-col justify-center overflow-hidden rounded-[20px] border border-[#E2E5EB] bg-white px-8 py-12 text-center md:min-h-[540px] md:px-16 md:py-16"
          data-testid="slide-04"
        >
          <div className="mx-auto flex max-w-4xl flex-col items-center space-y-5">
            <motion.span
              layoutId="session-pill"
              transition={MORPH_SPRING}
              className="inline-flex items-center rounded-full bg-[#1F242D] px-5 py-1.5 text-sm font-bold text-white"
            >
              {VERBATIM_CONTENT.slide04.badge}
            </motion.span>

            <div className="flex items-center justify-center gap-3.5">
              <SlideSectionIcon iconKey="slide04" layoutId="slide-icon-s04" />
              <motion.h1
                layout="position"
                layoutId="slide-title-s04"
                transition={HERO_DOCK_SPRING}
                className="text-balance text-3xl font-black text-[#111827] md:text-5xl"
              >
                {VERBATIM_CONTENT.slide04.title}
              </motion.h1>
            </div>

            <ClassicRule centered />

            <HeaderDownArrow className="!pr-0 justify-center" />

            <motion.div variants={dockedContentContainer} initial="hidden" animate="visible">
              <motion.p
                variants={rtlGlideItem}
                className="pt-1 text-xl font-semibold leading-[2.05] text-[#374151] md:text-[27px]"
              >
                {VERBATIM_CONTENT.slide04.segments.map((seg, i) =>
                  seg.highlight ? (
                    <strong
                      key={i}
                      className="rounded-md bg-[#ECEEF2] px-1.5 py-0.5 font-extrabold text-[#111827]"
                    >
                      {seg.text}
                    </strong>
                  ) : (
                    <React.Fragment key={i}>{seg.text}</React.Fragment>
                  )
                )}
              </motion.p>
            </motion.div>
          </div>
        </motion.section>
      </div>
    );
  }

  // =========================================================================
  // SLIDE 05 (INDEX 4): الحصة الأولى — التطبيق والتجربة (05.mp4 prominent 3.5s)
  // =========================================================================
  if (activeStepIndex === 4) {
    if (phase === 'intro') {
      return (
        <SlideHeroIntro
          slideId="s05"
          iconKey="slide05"
          badge={VERBATIM_CONTENT.slide05.badge}
          title={VERBATIM_CONTENT.slide05.title}
          maxWidthClass="max-w-[1140px]"
        />
      );
    }

    if (phase === 'video-prominent') {
      return (
        <ProminentVideoHeader
          slideId="s05"
          iconKey="slide05"
          badge={VERBATIM_CONTENT.slide05.badge}
          title={VERBATIM_CONTENT.slide05.title}
          maxWidthClass="max-w-[1140px]"
        />
      );
    }

    return (
      <div className="mx-auto flex w-full max-w-[1140px] flex-1 items-center justify-center px-4 py-2 md:px-8">
        <motion.section
          layoutId="main-stage-card"
          transition={MORPH_SPRING}
          className={`editorial-card-shadow relative flex min-h-[460px] w-full flex-col justify-center overflow-hidden rounded-[20px] border border-[#E2E5EB] ${whiteCardSurface} p-8 md:min-h-[540px] md:p-14`}
          data-testid="slide-05"
        >
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-4">
              <motion.span
                layoutId="session-pill"
                transition={MORPH_SPRING}
                className="inline-flex items-center rounded-full bg-[#1F242D] px-5 py-1.5 text-sm font-bold text-white"
              >
                {VERBATIM_CONTENT.slide05.badge}
              </motion.span>
              <div className="flex items-center gap-3.5">
                <SlideSectionIcon iconKey="slide05" layoutId="slide-icon-s05" />
                <motion.h1
                  layout="position"
                  layoutId="slide-title-s05"
                  transition={HERO_DOCK_SPRING}
                  className="text-balance text-3xl font-black text-[#111827] md:text-4xl"
                >
                  {VERBATIM_CONTENT.slide05.title}
                </motion.h1>
              </div>
            </div>

            <ClassicRule />

            <ArrowRevealList>
              <ArrowBranchItem index={0}>
                <p className="text-xl font-semibold leading-[1.95] text-[#374151] md:text-2xl">
                  {VERBATIM_CONTENT.slide05.paragraph1}
                </p>
              </ArrowBranchItem>

              <ArrowBranchItem index={1}>
                <div className="border-t border-[#E2E5EB] pt-5">
                  <p className="text-xl font-bold leading-[1.95] text-[#111827] md:text-2xl">
                    {VERBATIM_CONTENT.slide05.paragraph2}
                  </p>
                </div>
              </ArrowBranchItem>
            </ArrowRevealList>
          </div>
        </motion.section>
      </div>
    );
  }

  // =========================================================================
  // SLIDE 06 (INDEX 5): الحصة الثانية — اكتشاف رواد الأعمال (MODE A: 06.mp4 Infinite Loop, soft audio 0.12, Floating PNG-like)
  // =========================================================================
  if (activeStepIndex === 5) {
    if (phase === 'intro') {
      return (
        <SlideHeroIntro
          slideId="s06"
          iconKey="slide06Main"
          badge={VERBATIM_CONTENT.slide06.badge}
          title={VERBATIM_CONTENT.slide06.title}
          maxWidthClass="max-w-[1140px]"
        />
      );
    }

    return (
      <div
        className="mx-auto flex w-full max-w-[1140px] flex-1 flex-col justify-center gap-6 px-4 py-4 md:px-10"
        data-testid="slide-06"
        data-floating-mode="true"
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3.5">
            <motion.span
              layoutId="session-pill"
              transition={MORPH_SPRING}
              className="inline-flex items-center rounded-full bg-[#1F242D] px-5 py-1.5 text-sm font-bold text-white shadow-xs"
            >
              {VERBATIM_CONTENT.slide06.badge}
            </motion.span>
            <div className="flex items-center gap-3.5">
              <SlideSectionIcon iconKey="slide06Main" layoutId="slide-icon-s06" />
              <motion.h1
                layout="position"
                layoutId="slide-title-s06"
                transition={HERO_DOCK_SPRING}
                className="floating-text-halo text-balance text-3xl font-black text-[#111827] md:text-5xl"
              >
                {VERBATIM_CONTENT.slide06.title}
              </motion.h1>
            </div>
          </div>
          <ClassicRule />
        </div>

        {/* Transparent PNG-like Floating Content over MODE A Infinite Loop Video */}
        <motion.div
          layoutId="main-stage-card"
          transition={MORPH_SPRING}
          className="floating-veil-panel rounded-[20px] border border-[#111827]/10 px-6 py-8 md:px-10 md:py-10"
        >
          <ArrowRevealList>
            <ArrowBranchItem index={0}>
              <h2 className="floating-text-halo text-2xl font-black text-[#111827] md:text-3xl">
                {VERBATIM_CONTENT.slide06.card1Heading}
              </h2>
            </ArrowBranchItem>
            <ArrowBranchItem index={1}>
              <p className="floating-text-halo max-w-4xl text-xl font-extrabold leading-[2] text-[#111827] md:text-[28px]">
                {VERBATIM_CONTENT.slide06.card1Body}
              </p>
            </ArrowBranchItem>
          </ArrowRevealList>
        </motion.div>
      </div>
    );
  }

  // =========================================================================
  // SLIDE 07 (INDEX 6): الحصة الثانية — تتضمن هذه المحطة (MODE B: 07.mp4 3.5s -> disappears completely)
  // =========================================================================
  if (activeStepIndex === 6) {
    if (phase === 'intro') {
      return (
        <SlideHeroIntro
          slideId="s07"
          iconKey="slide06Station"
          badge={VERBATIM_CONTENT.slide06.badge}
          title={VERBATIM_CONTENT.slide06.card2Heading}
          maxWidthClass="max-w-[1140px]"
        />
      );
    }

    if (phase === 'video-prominent') {
      return (
        <ProminentVideoHeader
          slideId="s07"
          iconKey="slide06Station"
          badge={VERBATIM_CONTENT.slide06.badge}
          title={VERBATIM_CONTENT.slide06.card2Heading}
          maxWidthClass="max-w-[1140px]"
        />
      );
    }

    return (
      <div className="mx-auto flex w-full max-w-[1140px] flex-1 items-center justify-center px-4 py-2 md:px-8">
        <motion.section
          layoutId="main-stage-card"
          transition={MORPH_SPRING}
          className={`editorial-card-shadow relative flex min-h-[450px] w-full flex-col justify-center rounded-[20px] border border-[#E2E5EB] ${whiteCardSurface} p-8 md:min-h-[520px] md:p-14`}
          data-testid="slide-07"
        >
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3.5">
              <motion.span
                layoutId="session-pill"
                transition={MORPH_SPRING}
                className="inline-flex items-center rounded-full bg-[#1F242D] px-5 py-1.5 text-sm font-bold text-white"
              >
                {VERBATIM_CONTENT.slide06.badge}
              </motion.span>
              <span className="text-sm font-extrabold text-[#6B7280]">
                {VERBATIM_CONTENT.slide06.title}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <SlideSectionIcon iconKey="slide06Station" layoutId="slide-icon-s07" />
              <motion.h1
                layout="position"
                layoutId="slide-title-s07"
                transition={HERO_DOCK_SPRING}
                className="text-balance text-3xl font-black text-[#111827] md:text-5xl"
              >
                {VERBATIM_CONTENT.slide06.card2Heading}
              </motion.h1>
            </div>

            <ClassicRule />

            <ArrowRevealList>
              <ArrowBranchItem index={0}>
                <p className="pt-1 text-xl font-semibold leading-[2] text-[#374151] md:text-[26px]">
                  {VERBATIM_CONTENT.slide06.card2Body}
                </p>
              </ArrowBranchItem>
            </ArrowRevealList>
          </div>
        </motion.section>
      </div>
    );
  }

  // =========================================================================
  // SLIDE 08 (INDEX 7): الحصة الثانية — الدروس المستفادة (MODE A: 08.mp4 prominent 3s -> Infinite Loop + Floating)
  // =========================================================================
  if (activeStepIndex === 7) {
    if (phase === 'intro') {
      return (
        <SlideHeroIntro
          slideId="s08"
          iconKey="slide07"
          badge={VERBATIM_CONTENT.slide07.badge}
          title={VERBATIM_CONTENT.slide07.title}
          maxWidthClass="max-w-[1140px]"
        />
      );
    }

    if (phase === 'video-prominent') {
      return (
        <ProminentVideoHeader
          slideId="s08"
          iconKey="slide07"
          badge={VERBATIM_CONTENT.slide07.badge}
          title={VERBATIM_CONTENT.slide07.title}
          maxWidthClass="max-w-[1140px]"
        />
      );
    }

    return (
      <div
        className="mx-auto flex w-full max-w-[1140px] flex-1 flex-col justify-center gap-6 px-4 py-3 md:px-8"
        data-testid="slide-08"
        data-floating-mode="true"
      >
        <div className="space-y-3 px-1">
          <div className="flex flex-wrap items-center gap-3.5">
            <motion.span
              layoutId="session-pill"
              transition={MORPH_SPRING}
              className="inline-flex items-center rounded-full bg-[#1F242D] px-5 py-1.5 text-sm font-bold text-white"
            >
              {VERBATIM_CONTENT.slide07.badge}
            </motion.span>
            <div className="flex items-center gap-3.5">
              <SlideSectionIcon iconKey="slide07" layoutId="slide-icon-s08" />
              <motion.h1
                layout="position"
                layoutId="slide-title-s08"
                transition={HERO_DOCK_SPRING}
                className="floating-text-halo text-balance text-2xl font-black text-[#111827] md:text-4xl"
              >
                {VERBATIM_CONTENT.slide07.title}
              </motion.h1>
            </div>
          </div>
          <ClassicRule />
        </div>

        {/* Floating Transparent PNG-like Layout over Infinite Loop Video */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <motion.article
            layoutId="main-stage-card"
            transition={MORPH_SPRING}
            className="floating-veil-panel flex flex-col justify-center rounded-[20px] border border-[#111827]/12 p-7 md:col-span-7 md:p-10"
          >
            <ArrowRevealList>
              <ArrowBranchItem index={0}>
                <h2 className="floating-text-halo text-xl font-black text-[#111827] md:text-2xl">
                  {VERBATIM_CONTENT.slide07.card1Heading}
                </h2>
              </ArrowBranchItem>
              <ArrowBranchItem index={1}>
                <p className="floating-text-halo text-xl font-extrabold leading-[1.95] text-[#111827] md:text-2xl">
                  {VERBATIM_CONTENT.slide07.card1Body}
                </p>
              </ArrowBranchItem>
            </ArrowRevealList>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, x: 26 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.24, duration: 0.42, ease: TEXT_EASE }}
            className="gpu-layer relative flex flex-col justify-center overflow-hidden rounded-[20px] border border-[#374151]/30 bg-[#1C1F26]/86 p-7 text-white backdrop-blur-[2px] md:col-span-5 md:p-10"
          >
            <div className="relative z-10 flex items-center gap-3">
              <SlideSectionIcon iconKey="slide07Next" size="sm" delay={0.3} />
              <h2 className="text-xl font-black text-[#D1D5DB] md:text-2xl">
                {VERBATIM_CONTENT.slide07.card2Heading}
              </h2>
            </div>
            <p className="relative z-10 mt-4 text-lg font-semibold leading-[1.95] text-white/95 md:text-xl">
              {VERBATIM_CONTENT.slide07.card2Body}
            </p>
          </motion.article>
        </div>
      </div>
    );
  }

  // =========================================================================
  // SLIDE 09 (INDEX 8): ورقة التقديم - الحصة 3 — مهمتك كمقاول (MODE B: 09.mp4 prominent 4.5s -> disappears at 9s)
  // =========================================================================
  if (activeStepIndex === 8) {
    if (phase === 'intro') {
      return (
        <SlideHeroIntro
          slideId="s09"
          iconKey="slide08"
          badge={VERBATIM_CONTENT.slide08.badge}
          title={VERBATIM_CONTENT.slide08.title}
          maxWidthClass="max-w-[1140px]"
        />
      );
    }

    if (phase === 'video-prominent') {
      return (
        <ProminentVideoHeader
          slideId="s09"
          iconKey="slide08"
          badge={VERBATIM_CONTENT.slide08.badge}
          title={VERBATIM_CONTENT.slide08.title}
          maxWidthClass="max-w-[1140px]"
        />
      );
    }

    return (
      <div className="mx-auto flex w-full max-w-[1140px] flex-1 items-center justify-center px-4 py-2 md:px-8">
        <motion.section
          layoutId="main-stage-card"
          transition={MORPH_SPRING}
          className={`editorial-card-shadow flex min-h-[460px] w-full flex-col justify-center rounded-[20px] border border-[#E2E5EB] ${whiteCardSurface} p-8 md:min-h-[540px] md:p-14`}
          data-testid="slide-09"
        >
          <div className="space-y-6">
            <motion.span
              layoutId="session-pill"
              transition={MORPH_SPRING}
              className="inline-flex items-center rounded-full bg-[#1F242D] px-5 py-1.5 text-sm font-bold text-white"
            >
              {VERBATIM_CONTENT.slide08.badge}
            </motion.span>

            <div className="flex items-center gap-3.5">
              <SlideSectionIcon iconKey="slide08" layoutId="slide-icon-s09" />
              <motion.h1
                layout="position"
                layoutId="slide-title-s09"
                transition={HERO_DOCK_SPRING}
                className="text-balance text-3xl font-black text-[#111827] md:text-5xl"
              >
                {VERBATIM_CONTENT.slide08.title}
              </motion.h1>
            </div>

            <ClassicRule />

            <ArrowRevealList>
              <ArrowBranchItem index={0}>
                <p className="text-xl font-bold leading-relaxed text-[#374151] md:text-2xl">
                  {VERBATIM_CONTENT.slide08.greeting}
                </p>
              </ArrowBranchItem>

              <ArrowBranchItem index={1}>
                <div className="rounded-[18px] border border-[#D1D5DB] bg-[#F4F5F7] p-7 md:p-9">
                  <h2 className="text-xl font-black text-[#111827] md:text-2xl">
                    {VERBATIM_CONTENT.slide08.boxHeading}
                  </h2>
                  <p className="mt-3 text-xl font-semibold leading-[1.9] text-[#374151] md:text-2xl">
                    {VERBATIM_CONTENT.slide08.boxBody}
                  </p>
                </div>
              </ArrowBranchItem>
            </ArrowRevealList>
          </div>
        </motion.section>
      </div>
    );
  }

  // =========================================================================
  // SLIDE 10 (INDEX 9): الحصة الثالثة — لمن موجه هذا الدرس؟ (MODE A: 10.mp4 Infinite Loop + Floating PNG-like)
  // =========================================================================
  if (activeStepIndex === 9) {
    if (phase === 'intro') {
      return (
        <SlideHeroIntro
          slideId="s10"
          iconKey="slide09"
          badge={VERBATIM_CONTENT.slide09.badge}
          title={VERBATIM_CONTENT.slide09.title}
          maxWidthClass="max-w-[1140px]"
        />
      );
    }

    return (
      <div
        className="mx-auto flex w-full max-w-[1140px] flex-1 flex-col justify-center gap-5 px-4 py-3 md:px-10"
        data-testid="slide-10"
        data-floating-mode="true"
      >
        <div className="space-y-3.5">
          <motion.span
            layoutId="session-pill"
            transition={MORPH_SPRING}
            className="inline-flex items-center rounded-full bg-[#1F242D] px-5 py-1.5 text-sm font-bold text-white"
          >
            {VERBATIM_CONTENT.slide09.badge}
          </motion.span>

          <div className="flex items-center gap-3.5">
            <SlideSectionIcon iconKey="slide09" layoutId="slide-icon-s10" />
            <motion.h1
              layout="position"
              layoutId="slide-title-s10"
              transition={HERO_DOCK_SPRING}
              className="floating-text-halo text-balance text-3xl font-black text-[#111827] md:text-4xl"
            >
              {VERBATIM_CONTENT.slide09.title}
            </motion.h1>
          </div>

          <ClassicRule />
        </div>

        {/* Floating Transparent PNG-like Content over MODE A Loop Video */}
        <motion.section
          layoutId="main-stage-card"
          transition={MORPH_SPRING}
          className="floating-veil-panel space-y-5 rounded-[20px] border border-[#111827]/10 p-6 md:p-9"
        >
          <p className="floating-text-halo text-xl font-black text-[#111827] md:text-2xl">
            {VERBATIM_CONTENT.slide09.listLead}
          </p>

          <ArrowRevealList>
            {VERBATIM_CONTENT.slide09.bullets.map((bullet, idx) => (
              <ArrowBranchItem key={idx} index={idx}>
                <div className="flex items-start gap-3 py-1">
                  <span
                    className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-[#1F242D]"
                    aria-hidden="true"
                  />
                  <span className="floating-text-halo text-lg font-extrabold leading-relaxed text-[#111827] md:text-2xl">
                    {bullet}
                  </span>
                </div>
              </ArrowBranchItem>
            ))}

            <ArrowBranchItem index={VERBATIM_CONTENT.slide09.bullets.length}>
              <div className="mt-2 rounded-[14px] border border-[#111827]/15 bg-white/55 px-5 py-4">
                <p className="floating-text-halo text-lg font-extrabold leading-relaxed text-[#111827] md:text-xl">
                  {VERBATIM_CONTENT.slide09.distinctionNote}
                </p>
              </div>
            </ArrowBranchItem>
          </ArrowRevealList>
        </motion.section>
      </div>
    );
  }

  // =========================================================================
  // SLIDE 11 (INDEX 10): الحصة الثالثة — المهمة وقواعد المقاول (MODE B: 11.mp4 prominent 3s -> disappears onEnded)
  // =========================================================================
  if (activeStepIndex === 10) {
    if (phase === 'intro') {
      return (
        <SlideHeroIntro
          slideId="s11"
          iconKey="slide10"
          badge={VERBATIM_CONTENT.slide10.badge}
          title={VERBATIM_CONTENT.slide10.title}
          maxWidthClass="max-w-[1200px]"
        />
      );
    }

    if (phase === 'video-prominent') {
      return (
        <ProminentVideoHeader
          slideId="s11"
          iconKey="slide10"
          badge={VERBATIM_CONTENT.slide10.badge}
          title={VERBATIM_CONTENT.slide10.title}
          maxWidthClass="max-w-[1200px]"
        />
      );
    }

    return (
      <div className="mx-auto flex w-full max-w-[1200px] flex-1 items-center justify-center px-4 py-2 md:px-8">
        <motion.section
          layoutId="main-stage-card"
          transition={MORPH_SPRING}
          className={`editorial-card-shadow flex min-h-[460px] w-full flex-col justify-center rounded-[20px] border border-[#E2E5EB] ${whiteCardSurface} p-7 md:min-h-[540px] md:p-12`}
          data-testid="slide-11"
        >
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3.5">
              <motion.span
                layoutId="session-pill"
                transition={MORPH_SPRING}
                className="inline-flex items-center rounded-full bg-[#1F242D] px-5 py-1.5 text-sm font-bold text-white"
              >
                {VERBATIM_CONTENT.slide10.badge}
              </motion.span>
              <div className="flex items-center gap-3.5">
                <SlideSectionIcon iconKey="slide10" layoutId="slide-icon-s11" />
                <motion.h1
                  layout="position"
                  layoutId="slide-title-s11"
                  transition={HERO_DOCK_SPRING}
                  className="text-balance text-2xl font-black text-[#111827] md:text-4xl"
                >
                  {VERBATIM_CONTENT.slide10.title}
                </motion.h1>
              </div>
            </div>

            <ClassicRule />

            <motion.div
              variants={dockedContentContainer}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2"
            >
              <motion.div
                variants={rtlGlideItem}
                className="flex flex-col justify-center rounded-[18px] border border-[#E2E5EB] bg-[#F4F5F7] p-7 md:p-9"
              >
                <h2 className="text-2xl font-black text-[#111827]">
                  {VERBATIM_CONTENT.slide10.missionHeading}
                </h2>
                <p className="mt-4 text-xl font-semibold leading-[1.95] text-[#374151] md:text-[23px]">
                  {VERBATIM_CONTENT.slide10.missionBody}
                </p>
              </motion.div>

              <div className="flex flex-col justify-center rounded-[18px] border border-[#E2E5EB] bg-white p-7 md:p-9">
                <h2 className="text-2xl font-black text-[#111827]">
                  {VERBATIM_CONTENT.slide10.rulesHeading}
                </h2>
                <p className="mt-1.5 text-base font-bold text-[#6B7280]">
                  {VERBATIM_CONTENT.slide10.rulesLead}
                </p>

                <ArrowRevealList className="mt-5">
                  {VERBATIM_CONTENT.slide10.rules.map((rule, idx) => (
                    <ArrowBranchItem key={idx} index={idx}>
                      <motion.div
                        whileHover={{ y: -2, transition: HANDOVER_SPRING }}
                        className="flex items-center gap-4 rounded-[14px] bg-[#1F242D] px-5 py-3.5 text-white shadow-xs"
                      >
                        <span
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/12 text-base font-black text-[#D1D5DB] tabular-nums"
                          dir="ltr"
                        >
                          0{idx + 1}
                        </span>
                        <span className="text-xl font-extrabold md:text-2xl">{rule}</span>
                      </motion.div>
                    </ArrowBranchItem>
                  ))}
                </ArrowRevealList>
              </div>
            </motion.div>
          </div>
        </motion.section>
      </div>
    );
  }

  // =========================================================================
  // SLIDE 12 (INDEX 11): الحصة الثالثة — المقاول هو بطل والقاعدة الذهبية (MODE A: 12.mp4 Infinite Loop + Floating)
  // =========================================================================
  if (activeStepIndex === 11) {
    if (phase === 'intro') {
      return (
        <SlideHeroIntro
          slideId="s12"
          iconKey="slide11"
          badge={VERBATIM_CONTENT.slide11.badge}
          title={VERBATIM_CONTENT.slide11.heroHeading}
          maxWidthClass="max-w-[1140px]"
        />
      );
    }

    return (
      <div
        className="mx-auto flex w-full max-w-[1140px] flex-1 flex-col justify-center gap-6 px-4 py-3 md:px-10"
        data-testid="slide-12"
        data-floating-mode="true"
      >
        <div className="space-y-3.5">
          <motion.span
            layoutId="session-pill"
            transition={MORPH_SPRING}
            className="inline-flex items-center rounded-full bg-[#1F242D] px-5 py-1.5 text-sm font-bold text-white"
          >
            {VERBATIM_CONTENT.slide11.badge}
          </motion.span>

          <div className="flex items-center gap-3.5">
            <SlideSectionIcon iconKey="slide11" layoutId="slide-icon-s12" />
            <motion.h1
              layout="position"
              layoutId="slide-title-s12"
              transition={HERO_DOCK_SPRING}
              className="floating-text-halo text-balance text-2xl font-black text-[#111827] md:text-4xl"
            >
              {VERBATIM_CONTENT.slide11.heroHeading}
            </motion.h1>
          </div>

          <ClassicRule />
        </div>

        {/* Floating Transparent PNG-like Layout over MODE A Infinite Loop Video */}
        <motion.section
          layoutId="main-stage-card"
          transition={MORPH_SPRING}
          className="floating-veil-panel rounded-[20px] border border-[#111827]/12 p-6 md:p-10"
        >
          <ArrowRevealList>
            <ArrowBranchItem index={0}>
              <p className="floating-text-halo text-xl font-extrabold leading-[1.9] text-[#111827] md:text-2xl">
                {VERBATIM_CONTENT.slide11.heroBody}
              </p>
            </ArrowBranchItem>

            <ArrowBranchItem index={1}>
              <div className="relative overflow-hidden rounded-[20px] border border-[#D1D5DB]/25 bg-[#1C1F26]/88 p-7 text-white backdrop-blur-[2px] md:p-9">
                <h2 className="text-lg font-extrabold text-[#9CA3AF] md:text-xl">
                  {VERBATIM_CONTENT.slide11.goldenHeading}
                </h2>
                <p className="mt-3 text-2xl font-black leading-[1.8] text-white md:text-3xl">
                  {VERBATIM_CONTENT.slide11.goldenBody}
                </p>
              </div>
            </ArrowBranchItem>

            <ArrowBranchItem index={2}>
              <p className="floating-text-halo pt-1 text-left text-lg font-extrabold text-[#1F242D] md:text-xl">
                {VERBATIM_CONTENT.slide11.closing}
              </p>
            </ArrowBranchItem>
          </ArrowRevealList>
        </motion.section>
      </div>
    );
  }

  // =========================================================================
  // SLIDE 13 (INDEX 12): ورقة التقديم - الحصة الرابعة — لماذا تقاول؟ (MODE B: 13.mp4 prominent 8s -> disappears completely)
  // =========================================================================
  if (activeStepIndex === 12) {
    if (phase === 'intro') {
      return (
        <SlideHeroIntro
          slideId="s13"
          iconKey="slide12"
          badge={VERBATIM_CONTENT.slide12.badge}
          title={VERBATIM_CONTENT.slide12.title}
          subtitleFr={VERBATIM_CONTENT.slide12.subtitleFr}
          maxWidthClass="max-w-[1120px]"
        />
      );
    }

    if (phase === 'video-prominent') {
      return (
        <ProminentVideoHeader
          slideId="s13"
          iconKey="slide12"
          badge={VERBATIM_CONTENT.slide12.badge}
          title={VERBATIM_CONTENT.slide12.title}
          subtitleFr={VERBATIM_CONTENT.slide12.subtitleFr}
          maxWidthClass="max-w-[1120px]"
        />
      );
    }

    return (
      <div className="mx-auto flex w-full max-w-[1120px] flex-1 items-center justify-center px-4 py-2 md:px-8">
        <motion.section
          layoutId="main-stage-card"
          transition={MORPH_SPRING}
          className={`editorial-card-shadow relative flex min-h-[460px] w-full flex-col justify-center overflow-hidden rounded-[20px] border border-[#E2E5EB] ${whiteCardSurface} px-8 py-12 md:min-h-[540px] md:px-16 md:py-16`}
          data-testid="slide-13"
        >
          <div className="space-y-6">
            <motion.span
              layoutId="session-pill"
              transition={MORPH_SPRING}
              className="inline-flex items-center rounded-full bg-[#1F242D] px-5 py-1.5 text-sm font-bold text-white"
            >
              {VERBATIM_CONTENT.slide12.badge}
            </motion.span>

            <div className="flex flex-wrap items-center gap-4">
              <SlideSectionIcon iconKey="slide12" layoutId="slide-icon-s13" />
              <motion.h1
                layout="position"
                layoutId="slide-title-s13"
                transition={HERO_DOCK_SPRING}
                className="text-balance text-4xl font-black text-[#111827] md:text-6xl"
              >
                {VERBATIM_CONTENT.slide12.title}
              </motion.h1>

              <motion.span
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.36, ease: TEXT_EASE }}
                dir="ltr"
                className="inline-flex items-center rounded-[12px] border border-[#D1D5DB] bg-[#ECEEF2] px-4 py-1.5 text-lg font-extrabold text-[#374151] md:text-2xl"
              >
                {VERBATIM_CONTENT.slide12.subtitleFr}
              </motion.span>
            </div>

            <ClassicRule />

            <ArrowRevealList className="pt-2">
              {VERBATIM_CONTENT.slide12.lines.map((line, idx) => (
                <ArrowBranchItem key={idx} index={idx}>
                  <p
                    className={
                      idx === 1
                        ? 'text-2xl font-black text-[#111827] md:text-3xl'
                        : 'text-xl font-semibold leading-relaxed text-[#374151] md:text-3xl'
                    }
                  >
                    {line}
                  </p>
                </ArrowBranchItem>
              ))}
            </ArrowRevealList>
          </div>
        </motion.section>
      </div>
    );
  }

  // =========================================================================
  // SLIDE 14 (INDEX 13): الحصة الرابعة — مفهوم المقاولة وأسباب إنشائها (MODE B: 14.mp4 prominent 3s -> disappears at 5s)
  // =========================================================================
  if (activeStepIndex === 13) {
    if (phase === 'intro') {
      return (
        <SlideHeroIntro
          slideId="s14"
          iconKey="slide13"
          badge={VERBATIM_CONTENT.slide13.badge}
          title={VERBATIM_CONTENT.slide13.title}
          maxWidthClass="max-w-[1200px]"
        />
      );
    }

    if (phase === 'video-prominent') {
      return (
        <ProminentVideoHeader
          slideId="s14"
          iconKey="slide13"
          badge={VERBATIM_CONTENT.slide13.badge}
          title={VERBATIM_CONTENT.slide13.title}
          maxWidthClass="max-w-[1200px]"
        />
      );
    }

    return (
      <div className="mx-auto flex w-full max-w-[1200px] flex-1 items-center justify-center px-4 py-2 md:px-8">
        <motion.section
          layoutId="main-stage-card"
          transition={MORPH_SPRING}
          className={`editorial-card-shadow flex min-h-[460px] w-full flex-col justify-center rounded-[20px] border border-[#E2E5EB] ${whiteCardSurface} p-8 md:min-h-[540px] md:p-12`}
          data-testid="slide-14"
        >
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3.5">
              <motion.span
                layoutId="session-pill"
                transition={MORPH_SPRING}
                className="inline-flex items-center rounded-full bg-[#1F242D] px-5 py-1.5 text-sm font-bold text-white"
              >
                {VERBATIM_CONTENT.slide13.badge}
              </motion.span>
              <div className="flex items-center gap-3.5">
                <SlideSectionIcon iconKey="slide13" layoutId="slide-icon-s14" />
                <motion.h1
                  layout="position"
                  layoutId="slide-title-s14"
                  transition={HERO_DOCK_SPRING}
                  className="text-balance text-2xl font-black text-[#111827] md:text-4xl"
                >
                  {VERBATIM_CONTENT.slide13.title}
                </motion.h1>
              </div>
            </div>

            <ClassicRule />

            <HeaderDownArrow />

            <motion.div
              variants={dockedContentContainer}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2"
            >
              <motion.article
                variants={rtlGlideItem}
                whileHover={{ y: -3, transition: HANDOVER_SPRING }}
                className="dark-matte-card ambient-sheen relative flex flex-col justify-center overflow-hidden rounded-[20px] border border-[#D1D5DB]/25 p-8 text-white md:p-10"
              >
                <h2 className="relative z-10 text-xl font-black text-[#D1D5DB] md:text-2xl">
                  {VERBATIM_CONTENT.slide13.section1Heading}
                </h2>
                <p className="relative z-10 mt-4 text-xl font-semibold leading-[1.95] text-white/95 md:text-2xl">
                  {VERBATIM_CONTENT.slide13.section1Body}
                </p>
              </motion.article>

              <motion.article
                variants={rtlGlideItem}
                whileHover={{ y: -3, transition: HANDOVER_SPRING }}
                className="flex flex-col justify-center rounded-[20px] border border-[#E2E5EB] bg-[#F4F5F7] p-8 md:p-10"
              >
                <h2 className="text-xl font-black text-[#111827] md:text-2xl">
                  {VERBATIM_CONTENT.slide13.section2Heading}
                </h2>
                <p className="mt-4 text-xl font-semibold leading-[1.95] text-[#374151] md:text-2xl">
                  {VERBATIM_CONTENT.slide13.section2Body}
                </p>
              </motion.article>
            </motion.div>
          </div>
        </motion.section>
      </div>
    );
  }

  // =========================================================================
  // SLIDE 15 (INDEX 14): الحصة الرابعة — ثالثًا: التفكير بعقلية المقاول الناجح (MODE B: 15.mp4 prominent 3.5s)
  // =========================================================================
  if (activeStepIndex === 14) {
    if (phase === 'intro') {
      return (
        <SlideHeroIntro
          slideId="s15"
          iconKey="slide14Mindset"
          badge={VERBATIM_CONTENT.slide14.badge}
          title={VERBATIM_CONTENT.slide14.mindsetHeading}
          maxWidthClass="max-w-[1140px]"
        />
      );
    }

    if (phase === 'video-prominent') {
      return (
        <ProminentVideoHeader
          slideId="s15"
          iconKey="slide14Mindset"
          badge={VERBATIM_CONTENT.slide14.badge}
          title={VERBATIM_CONTENT.slide14.mindsetHeading}
          maxWidthClass="max-w-[1140px]"
        />
      );
    }

    return (
      <div className="mx-auto flex w-full max-w-[1140px] flex-1 items-center justify-center px-4 py-2 md:px-8">
        <motion.section
          layoutId="main-stage-card"
          transition={MORPH_SPRING}
          className={`editorial-card-shadow flex min-h-[460px] w-full flex-col justify-center rounded-[20px] border border-[#E2E5EB] ${whiteCardSurface} p-8 md:min-h-[540px] md:p-14`}
          data-testid="slide-15"
        >
          <div className="space-y-6">
            <motion.span
              layoutId="session-pill"
              transition={MORPH_SPRING}
              className="inline-flex items-center rounded-full bg-[#1F242D] px-5 py-1.5 text-sm font-bold text-white"
            >
              {VERBATIM_CONTENT.slide14.badge}
            </motion.span>

            <div className="flex items-center gap-4">
              <SlideSectionIcon iconKey="slide14Mindset" layoutId="slide-icon-s15" />
              <motion.h1
                layout="position"
                layoutId="slide-title-s15"
                transition={HERO_DOCK_SPRING}
                className="text-balance text-2xl font-black text-[#111827] md:text-4xl"
              >
                {VERBATIM_CONTENT.slide14.mindsetHeading}
              </motion.h1>
            </div>

            <ClassicRule />

            <ArrowRevealList>
              <ArrowBranchItem index={0}>
                <p className="pt-1 text-xl font-semibold leading-[2] text-[#374151] md:text-[26px]">
                  {VERBATIM_CONTENT.slide14.mindsetBody}
                </p>
              </ArrowBranchItem>
            </ArrowRevealList>
          </div>
        </motion.section>
      </div>
    );
  }

  // =========================================================================
  // SLIDE 16 (INDEX 15): الحصة الرابعة — المقاولات المغربية الأربع (Sequential Click-Triggered Ad Showcase)
  // =========================================================================
  if (activeStepIndex === STARTUP_SHOWCASE_INDEX) {
    if (phase === 'intro') {
      return (
        <SlideHeroIntro
          slideId="s16-startups"
          iconKey="slide14Mindset"
          badge={VERBATIM_CONTENT.slide14.badge}
          title={VERBATIM_CONTENT.slide14.examplesHeading}
          maxWidthClass="max-w-[1240px]"
        />
      );
    }

    return (
      <StartupShowcaseSlide
        substep={startupSubstep}
        importedVideos={importedVideos}
        onSelectSubstep={onSelectStartupSubstep}
        onAdvanceSubstep={onAdvanceNext}
      />
    );
  }

  // =========================================================================
  // SLIDE 17 (INDEX 16): الحصة الرابعة — اكتشاف المشاكل ومجالاتها (MODE B: 17.mp4 prominent 3.5s)
  // =========================================================================
  if (activeStepIndex === 16) {
    if (phase === 'intro') {
      return (
        <SlideHeroIntro
          slideId="s17"
          iconKey="slide15"
          badge={VERBATIM_CONTENT.slide15.badge}
          title={meta.title}
          maxWidthClass="max-w-[1200px]"
        />
      );
    }

    if (phase === 'video-prominent') {
      return (
        <ProminentVideoHeader
          slideId="s17"
          iconKey="slide15"
          badge={VERBATIM_CONTENT.slide15.badge}
          title={meta.title}
          maxWidthClass="max-w-[1200px]"
        />
      );
    }

    return (
      <div className="mx-auto flex w-full max-w-[1200px] flex-1 items-center justify-center px-4 py-2 md:px-8">
        <motion.section
          layoutId="main-stage-card"
          transition={MORPH_SPRING}
          className={`editorial-card-shadow flex min-h-[460px] w-full flex-col justify-center rounded-[20px] border border-[#E2E5EB] ${whiteCardSurface} p-7 md:min-h-[540px] md:p-11`}
          data-testid="slide-17"
        >
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3.5">
              <motion.span
                layoutId="session-pill"
                transition={MORPH_SPRING}
                className="inline-flex items-center rounded-full bg-[#1F242D] px-5 py-1.5 text-sm font-bold text-white"
              >
                {VERBATIM_CONTENT.slide15.badge}
              </motion.span>
              <div className="flex items-center gap-3.5">
                <SlideSectionIcon iconKey="slide15" layoutId="slide-icon-s17" />
                <motion.h1
                  layout="position"
                  layoutId="slide-title-s17"
                  transition={HERO_DOCK_SPRING}
                  className="text-balance text-2xl font-black text-[#111827] md:text-3xl"
                >
                  {meta.title}
                </motion.h1>
              </div>
            </div>

            <ClassicRule />

            <ArrowRevealList>
              <ArrowBranchItem index={0}>
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <h2 className="text-xl font-black text-[#111827] md:text-2xl">
                      {VERBATIM_CONTENT.slide15.discoverHeading}
                    </h2>
                    <span className="text-base font-semibold text-[#6B7280] md:text-lg">
                      {VERBATIM_CONTENT.slide15.discoverLead}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {VERBATIM_CONTENT.slide15.discoverSteps.map((step, idx) => (
                      <motion.div
                        key={idx}
                        whileHover={{ y: -3, transition: HANDOVER_SPRING }}
                        className="dark-matte-card flex items-start gap-4 rounded-[18px] border border-[#D1D5DB]/20 p-5 text-white"
                      >
                        <span
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/12 text-lg font-black text-[#D1D5DB] tabular-nums"
                          dir="ltr"
                        >
                          0{idx + 1}
                        </span>
                        <p className="text-lg font-bold leading-relaxed md:text-xl">{step}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </ArrowBranchItem>

              <ArrowBranchItem index={1}>
                <div className="space-y-3.5 pt-1">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <h2 className="text-xl font-black text-[#111827] md:text-2xl">
                      {VERBATIM_CONTENT.slide15.sectorsHeading}
                    </h2>
                    <span className="text-base font-semibold text-[#6B7280] md:text-lg">
                      {VERBATIM_CONTENT.slide15.sectorsLead}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2.5" data-testid="sectors-pills">
                    {VERBATIM_CONTENT.slide15.sectors.map((sector, idx) => {
                      const IconComponent = SECTOR_ICONS[idx % SECTOR_ICONS.length];
                      return (
                        <motion.span
                          key={sector}
                          whileHover={{ y: -2, transition: HANDOVER_SPRING }}
                          className="inline-flex items-center gap-2 rounded-full border border-[#E2E5EB] bg-[#ECEEF2] px-4 py-2 text-base font-extrabold text-[#374151] shadow-2xs md:text-lg"
                        >
                          <IconComponent className="h-4 w-4 text-[#1F242D]" aria-hidden="true" />
                          <span>{sector}</span>
                        </motion.span>
                      );
                    })}
                  </div>
                </div>
              </ArrowBranchItem>
            </ArrowRevealList>
          </div>
        </motion.section>
      </div>
    );
  }

  // =========================================================================
  // SLIDE 18 (INDEX 17): الحصة الرابعة — تحويل المشكلة إلى فرصة والخلاصة (MODE B: 18.mp4 prominent 3s)
  // =========================================================================
  if (phase === 'intro') {
    return (
      <SlideHeroIntro
        slideId="s18"
        iconKey="slide16"
        badge={VERBATIM_CONTENT.slide16.badge}
        title={VERBATIM_CONTENT.slide16.title}
        maxWidthClass="max-w-[1160px]"
      />
    );
  }

  if (phase === 'video-prominent') {
    return (
      <ProminentVideoHeader
        slideId="s18"
        iconKey="slide16"
        badge={VERBATIM_CONTENT.slide16.badge}
        title={VERBATIM_CONTENT.slide16.title}
        maxWidthClass="max-w-[1160px]"
      />
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-[1160px] flex-1 flex-col justify-center gap-5 px-4 py-2 md:px-8">
      <div className="space-y-3 px-1">
        <div className="flex flex-wrap items-center gap-3.5">
          <motion.span
            layoutId="session-pill"
            transition={MORPH_SPRING}
            className="inline-flex items-center rounded-full bg-[#1F242D] px-5 py-1.5 text-sm font-bold text-white"
          >
            {VERBATIM_CONTENT.slide16.badge}
          </motion.span>
          <div className="flex items-center gap-3.5">
            <SlideSectionIcon iconKey="slide16" layoutId="slide-icon-s18" />
            <motion.h1
              layout="position"
              layoutId="slide-title-s18"
              transition={HERO_DOCK_SPRING}
              className="text-balance text-2xl font-black text-[#111827] md:text-4xl"
            >
              {VERBATIM_CONTENT.slide16.title}
            </motion.h1>
          </div>
        </div>
        <ClassicRule />
      </div>

      <div data-testid="slide-18">
        <ArrowRevealList>
          <ArrowBranchItem index={0}>
            <motion.article
              whileHover={{ y: -3, transition: HANDOVER_SPRING }}
              className={`editorial-card-shadow rounded-[20px] border border-[#E2E5EB] ${whiteCardSurface} p-7 md:p-9`}
            >
              <h2 className="text-xl font-black text-[#111827] md:text-2xl">
                {VERBATIM_CONTENT.slide16.opportunityHeading}
              </h2>
              <p className="mt-3 text-xl font-semibold leading-[1.9] text-[#374151] md:text-2xl">
                {VERBATIM_CONTENT.slide16.opportunityBody}
              </p>
            </motion.article>
          </ArrowBranchItem>

          <ArrowBranchItem index={1}>
            <motion.div
              layoutId="main-stage-card"
              transition={MORPH_SPRING}
              className="dark-matte-card ambient-sheen relative overflow-hidden rounded-[20px] border border-[#D1D5DB]/25 p-7 text-white md:p-10"
            >
              <div className="relative z-10">
                <h2 className="text-xl font-black text-[#9CA3AF] md:text-2xl">
                  {VERBATIM_CONTENT.slide16.conclusionHeading}
                </h2>
                <p className="mt-3 text-xl font-bold leading-[1.9] text-white md:text-2xl">
                  {VERBATIM_CONTENT.slide16.conclusionBody}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-5">
                  <p className="text-xl font-black text-[#D1D5DB] md:text-2xl">
                    {VERBATIM_CONTENT.slide16.closing}
                  </p>
                  <span className="hidden text-xs font-semibold text-[#9CA3AF] sm:inline">
                    اضغط Space للانتقال إلى الخاتمة
                  </span>
                </div>
              </div>
            </motion.div>
          </ArrowBranchItem>
        </ArrowRevealList>
      </div>
    </div>
  );
});
