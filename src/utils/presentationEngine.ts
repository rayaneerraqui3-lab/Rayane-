import {
  CHAPTERS,
  DEFAULT_SPEAKER_PROFILES,
  FINALE_INDEX,
  SLIDES_META,
  STARTUP_SHOWCASE_INDEX,
  TOTAL_STEPS,
  type ChapterDefinition,
  type SpeakerProfile,
} from '../data/slidesData';
import {
  getSlideVideoConfig,
  STARTUP_SHOWCASE_TOTAL_SUBSTEPS,
} from '../data/videoChoreography';

export type TransitionKind = 'none' | 'same-speaker' | 'handover' | 'to-finale' | 'from-finale';

export type HandoverPhase =
  | 'idle'
  | 'step1-exit'
  | 'step2-drop'
  | 'step3-spotlight'
  | 'step4-dock-reveal';

export type SlideRevealPhase = 'intro' | 'video-prominent' | 'docked' | 'outro';

export const HERO_INTRO_DURATION_MS = 4000;
export const SPEAKER_DOCK_LEAD_MS = 320;

export type NextActionResult =
  | { type: 'skip-intro'; nextPhase: 'video-prominent' | 'docked' }
  | { type: 'skip-video-prominent' }
  | { type: 'set-startup-step'; step: number }
  | { type: 'enter-outro' }
  | { type: 'navigate'; targetIndex: number }
  | { type: 'none' };

export type PrevActionResult =
  | { type: 'exit-outro' }
  | { type: 'set-startup-step'; step: number }
  | { type: 'navigate'; targetIndex: number }
  | { type: 'none' };

export const PROFILES_STORAGE_KEY = 'pie_presentation_speaker_profiles_v2';

export function clampStepIndex(index: number): number {
  if (!Number.isFinite(index)) return 0;
  return Math.max(0, Math.min(TOTAL_STEPS - 1, Math.trunc(index)));
}

export function isFinaleStep(index: number): boolean {
  return clampStepIndex(index) === FINALE_INDEX;
}

export function getSpeakerIdForStep(index: number): number | null {
  const safe = clampStepIndex(index);
  return SLIDES_META[safe].speakerId;
}

export function getChapterForStep(index: number): ChapterDefinition {
  const safe = clampStepIndex(index);
  const meta = SLIDES_META[safe];
  return CHAPTERS[meta.chapterId] ?? CHAPTERS[0];
}

export function classifyTransition(fromIndex: number, toIndex: number): TransitionKind {
  const from = clampStepIndex(fromIndex);
  const to = clampStepIndex(toIndex);
  if (from === to) return 'none';

  const fromSpeaker = getSpeakerIdForStep(from);
  const toSpeaker = getSpeakerIdForStep(to);

  if (fromSpeaker === toSpeaker) {
    return 'same-speaker';
  }
  if (toSpeaker === null) {
    return 'to-finale';
  }
  if (fromSpeaker === null) {
    return 'from-finale';
  }
  return 'handover';
}

export function getNextStepIndex(currentIndex: number): number {
  return clampStepIndex(currentIndex + 1);
}

export function getPrevStepIndex(currentIndex: number): number {
  return clampStepIndex(currentIndex - 1);
}

export function getPhaseAfterIntro(stepIndex: number): 'video-prominent' | 'docked' {
  const cfg = getSlideVideoConfig(stepIndex);
  if (cfg.filename && cfg.prominentMs > 0 && (cfg.mode === 'mode-a-loop' || cfg.mode === 'mode-b-disappear')) {
    return 'video-prominent';
  }
  return 'docked';
}

export function resolveNextAction(
  currentIndex: number,
  slidePhase: SlideRevealPhase,
  isStageVisible: boolean,
  handoverPhase: HandoverPhase,
  startupSubstep = 0
): NextActionResult {
  const safe = clampStepIndex(currentIndex);

  if (isStageVisible && handoverPhase === 'idle') {
    if (slidePhase === 'intro') {
      return { type: 'skip-intro', nextPhase: getPhaseAfterIntro(safe) };
    }
    if (slidePhase === 'video-prominent') {
      return { type: 'skip-video-prominent' };
    }
    if (safe === STARTUP_SHOWCASE_INDEX && slidePhase === 'docked') {
      if (startupSubstep < STARTUP_SHOWCASE_TOTAL_SUBSTEPS - 1) {
        return { type: 'set-startup-step', step: startupSubstep + 1 };
      }
      return { type: 'navigate', targetIndex: getNextStepIndex(safe) };
    }
    if (safe === FINALE_INDEX && slidePhase === 'docked') {
      return { type: 'enter-outro' };
    }
    if (safe === FINALE_INDEX && slidePhase === 'outro') {
      return { type: 'none' };
    }
  }

  if (safe >= FINALE_INDEX) {
    return { type: 'none' };
  }
  return { type: 'navigate', targetIndex: getNextStepIndex(safe) };
}

