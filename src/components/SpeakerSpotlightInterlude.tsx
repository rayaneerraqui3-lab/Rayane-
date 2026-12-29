import React from 'react';
import { motion } from 'framer-motion';
import type { SpeakerProfile } from '../data/slidesData';
import { ClassicRule, HANDOVER_SPRING, SpeakerAvatar, TEXT_EASE } from './MotionPrimitives';

interface SpeakerSpotlightInterludeProps {
  profile: SpeakerProfile;
}

export const SpeakerSpotlightInterlude: React.FC<SpeakerSpotlightInterludeProps> = React.memo(({
  profile,
}) => {
  return (
    <div
      className="mx-auto flex w-full max-w-[680px] flex-1 items-center justify-center px-6 py-10"
      data-testid="speaker-spotlight-interlude"
    >
      <div className="relative flex items-center justify-center">
        {/* Expanding subtle platinum silver halo ring */}
        <motion.span
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1.3, opacity: [0, 0.5, 0] }}
          transition={{ duration: 0.78, ease: TEXT_EASE }}
          className="gpu-layer pointer-events-none absolute inset-0 rounded-[28px] border border-[#D1D5DB]"
          aria-hidden="true"
        />

        <motion.div
          layoutId="active-speaker-profile"
          initial={{ scale: 0.9, opacity: 0, y: 22 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={HANDOVER_SPRING}
          className="gpu-layer editorial-card-shadow relative z-10 flex min-w-[300px] flex-col items-center rounded-[24px] border border-[#E2E5EB] bg-white px-10 py-9 text-center sm:min-w-[380px]"
        >
          <span className="mb-5 inline-flex items-center rounded-full bg-[#ECEEF2] px-4 py-1 text-xs font-extrabold text-[#374151]">
            {profile.sessionLabel}
          </span>

          <div className="relative">
            <motion.span
              initial={{ scale: 0.9, opacity: 0.6 }}
              animate={{ scale: 1.42, opacity: 0 }}
              transition={{ duration: 0.7, ease: TEXT_EASE }}
              className="gpu-layer pointer-events-none absolute inset-0 rounded-full border border-[#9CA3AF]"
              aria-hidden="true"
            />
            <SpeakerAvatar profile={profile} size="xl" />
          </div>

          <h2 className="mt-5 text-3xl font-black text-[#111827]">{profile.name}</h2>

          <ClassicRule centered className="my-3.5" />

          <p className="text-sm font-bold text-[#6B7280]">{profile.role}</p>
        </motion.div>
      </div>
    </div>
  );
});
