import type { StartupBrandKey } from './slideIcons';

export type VideoMode = 'none' | 'mode-a-loop' | 'mode-b-disappear' | 'showcase' | 'outro-click';

export type AmbientTone = 'pearl' | 'cool-slate' | 'warm-stone' | 'silver-mist' | 'graphite-veil';

export interface SlideVideoConfig {
  slideNumber: number;
  mode: VideoMode;
  filename: string | null;
  durationSec: number;
  muted: boolean;
  volume: number;
  loop: boolean;
  /** Time (ms) the video plays prominently before content reveals (0 = immediate dimmed background) */
  prominentMs: number;
  /** Optional hard cutoff (ms) when a MODE B video must completely disappear into ambient background */
  disappearAtMs: number | null;
  /** Whether MODE B video disappears cleanly on onEnded */
  disappearOnEnded: boolean;
  /** Whether content floats over the active video in transparent PNG-like style (no opaque white box) */
  floatingContent: boolean;
  /** Harmonized ambient background tone revealed when video disappears or is absent */
  ambientTone: AmbientTone;
}

export interface StartupShowcaseItem {
  brand: StartupBrandKey;
  videoFilename: string;
  description: string;
}

const BASE_URL =
  typeof import.meta !== 'undefined' &&
  import.meta.env &&
  typeof import.meta.env.BASE_URL === 'string'
    ? import.meta.env.BASE_URL
    : './';

export function resolveVideoUrl(filename: string): string {
  const normalizedBase = BASE_URL.endsWith('/') ? BASE_URL : `${BASE_URL}/`;
  return `${normalizedBase}assets/videos/${filename}`;
}

/**
 * Exact sequential order for Slide 16 Moroccan Startups Ad Showcase:
 * MIRATTI -> CITRON -> ANOU -> AMAZ (Full Audio, volume = 1.0, click-triggered)
 */
export const STARTUP_SHOWCASE_ORDER: readonly StartupShowcaseItem[] = [
  {
    brand: 'MIRATTI',
    videoFilename: 'miratti.mp4',
    description: 'صناعة حقائب أنيقة للحواسيب.',
  },
  {
    brand: 'CITRON',
    videoFilename: 'citron.mp4',
    description: 'توفير علب عملية لنقل الوجبات.',
  },
  {
    brand: 'ANOU',
    videoFilename: 'anou.mp4',
    description: 'مساعدة الحرفيين المغاربة على بيع منتجاتهم.',
  },
  {
    brand: 'AMAZ',
    videoFilename: 'amaz.mp4',
    description: 'تقديم أحذية مريحة بلمسة مغربية.',
  },
] as const;

export const STARTUP_SHOWCASE_TOTAL_SUBSTEPS = STARTUP_SHOWCASE_ORDER.length * 2; // 8 sub-steps: card0, vid0, ..., card3, vid3

export const OUTRO_VIDEO_FILENAME = '19.mp4';
export const OUTRO_VIDEO_DURATION_SEC = 12;

/**
 * Exact 19-slide video choreography mapping matching user specification:
 * - 01, 04: NO VIDEO
 * - 02, 03, 05: Prominent lead -> dims into background while content reveals -> disappears onEnded
 * - 06, 08, 10, 12: MODE A (Persistent Infinite Loop + floating PNG-like content; 06 has soft audio 0.12)
 * - 07, 09, 11, 13, 14, 15, 17, 18: MODE B (Play & Disappear Completely into harmonized ambient background)
 * - 16: Sequential Click-Triggered Ad Showcase (MIRATTI -> CITRON -> ANOU -> AMAZ, volume 1.0)
 * - 19: Click-Triggered Final Outro Screen (19.mp4, 12s, Muted)
 */