export function resolvePrevAction(
  currentIndex: number,
  slidePhase: SlideRevealPhase,
  isStageVisible: boolean,
  handoverPhase: HandoverPhase,
  startupSubstep = 0
): PrevActionResult {
  const safe = clampStepIndex(currentIndex);

  if (isStageVisible && handoverPhase === 'idle') {
    if (safe === FINALE_INDEX && slidePhase === 'outro') {
      return { type: 'exit-outro' };
    }
    if (safe === STARTUP_SHOWCASE_INDEX && slidePhase === 'docked' && startupSubstep > 0) {
      return { type: 'set-startup-step', step: startupSubstep - 1 };
    }
  }

  if (safe <= 0) {
    return { type: 'none' };
  }
  return { type: 'navigate', targetIndex: getPrevStepIndex(safe) };
}

export function formatSlideNumber(stepIndex: number): string {
  const safe = clampStepIndex(stepIndex);
  return String(safe + 1).padStart(2, '0');
}

export function getOverallProgressRatio(stepIndex: number): number {
  const safe = clampStepIndex(stepIndex);
  return (safe + 1) / TOTAL_STEPS;
}

export function getChapterFillRatio(chapter: ChapterDefinition, activeStepIndex: number): number {
  const safe = clampStepIndex(activeStepIndex);
  if (safe < chapter.startIndex) return 0;
  if (safe > chapter.endIndex) return 1;
  const totalInChapter = chapter.endIndex - chapter.startIndex + 1;
  const completedInChapter = safe - chapter.startIndex + 1;
  return completedInChapter / totalInChapter;
}

export function getActiveJourneyStation(stepIndex: number): number {
  const safe = clampStepIndex(stepIndex);
  return SLIDES_META[safe].chapterId;
}

export function sanitizeSpeakerProfiles(raw: unknown): SpeakerProfile[] {
  if (!Array.isArray(raw)) {
    return DEFAULT_SPEAKER_PROFILES.map((p) => ({ ...p }));
  }

  return DEFAULT_SPEAKER_PROFILES.map((def) => {
    const match = raw.find(
      (item): item is Partial<SpeakerProfile> =>
        typeof item === 'object' && item !== null && (item as Partial<SpeakerProfile>).id === def.id
    );

    if (!match) {
      return { ...def };
    }

    const rawName =
      typeof match.name === 'string' && match.name.trim().length > 0
        ? match.name.trim().slice(0, 60)
        : def.name;
    // Automatically migrate the earlier typo "تميمة" -> "أميمة" for Speaker 3
    const name = def.id === 3 && rawName === 'تميمة' ? 'أميمة' : rawName;

    const rawRole =
      typeof match.role === 'string' && match.role.trim().length > 0
        ? match.role.trim().slice(0, 80)
        : def.role;
    // Automatically upgrade legacy default Profile 0 role to "المقدمة والخاتمة"
    const role = def.id === 0 && rawRole === 'المقدمة وخريطة الرحلة' ? def.role : rawRole;

    const avatarUrl =
      typeof match.avatarUrl === 'string' &&
      (match.avatarUrl.startsWith('data:image/') || match.avatarUrl.startsWith('http'))
        ? match.avatarUrl
        : null;

    const initials = name.trim().charAt(0) || def.initials;

    return {
      ...def,
      name,
      role,
      initials,
      avatarUrl,
    };
  });
}

export function loadStoredProfiles(storage: Pick<Storage, 'getItem'> | null): SpeakerProfile[] {
  if (!storage) return DEFAULT_SPEAKER_PROFILES.map((p) => ({ ...p }));
  try {
    const raw = storage.getItem(PROFILES_STORAGE_KEY);
    if (!raw) return DEFAULT_SPEAKER_PROFILES.map((p) => ({ ...p }));
    const parsed: unknown = JSON.parse(raw);
    return sanitizeSpeakerProfiles(parsed);
  } catch {
    return DEFAULT_SPEAKER_PROFILES.map((p) => ({ ...p }));
  }
}

export function saveStoredProfiles(
  storage: Pick<Storage, 'setItem'> | null,
  profiles: SpeakerProfile[]
): boolean {
  if (!storage) return false;
  try {
    const sanitized = sanitizeSpeakerProfiles(profiles);
    storage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(sanitized));
    return true;
  } catch {
    return false;
  }
}
