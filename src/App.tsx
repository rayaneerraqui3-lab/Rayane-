/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'framer-motion';
import { FINALE_INDEX, type SpeakerProfile } from './data/slidesData';
import { preloadPresentationAssets } from './data/slideIcons';
import { getSlideVideoConfig } from './data/videoChoreography';
import {
  HERO_INTRO_DURATION_MS,
  SPEAKER_DOCK_LEAD_MS,
  classifyTransition,
  clampStepIndex,
  formatSlideNumber,
  getActiveJourneyStation,
  getOverallProgressRatio,
  getPhaseAfterIntro,
  getSpeakerIdForStep,
  loadStoredProfiles,
  resolveNextAction,
  resolvePrevAction,
  saveStoredProfiles,
  type HandoverPhase,
  type SlideRevealPhase,
} from './utils/presentationEngine';
import { SlideHeader } from './components/SlideHeader';
import { SlideRenderer } from './components/SlideRenderer';
import { SlideVideoBackdrop } from './components/SlideVideoBackdrop';
import { SpeakerSpotlightInterlude } from './components/SpeakerSpotlightInterlude';
import { PlayerBar } from './components/PlayerBar';
import { ProfileEditorModal } from './components/ProfileEditorModal';
import { PrintDeckView } from './components/PrintDeckView';
import { TEXT_EASE } from './components/MotionPrimitives';
import type { StartupBrandKey } from './data/slideIcons';
import {
  deleteStartupVideo,
  loadAllStartupVideos,
  saveStartupVideo,
  type StartupVideoAssetMap,
  type StartupVideoChangeMap,
} from './utils/startupVideoDb';