export const SLIDE_VIDEO_MAP: Record<number, SlideVideoConfig> = {
  1: {
    slideNumber: 1,
    mode: 'none',
    filename: null,
    durationSec: 0,
    muted: true,
    volume: 0,
    loop: false,
    prominentMs: 0,
    disappearAtMs: null,
    disappearOnEnded: false,
    floatingContent: false,
    ambientTone: 'pearl',
  },
  2: {
    slideNumber: 2,
    mode: 'mode-b-disappear',
    filename: '02.mp4',
    durationSec: 11,
    muted: true,
    volume: 0,
    loop: false,
    prominentMs: 4000,
    disappearAtMs: null,
    disappearOnEnded: true,
    floatingContent: false,
    ambientTone: 'cool-slate',
  },
  3: {
    slideNumber: 3,
    mode: 'mode-b-disappear',
    filename: '03.mp4',
    durationSec: 12,
    muted: true,
    volume: 0,
    loop: false,
    prominentMs: 10000,
    disappearAtMs: null,
    disappearOnEnded: true,
    floatingContent: false,
    ambientTone: 'pearl',
  },
  4: {
    slideNumber: 4,
    mode: 'none',
    filename: null,
    durationSec: 0,
    muted: true,
    volume: 0,
    loop: false,
    prominentMs: 0,
    disappearAtMs: null,
    disappearOnEnded: false,
    floatingContent: false,
    ambientTone: 'warm-stone',
  },
  5: {
    slideNumber: 5,
    mode: 'mode-b-disappear',
    filename: '05.mp4',
    durationSec: 9,
    muted: true,
    volume: 0,
    loop: false,
    prominentMs: 3500,
    disappearAtMs: null,
    disappearOnEnded: true,
    floatingContent: false,
    ambientTone: 'silver-mist',
  },
  6: {
    slideNumber: 6,
    mode: 'mode-a-loop',
    filename: '06.mp4',
    durationSec: 58,
    muted: false,
    volume: 0.12,
    loop: true,
    prominentMs: 0,
    disappearAtMs: null,
    disappearOnEnded: false,
    floatingContent: true,
    ambientTone: 'cool-slate',
  },
  7: {
    slideNumber: 7,
    mode: 'mode-b-disappear',
    filename: '07.mp4',
    durationSec: 15,
    muted: true,
    volume: 0,
    loop: false,
    prominentMs: 3500,
    disappearAtMs: 3500,
    disappearOnEnded: true,
    floatingContent: false,
    ambientTone: 'warm-stone',
  },
  8: {
    slideNumber: 8,
    mode: 'mode-a-loop',
    filename: '08.mp4',
    durationSec: 12,
    muted: true,
    volume: 0,
    loop: true,
    prominentMs: 3000,
    disappearAtMs: null,
    disappearOnEnded: false,
    floatingContent: true,
    ambientTone: 'silver-mist',
  },
  9: {
    slideNumber: 9,
    mode: 'mode-b-disappear',
    filename: '09.mp4',
    durationSec: 11,
    muted: true,
    volume: 0,
    loop: false,
    prominentMs: 4500,
    disappearAtMs: 9000,
    disappearOnEnded: true,
    floatingContent: false,
    ambientTone: 'pearl',
  },
  10: {
    slideNumber: 10,
    mode: 'mode-a-loop',
    filename: '10.mp4',
    durationSec: 21,
    muted: true,
    volume: 0,
    loop: true,
    prominentMs: 0,
    disappearAtMs: null,
    disappearOnEnded: false,
    floatingContent: true,
    ambientTone: 'cool-slate',
  },
  11: {
    slideNumber: 11,
    mode: 'mode-b-disappear',
    filename: '11.mp4',
    durationSec: 19,
    muted: true,
    volume: 0,
    loop: false,
    prominentMs: 3000,
    disappearAtMs: null,
    disappearOnEnded: true,
    floatingContent: false,
    ambientTone: 'warm-stone',
  },
  12: {
    slideNumber: 12,
    mode: 'mode-a-loop',
    filename: '12.mp4',
    durationSec: 21,
    muted: true,
    volume: 0,
    loop: true,
    prominentMs: 0,
    disappearAtMs: null,
    disappearOnEnded: false,
    floatingContent: true,
    ambientTone: 'silver-mist',
  },
  13: {
    slideNumber: 13,
    mode: 'mode-b-disappear',
    filename: '13.mp4',
    durationSec: 8,
    muted: true,
    volume: 0,
    loop: false,
    prominentMs: 8000,
    disappearAtMs: 8000,
    disappearOnEnded: true,
    floatingContent: false,
    ambientTone: 'cool-slate',
  },
  14: {
    slideNumber: 14,
    mode: 'mode-b-disappear',
    filename: '14.mp4',
    durationSec: 5,
    muted: true,
    volume: 0,
    loop: false,
    prominentMs: 3000,
    disappearAtMs: 5000,
    disappearOnEnded: true,
    floatingContent: false,
    ambientTone: 'pearl',
  },
  15: {
    slideNumber: 15,
    mode: 'mode-b-disappear',
    filename: '15.mp4',
    durationSec: 16,
    muted: true,
    volume: 0,
    loop: false,
    prominentMs: 3500,
    disappearAtMs: null,
    disappearOnEnded: true,
    floatingContent: false,
    ambientTone: 'warm-stone',
  },
  16: {
    slideNumber: 16,
    mode: 'showcase',
    filename: null,
    durationSec: 0,
    muted: false,
    volume: 1.0,
    loop: false,
    prominentMs: 0,
    disappearAtMs: null,
    disappearOnEnded: false,
    floatingContent: false,
    ambientTone: 'silver-mist',
  },
  17: {
    slideNumber: 17,
    mode: 'mode-b-disappear',
    filename: '17.mp4',
    durationSec: 15,
    muted: true,
    volume: 0,
    loop: false,
    prominentMs: 3500,
    disappearAtMs: null,
    disappearOnEnded: true,
    floatingContent: false,
    ambientTone: 'cool-slate',
  },
  18: {
    slideNumber: 18,
    mode: 'mode-b-disappear',
    filename: '18.mp4',
    durationSec: 8,
    muted: true,
    volume: 0,
    loop: false,
    prominentMs: 3000,
    disappearAtMs: null,
    disappearOnEnded: true,
    floatingContent: false,
    ambientTone: 'pearl',
  },
  19: {
    slideNumber: 19,
    mode: 'outro-click',
    filename: OUTRO_VIDEO_FILENAME,
    durationSec: OUTRO_VIDEO_DURATION_SEC,
    muted: true,
    volume: 0,
    loop: false,
    prominentMs: 0,
    disappearAtMs: null,
    disappearOnEnded: false,
    floatingContent: false,
    ambientTone: 'graphite-veil',
  },
};

export function getSlideVideoConfig(stepIndex: number): SlideVideoConfig {
  const slideNumber = Math.max(1, Math.min(19, Math.trunc(stepIndex) + 1));
  return SLIDE_VIDEO_MAP[slideNumber] ?? SLIDE_VIDEO_MAP[1];
}

export function getAmbientToneClass(tone: AmbientTone): string {
  switch (tone) {
    case 'cool-slate':
      return 'ambient-tone-cool-slate';
    case 'warm-stone':
      return 'ambient-tone-warm-stone';
    case 'silver-mist':
      return 'ambient-tone-silver-mist';
    case 'graphite-veil':
      return 'ambient-tone-graphite-veil';
    case 'pearl':
    default:
      return 'ambient-tone-pearl';
  }
}
