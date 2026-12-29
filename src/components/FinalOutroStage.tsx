import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { VERBATIM_CONTENT, type SpeakerProfile } from '../data/slidesData';
import { OUTRO_VIDEO_FILENAME, resolveVideoUrl } from '../data/videoChoreography';
import {
  ClassicRule,
  SlideSectionIcon,
  SpeakerAvatar,
  TEXT_EASE,
} from './MotionPrimitives';

const CURTAIN_EASE = [0.22, 1, 0.36, 1] as const;

interface FinalOutroStageProps {
  presenterProfile?: SpeakerProfile;
  onReplay: () => void;
  onExitOutro: () => void;
}

/**
 * Slide 19 Click-Triggered Final Outro Screen:
 * Triggered ONLY when the presenter clicks Next one final time on Slide 19 (Conclusion).
 * Plays 19.mp4 (12s, Muted, autoPlay, playsInline, controls={false}) full-bleed,
 * then cross-fades cleanly into the harmonized closing curtain (or shows the curtain
 * immediately if 19.mp4 is not yet present on disk).
 */
export const FinalOutroStage: React.FC<FinalOutroStageProps> = React.memo(
  ({ presenterProfile, onReplay, onExitOutro }) => {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [videoDone, setVideoDone] = useState(false);

    useEffect(() => {
      const el = videoRef.current;
      if (!el || videoDone) return;

      el.muted = true;
      el.volume = 0;

      const playPromise = el.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Ignore autoplay restrictions in headless runs
        });
      }

      return () => {
        try {
          el.pause();
          el.currentTime = 0;
        } catch {
          // Ignore teardown errors
        }
      };
    }, [videoDone]);

    return (
      <div
        className="mx-auto flex w-full max-w-[1320px] flex-1 items-center justify-center px-4 py-2 md:px-8"
        data-testid="slide-19-outro"
      >
        <motion.section
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: CURTAIN_EASE }}
          className="gpu-layer ambient-tone-graphite-veil relative flex min-h-[500px] w-full flex-col items-center justify-center overflow-hidden rounded-[22px] border border-[#374151]/50 shadow-[0_24px_56px_-18px_rgba(17,24,39,0.45)] md:min-h-[560px]"
        >
          {/* Full-bleed Muted 19.mp4 Outro Video (fades out cleanly into harmonized closing curtain) */}
          <AnimatePresence>
            {!videoDone && (
              <motion.div
                key="outro-video-layer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: CURTAIN_EASE }}
                className="absolute inset-0 z-20 bg-[#14171D] gpu-layer"
              >
                <video
                  ref={videoRef}
                  src={resolveVideoUrl(OUTRO_VIDEO_FILENAME)}
                  autoPlay
                  playsInline
                  controls={false}
                  muted
                  loop={false}
                  preload="auto"
                  onEnded={() => setVideoDone(true)}
                  onError={() => setVideoDone(true)}
                  className="h-full w-full object-cover gpu-layer"
                  data-testid="outro-video-player"
                />

                {/* Subtle bottom-left skip/reveal trigger during video playback */}
                <button
                  type="button"
                  onClick={() => setVideoDone(true)}
                  className="absolute bottom-5 left-5 z-30 rounded-full border border-white/20 bg-[#111827]/65 px-4 py-1.5 text-xs font-bold text-[#E5E7EB] backdrop-blur-sm transition-colors hover:bg-[#111827]/85"
                >
                  تخطي الختام
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Harmonized Graphite Closing Curtain (revealed cleanly when 19.mp4 finishes or is missing) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: videoDone ? 1 : 0.15, y: videoDone ? 0 : 10 }}
            transition={{ duration: 0.75, ease: TEXT_EASE }}
            className="gpu-layer relative z-10 flex max-w-2xl flex-col items-center gap-5 px-8 py-12 text-center text-white"
            data-testid="outro-closing-curtain"
          >
            <SlideSectionIcon iconKey="slide17" size="md" />

            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-extrabold text-[#D1D5DB]">
              {VERBATIM_CONTENT.finale.badge}
            </span>

            <h1 className="text-balance text-3xl font-black tracking-tight text-white md:text-5xl">
              {VERBATIM_CONTENT.finale.closingTitle}
            </h1>

            <p className="text-base font-bold text-[#D1D5DB] md:text-xl">
              {VERBATIM_CONTENT.finale.closingSubtitle}
            </p>

            <ClassicRule dark centered className="max-w-xs" />

            <blockquote className="text-balance text-lg font-extrabold leading-relaxed text-[#E5E7EB] md:text-xl">
              {VERBATIM_CONTENT.finale.summaryQuote}
            </blockquote>

            {presenterProfile && (
              <div className="flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.07] py-1.5 pr-2 pl-4">
                <SpeakerAvatar profile={presenterProfile} size="xs" inverted />
                <span className="text-xs font-extrabold text-white">
                  {presenterProfile.name} — {VERBATIM_CONTENT.finale.presenterLabel}
                </span>
              </div>
            )}

            <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
              <motion.button
                type="button"
                onClick={onReplay}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                data-testid="outro-replay-button"
                className="inline-flex items-center gap-2 rounded-[12px] bg-white px-5 py-2.5 text-sm font-extrabold text-[#111827] shadow-xs transition-colors hover:bg-[#ECEEF2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{VERBATIM_CONTENT.finale.replayLabel}</span>
              </motion.button>

              <button
                type="button"
                onClick={onExitOutro}
                data-testid="outro-back-button"
                className="inline-flex items-center gap-2 rounded-[12px] border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-bold text-[#E5E7EB] transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                <span>العودة للخاتمة</span>
              </button>
            </div>
          </motion.div>
        </motion.section>
      </div>
    );
  }
);

FinalOutroStage.displayName = 'FinalOutroStage';