export default function App() {
  const [profiles, setProfiles] = React.useState<SpeakerProfile[]>(() =>
    loadStoredProfiles(typeof window !== 'undefined' ? window.localStorage : null)
  );

  // Core presentation, video choreography & cinematic handover state
  const [activeStepIndex, setActiveStepIndex] = React.useState<number>(0);
  const [displayedSpeakerId, setDisplayedSpeakerId] = React.useState<number | null>(0);
  const [spotlightSpeakerId, setSpotlightSpeakerId] = React.useState<number | null>(null);
  const [handoverPhase, setHandoverPhase] = React.useState<HandoverPhase>('idle');
  const [slidePhase, setSlidePhase] = React.useState<SlideRevealPhase>('intro');
  const [showSlideStage, setShowSlideStage] = React.useState<boolean>(true);
  const [activeStation, setActiveStation] = React.useState<number>(0);
  const [ringPulseKey, setRingPulseKey] = React.useState<number>(0);

  // Slide 16 startup showcase substep (0..7) & video playback lifecycle per slide
  const [startupSubstep, setStartupSubstep] = React.useState<number>(0);
  const [videoEnded, setVideoEnded] = React.useState<boolean>(false);
  const [videoMissing, setVideoMissing] = React.useState<boolean>(false);
  const [importedVideos, setImportedVideos] = React.useState<StartupVideoAssetMap>({});
  const importedVideosRef = React.useRef<StartupVideoAssetMap>({});

  // UI overlays & fullscreen state
  const [isProfileModalOpen, setIsProfileModalOpen] = React.useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = React.useState<boolean>(false);

  const timersRef = React.useRef<number[]>([]);
  const targetStepRef = React.useRef<number>(0);

  const activeVideoConfig = React.useMemo(
    () => getSlideVideoConfig(activeStepIndex),
    [activeStepIndex]
  );

  const clearPendingTimers = React.useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  React.useEffect(() => {
    preloadPresentationAssets();

    let cancelled = false;
    loadAllStartupVideos().then((records) => {
      if (cancelled) return;
      const hydrated: StartupVideoAssetMap = {};
      for (const [brand, record] of Object.entries(records)) {
        if (!record) continue;
        const key = brand as StartupBrandKey;
        hydrated[key] = {
          brand: key,
          objectUrl: URL.createObjectURL(record.blob),
          fileName: record.fileName,
          size: record.size,
        };
      }
      importedVideosRef.current = hydrated;
      setImportedVideos(hydrated);
    });

    return () => {
      cancelled = true;
      clearPendingTimers();
      for (const asset of Object.values(importedVideosRef.current)) {
        if (asset?.objectUrl) {
          URL.revokeObjectURL(asset.objectUrl);
        }
      }
      importedVideosRef.current = {};
    };
  }, [clearPendingTimers]);

  // Reset per-slide video status & showcase substep whenever active slide changes
  React.useEffect(() => {
    setVideoEnded(false);
    setVideoMissing(false);
    setStartupSubstep(0);
  }, [activeStepIndex]);

  // Stage 1: Auto-transition each slide from 4s Hero Logo Opening -> video-prominent or docked
  React.useEffect(() => {
    if (!showSlideStage || slidePhase !== 'intro' || handoverPhase !== 'idle') {
      return;
    }
    const timerId = window.setTimeout(() => {
      setSlidePhase(getPhaseAfterIntro(activeStepIndex));
    }, HERO_INTRO_DURATION_MS);
    return () => window.clearTimeout(timerId);
  }, [activeStepIndex, showSlideStage, slidePhase, handoverPhase]);

  // Stage 2: Prominent Video lead-in timer -> smoothly docks content (or disappears immediately on Slides 07 & 13)
  React.useEffect(() => {
    if (!showSlideStage || slidePhase !== 'video-prominent' || handoverPhase !== 'idle') {
      return;
    }
    if (videoMissing || videoEnded || activeVideoConfig.prominentMs <= 0) {
      setSlidePhase('docked');
      return;
    }
    const timerId = window.setTimeout(() => {
      setSlidePhase('docked');
      if (
        activeVideoConfig.disappearAtMs !== null &&
        activeVideoConfig.disappearAtMs <= activeVideoConfig.prominentMs
      ) {
        setVideoEnded(true);
      }
    }, activeVideoConfig.prominentMs);
    return () => window.clearTimeout(timerId);
  }, [
    activeStepIndex,
    activeVideoConfig.disappearAtMs,
    activeVideoConfig.prominentMs,
    handoverPhase,
    showSlideStage,
    slidePhase,
    videoEnded,
    videoMissing,
  ]);

  // Stage 2b: Timed MODE B disappearance cutoff (e.g., Slide 07 at 3.5s, Slide 09 at 9s, Slide 13 at 8s, Slide 14 at 5s)
  React.useEffect(() => {
    if (
      !showSlideStage ||
      handoverPhase !== 'idle' ||
      slidePhase === 'intro' ||
      slidePhase === 'outro' ||
      videoEnded ||
      videoMissing ||
      activeVideoConfig.mode !== 'mode-b-disappear' ||
      activeVideoConfig.disappearAtMs === null
    ) {
      return;
    }

    const timerId = window.setTimeout(() => {
      setVideoEnded(true);
      setSlidePhase((prev) => (prev === 'video-prominent' ? 'docked' : prev));
    }, activeVideoConfig.disappearAtMs);

    return () => window.clearTimeout(timerId);
  }, [
    activeStepIndex,
    activeVideoConfig.disappearAtMs,
    activeVideoConfig.mode,
    handoverPhase,
    showSlideStage,
    slidePhase,
    videoEnded,
    videoMissing,
  ]);

  const scrollToTopSmooth = React.useCallback(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  // Cinematic Keynote Navigation Engine (same-speaker morph vs 4-step spotlight handover)
  const navigateToStep = React.useCallback(
    (rawTarget: number) => {
      const target = clampStepIndex(rawTarget);
      const current = targetStepRef.current;
      if (target === current && handoverPhase === 'idle') return;

      clearPendingTimers();
      targetStepRef.current = target;
      scrollToTopSmooth();

      const kind = classifyTransition(current, target);
      const targetSpeaker = getSpeakerIdForStep(target);
      const targetStation = getActiveJourneyStation(target);

      if (kind === 'none') {
        setHandoverPhase('idle');
        setSpotlightSpeakerId(null);
        setSlidePhase('intro');
        setShowSlideStage(true);
        setDisplayedSpeakerId(targetSpeaker);
        setActiveStation(targetStation);
        return;
      }

      if (kind === 'same-speaker') {
        setHandoverPhase('idle');
        setSpotlightSpeakerId(null);
        setDisplayedSpeakerId(targetSpeaker);
        setActiveStation(targetStation);
        setSlidePhase('intro');
        setShowSlideStage(true);
        setActiveStepIndex(target);
        setRingPulseKey((k) => k + 1);
        return;
      }

      if (kind === 'to-finale') {
        setHandoverPhase('step1-exit');
        setSpotlightSpeakerId(null);
        setShowSlideStage(false);

        const tDrop = window.setTimeout(() => {
          setDisplayedSpeakerId(null);
          setActiveStation(targetStation);
        }, 220);

        const tReveal = window.setTimeout(() => {
          setActiveStepIndex(FINALE_INDEX);
          setSlidePhase('intro');
          setShowSlideStage(true);
          setHandoverPhase('idle');
        }, 420);

        timersRef.current.push(tDrop, tReveal);
        return;
      }

      if (kind === 'from-finale') {
        setHandoverPhase('step1-exit');
        setShowSlideStage(false);

        const tSpotlight = window.setTimeout(() => {
          setHandoverPhase('step3-spotlight');
          setSpotlightSpeakerId(targetSpeaker);
          setActiveStation(targetStation);
        }, 250);

        const tDockSpeaker = window.setTimeout(() => {
          setHandoverPhase('step4-dock-reveal');
          setSpotlightSpeakerId(null);
          setDisplayedSpeakerId(targetSpeaker);
        }, 900);

        const tRevealIntro = window.setTimeout(() => {
          setActiveStepIndex(target);
          setSlidePhase('intro');
          setShowSlideStage(true);
          setHandoverPhase('idle');
        }, 900 + SPEAKER_DOCK_LEAD_MS);

        timersRef.current.push(tSpotlight, tDockSpeaker, tRevealIntro);
        return;
      }

      // 4-STEP CINEMATIC SPEAKER HANDOVER (SPOTLIGHT INTERLUDE)
      setHandoverPhase('step1-exit');
      setShowSlideStage(false);

      const tStep2Drop = window.setTimeout(() => {
        setHandoverPhase('step2-drop');
        setDisplayedSpeakerId(null);
        setActiveStation(targetStation);
      }, 250);

      const tStep3Spotlight = window.setTimeout(() => {
        setHandoverPhase('step3-spotlight');
        setSpotlightSpeakerId(targetSpeaker);
      }, 530);

      const tStep4DockSpeaker = window.setTimeout(() => {
        setHandoverPhase('step4-dock-reveal');
        setSpotlightSpeakerId(null);
        setDisplayedSpeakerId(targetSpeaker);
      }, 1180);

      const tStep4RevealIntro = window.setTimeout(() => {
        setActiveStepIndex(target);
        setSlidePhase('intro');
        setShowSlideStage(true);
        setHandoverPhase('idle');
      }, 1180 + SPEAKER_DOCK_LEAD_MS);

      timersRef.current.push(tStep2Drop, tStep3Spotlight, tStep4DockSpeaker, tStep4RevealIntro);
    },
    [clearPendingTimers, handoverPhase, scrollToTopSmooth]
  );

  const handleNext = React.useCallback(() => {
    const action = resolveNextAction(
      targetStepRef.current,
      slidePhase,
      showSlideStage,
      handoverPhase,
      startupSubstep
    );

    if (action.type === 'skip-intro') {
      setSlidePhase(action.nextPhase);
      return;
    }
    if (action.type === 'skip-video-prominent') {
      setSlidePhase('docked');
      if (
        activeVideoConfig.disappearAtMs !== null &&
        activeVideoConfig.disappearAtMs <= activeVideoConfig.prominentMs
      ) {
        setVideoEnded(true);
      }
      return;
    }
    if (action.type === 'set-startup-step') {
      setStartupSubstep(action.step);
      return;
    }
    if (action.type === 'enter-outro') {
      setSlidePhase('outro');
      return;
    }
    if (action.type === 'navigate') {
      navigateToStep(action.targetIndex);
    }
  }, [
    activeVideoConfig.disappearAtMs,
    activeVideoConfig.prominentMs,
    handoverPhase,
    navigateToStep,
    showSlideStage,
    slidePhase,
    startupSubstep,
  ]);

  const handlePrev = React.useCallback(() => {
    const action = resolvePrevAction(
      targetStepRef.current,
      slidePhase,
      showSlideStage,
      handoverPhase,
      startupSubstep
    );

    if (action.type === 'exit-outro') {
      setSlidePhase('docked');
      return;
    }
    if (action.type === 'set-startup-step') {
      setStartupSubstep(action.step);
      return;
    }
    if (action.type === 'navigate') {
      navigateToStep(action.targetIndex);
    }
  }, [handoverPhase, navigateToStep, showSlideStage, slidePhase, startupSubstep]);

  const handleEnterOutro = React.useCallback(() => {
    setSlidePhase('outro');
  }, []);

  const handleExitOutro = React.useCallback(() => {
    setSlidePhase('docked');
  }, []);

  const handleReplay = React.useCallback(() => {
    navigateToStep(0);
  }, [navigateToStep]);

  const handleVideoEnded = React.useCallback(() => {
    setVideoEnded(true);
    setSlidePhase((prev) => (prev === 'video-prominent' ? 'docked' : prev));
  }, []);

  const handleVideoMissing = React.useCallback(() => {
    setVideoMissing(true);
    setSlidePhase((prev) => (prev === 'video-prominent' ? 'docked' : prev));
  }, []);

  const handleToggleFullscreen = React.useCallback(() => {
    if (typeof document === 'undefined') return;
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {
        // Ignore if blocked by iframe sandbox
      });
    } else {
      document.exitFullscreen?.().catch(() => {
        // Ignore
      });
    }
  }, []);

  React.useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  // Keyboard shortcuts:
  // - Space / ArrowLeft: Next (always skips any timed intro/prominent video wait)
  // - ArrowRight: Skips any active timed wait ('intro' or 'video-prominent'), otherwise Previous
  // - Backspace: Previous | F: Fullscreen | Shift+E: Stealth Profile Editor
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isProfileModalOpen) {
        if (e.key === 'Escape') {
          setIsProfileModalOpen(false);
        }
        return;
      }

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.shiftKey && (e.key === 'E' || e.key === 'e' || e.code === 'KeyE')) {
        e.preventDefault();
        setIsProfileModalOpen((open) => !open);
        return;
      }

      if (e.code === 'Space' || e.key === 'ArrowLeft') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (
          showSlideStage &&
          handoverPhase === 'idle' &&
          (slidePhase === 'intro' || slidePhase === 'video-prominent')
        ) {
          handleNext();
        } else {
          handlePrev();
        }
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        handleToggleFullscreen();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    handleNext,
    handlePrev,
    handleToggleFullscreen,
    handoverPhase,
    isProfileModalOpen,
    showSlideStage,
    slidePhase,
  ]);

  const handleOpenProfiles = React.useCallback(() => {
    setIsProfileModalOpen(true);
  }, []);

  const handleCloseProfiles = React.useCallback(() => {
    setIsProfileModalOpen(false);
  }, []);

  const handleSaveProfiles = React.useCallback(
    async (updated: SpeakerProfile[], videoChanges: StartupVideoChangeMap) => {
      setProfiles(updated);
      saveStoredProfiles(typeof window !== 'undefined' ? window.localStorage : null, updated);

      const entries = Object.entries(videoChanges) as [
        StartupBrandKey,
        StartupVideoChangeMap[StartupBrandKey],
      ][];

      if (entries.length === 0) return;

      const nextMap: StartupVideoAssetMap = { ...importedVideosRef.current };

      for (const [brand, change] of entries) {
        if (!change) continue;

        if (change.action === 'set') {
          const record = await saveStartupVideo(brand, change.file);
          const previousUrl = nextMap[brand]?.objectUrl;
          const nextUrl = URL.createObjectURL(record.blob);
          nextMap[brand] = {
            brand,
            objectUrl: nextUrl,
            fileName: record.fileName,
            size: record.size,
          };
          if (previousUrl) {
            URL.revokeObjectURL(previousUrl);
          }
        } else if (change.action === 'delete') {
          await deleteStartupVideo(brand);
          const previousUrl = nextMap[brand]?.objectUrl;
          delete nextMap[brand];
          if (previousUrl) {
            URL.revokeObjectURL(previousUrl);
          }
        }
      }

      importedVideosRef.current = nextMap;
      setImportedVideos(nextMap);
    },
    []
  );

  const handlePrint = React.useCallback(() => {
    window.print();
  }, []);

  const formattedSlide = formatSlideNumber(activeStepIndex);
  const overallProgressRatio = getOverallProgressRatio(activeStepIndex);
  const spotlightProfile =
    handoverPhase === 'step3-spotlight' && spotlightSpeakerId !== null
      ? profiles[spotlightSpeakerId] ?? profiles[0]
      : null;

  const isBackdropVideoActive =
    showSlideStage &&
    handoverPhase === 'idle' &&
    (activeVideoConfig.mode === 'mode-a-loop' ||
      activeVideoConfig.mode === 'mode-b-disappear') &&
    Boolean(activeVideoConfig.filename) &&
    (slidePhase === 'video-prominent' || slidePhase === 'docked') &&
    !videoEnded &&
    !videoMissing;

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir="rtl"
        className="relative flex min-h-screen w-full flex-col text-[#111827] selection:bg-[#1F242D] selection:text-white"
        data-slide-index={activeStepIndex}
        data-handover-phase={handoverPhase}
        data-slide-phase={slidePhase}
        data-startup-substep={startupSubstep}
        data-video-mode={activeVideoConfig.mode}
      >
        {/* Full-bleed Harmonized Ambient Backdrop + MODE A / MODE B Video Stage */}
        <SlideVideoBackdrop
          slideIndex={activeStepIndex}
          config={activeVideoConfig}
          phase={slidePhase}
          videoEnded={videoEnded}
          videoMissing={videoMissing}
          isActive={showSlideStage && handoverPhase === 'idle'}
          onVideoEnded={handleVideoEnded}
          onVideoMissing={handleVideoMissing}
        />

        <LayoutGroup id="pie-classic-executive-stage">
          <div className="relative z-10 flex min-h-screen flex-1 flex-col pb-28 print:hidden">
            <SlideHeader
              profiles={profiles}
              displayedSpeakerId={displayedSpeakerId}
              handoverPhase={handoverPhase}
              activeStation={activeStation}
              formattedSlide={formattedSlide}
              overallProgressRatio={overallProgressRatio}
              ringPulseKey={ringPulseKey}
              onJumpToChapter={navigateToStep}
            />

            <main className="flex flex-1 flex-col justify-center py-2 md:py-4">
              {spotlightProfile ? (
                <SpeakerSpotlightInterlude profile={spotlightProfile} />
              ) : (
                <AnimatePresence mode="wait">
                  {showSlideStage && (
                    <motion.div
                      key={`slide-wrapper-${activeStepIndex}`}
                      initial={{ opacity: 1 }}
                      animate={{ opacity: 1 }}
                      exit={{
                        opacity: 0,
                        x: -28,
                        scale: 0.99,
                        transition: { duration: 0.22, ease: TEXT_EASE },
                      }}
                      className="gpu-layer flex w-full flex-1 flex-col justify-center"
                    >
                      <SlideRenderer
                        activeStepIndex={activeStepIndex}
                        phase={slidePhase}
                        profiles={profiles}
                        startupSubstep={startupSubstep}
                        importedVideos={importedVideos}
                        isVideoActive={isBackdropVideoActive}
                        onSelectStartupSubstep={setStartupSubstep}
                        onAdvanceNext={handleNext}
                        onEnterOutro={handleEnterOutro}
                        onExitOutro={handleExitOutro}
                        onReplay={handleReplay}
                        onJumpToSlide={navigateToStep}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </main>

            <PlayerBar
              activeStepIndex={activeStepIndex}
              slidePhase={slidePhase}
              startupSubstep={startupSubstep}
              formattedSlide={formattedSlide}
              isFullscreen={isFullscreen}
              onPrev={handlePrev}
              onNext={handleNext}
              onJumpToChapter={navigateToStep}
              onOpenProfiles={handleOpenProfiles}
              onPrint={handlePrint}
              onToggleFullscreen={handleToggleFullscreen}
            />
          </div>
        </LayoutGroup>

        {/* Presenter Profile & Video Import Editor Modal */}
        <ProfileEditorModal
          isOpen={isProfileModalOpen}
          profiles={profiles}
          importedVideos={importedVideos}
          onClose={handleCloseProfiles}
          onSave={handleSaveProfiles}
        />

        {/* Clean Printable 19-Slide Deck (@media print) */}
        <PrintDeckView profiles={profiles} />
      </div>
    </MotionConfig>
  );
}
