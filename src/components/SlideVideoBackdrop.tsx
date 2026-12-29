import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  getAmbientToneClass,
  resolveVideoUrl,
  type SlideVideoConfig,
} from '../data/videoChoreography';
import type { SlideRevealPhase } from '../utils/presentationEngine';

const CROSSFADE_EASE = [0.22, 1, 0.36, 1] as const;

interface SlideVideoBackdropProps {
  slideIndex: number;
  config: SlideVideoConfig;
  phase: SlideRevealPhase;
  videoEnded: boolean;
  videoMissing: boolean;
  isActive: boolean;
  onVideoEnded: () => void;
  onVideoMissing: () => void;
}

/**
 * Full-bleed harmonized ambient background + GPU-composited slide video engine.
 * - Always renders a soft, eye-comfortable, color-harmonized ambient canvas underneath.
 * - MODE A ('mode-a-loop'): loops infinitely until Next, dimming smoothly behind floating PNG-style content.
 * - MODE B ('mode-b-disappear'): fades out smoothly (0.9s) and unmounts completely into the ambient canvas
 *   when finished (onEnded or disappearAtMs).
 * - Strictly sets autoPlay, playsInline, controls={false}, and explicit volume cleanup on unmount.
 */
export const SlideVideoBackdrop: React.FC<SlideVideoBackdropProps> = React.memo(
  ({
    slideIndex,
    config,
    phase,
    videoEnded,
    videoMissing,
    isActive,
    onVideoEnded,
    onVideoMissing,
  }) => {
    const videoRef = useRef<HTMLVideoElement | null>(null);

    const isStandardVideoMode =
      config.mode === 'mode-a-loop' || config.mode === 'mode-b-disappear';

    const shouldPlayVideo =
      isActive &&
      isStandardVideoMode &&
      Boolean(config.filename) &&
      (phase === 'video-prominent' || phase === 'docked') &&
      !videoEnded &&
      !videoMissing;

    const isProminent = phase === 'video-prominent';

    // Apply exact audio volume & mute rules and guarantee instant audio stop on unmount/change
    useEffect(() => {
      const el = videoRef.current;
      if (!el || !shouldPlayVideo) return;

      el.muted = config.muted;
      el.volume = config.muted ? 0 : Math.max(0, Math.min(1, config.volume));

      const playPromise = el.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // If browser blocks unmuted autoplay (e.g., Slide 06 soft audio 0.12), fall back to muted playback
          if (!el.muted) {
            el.muted = true;
            el.play().catch(() => {
              // Ignore if media cannot autoplay in headless mode
            });
          }
        });
      }

      return () => {
        try {
          el.pause();
          el.muted = true;
          el.currentTime = 0;
        } catch {
          // Ignore media teardown errors
        }
      };
    }, [shouldPlayVideo, config.filename, config.muted, config.volume, slideIndex]);

    const ambientToneClass = getAmbientToneClass(config.ambientTone);
    const targetVideoOpacity = isProminent
      ? 0.94
      : config.mode === 'mode-a-loop'
        ? 0.25
        : 0.23;

    return (
      <div
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden print:hidden"
        aria-hidden="true"
        data-ambient-tone={config.ambientTone}
        data-video-active={shouldPlayVideo ? 'true' : 'false'}
      >
        {/* Harmonized eye-comfortable ambient backdrop (cross-fades seamlessly per slide) */}
        <motion.div
          key={`ambient-${config.ambientTone}`}
          initial={{ opacity: 0.6 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: CROSSFADE_EASE }}
          className={`absolute inset-0 gpu-layer ${ambientToneClass}`}
        />

        {/* Video layer with 0.9s smooth fade-out & complete unmount when finished (MODE B) */}
        <AnimatePresence>
          {shouldPlayVideo && config.filename && (
            <motion.div
              key={`video-slide-${slideIndex}-${config.filename}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: targetVideoOpacity }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: CROSSFADE_EASE }}
              className="absolute inset-0 gpu-layer"
            >
              <video
                ref={videoRef}
                src={resolveVideoUrl(config.filename)}
                autoPlay
                playsInline
                controls={false}
                muted={config.muted}
                loop={config.loop}
                preload="auto"
                onEnded={() => {
                  if (!config.loop && config.disappearOnEnded) {
                    onVideoEnded();
                  }
                }}
                onError={() => {
                  onVideoMissing();
                }}
                className="w-full h-full object-cover gpu-layer"
                data-slide-video={config.filename}
                data-video-mode={config.mode}
              />

              {/* Subtle readability veil: almost clear during prominent phase, soft frosted white/grey when docked */}
              <motion.div
                initial={false}
                animate={{ opacity: isProminent ? 0.14 : config.mode === 'mode-a-loop' ? 0.64 : 0.72 }}
                transition={{ duration: 0.7, ease: CROSSFADE_EASE }}
                className="absolute inset-0 bg-gradient-to-b from-[#F8F9FA]/85 via-[#F4F5F7]/75 to-[#ECEEF2]/85 gpu-layer"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

SlideVideoBackdrop.displayName = 'SlideVideoBackdrop';
