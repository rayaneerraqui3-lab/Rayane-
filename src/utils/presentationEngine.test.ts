import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  CHAPTERS,
  DEFAULT_SPEAKER_PROFILES,
  FINALE_INDEX,
  SLIDES_META,
  STARTUP_SHOWCASE_INDEX,
  TOTAL_CONTENT_SLIDES,
  VERBATIM_CONTENT,
} from '../data/slidesData';
import { SLIDE_ICONS, STARTUP_LOGOS, type StartupBrandKey } from '../data/slideIcons';
import {
  getSlideVideoConfig,
  OUTRO_VIDEO_FILENAME,
  resolveVideoUrl,
  SLIDE_VIDEO_MAP,
  STARTUP_SHOWCASE_ORDER,
} from '../data/videoChoreography';
import {
  classifyTransition,
  clampStepIndex,
  formatSlideNumber,
  getActiveJourneyStation,
  getChapterFillRatio,
  getOverallProgressRatio,
  getPhaseAfterIntro,
  getSpeakerIdForStep,
  HERO_INTRO_DURATION_MS,
  isFinaleStep,
  resolveNextAction,
  resolvePrevAction,
  sanitizeSpeakerProfiles,
} from './presentationEngine';
import {
  formatVideoFileSize,
  resolveStartupPlaybackUrl,
} from './startupVideoDb';

test('presentation contains 19 slides (18 content + Slide 19 Finale), 6 chapters, and 5 named speakers', () => {
  assert.equal(TOTAL_CONTENT_SLIDES, 19);
  assert.equal(SLIDES_META.length, 19);
  assert.equal(CHAPTERS.length, 6);
  assert.equal(DEFAULT_SPEAKER_PROFILES.length, 5);
  assert.deepEqual(
    DEFAULT_SPEAKER_PROFILES.map((p) => p.name),
    ['ريان', 'يوسف', 'فاطمة الزهراء', 'أميمة', 'حمزة']
  );
  assert.equal(DEFAULT_SPEAKER_PROFILES[0].role, 'المقدمة والخاتمة');
  assert.equal(DEFAULT_SPEAKER_PROFILES[0].sessionLabel, 'المقدمة والخاتمة');
});

test('speaker ownership ranges match across all 19 slides (Profile 0 presents Intro & Finale)', () => {
  assert.equal(getSpeakerIdForStep(0), 0); // 01
  assert.equal(getSpeakerIdForStep(1), 0); // 02
  assert.equal(getSpeakerIdForStep(2), 1); // 03
  assert.equal(getSpeakerIdForStep(4), 1); // 05
  assert.equal(getSpeakerIdForStep(5), 2); // 06
  assert.equal(getSpeakerIdForStep(6), 2); // 07
  assert.equal(getSpeakerIdForStep(7), 2); // 08
  assert.equal(getSpeakerIdForStep(8), 3); // 09
  assert.equal(getSpeakerIdForStep(11), 3); // 12
  assert.equal(getSpeakerIdForStep(12), 4); // 13
  assert.equal(getSpeakerIdForStep(15), 4); // 16 (Startups showcase)
  assert.equal(getSpeakerIdForStep(17), 4); // 18
  assert.equal(getSpeakerIdForStep(FINALE_INDEX), 0); // 19 (Finale)
  assert.equal(isFinaleStep(FINALE_INDEX), true);
});

test('transition classifier distinguishes same-speaker and spotlight handover including Slide 18 -> 19 Finale', () => {
  assert.equal(classifyTransition(0, 1), 'same-speaker');
  assert.equal(classifyTransition(1, 2), 'handover');
  assert.equal(classifyTransition(4, 5), 'handover');
  assert.equal(classifyTransition(5, 6), 'same-speaker');
  assert.equal(classifyTransition(7, 8), 'handover');
  assert.equal(classifyTransition(11, 12), 'handover');
  assert.equal(classifyTransition(17, 18), 'handover');
  assert.equal(classifyTransition(18, 0), 'same-speaker');
  assert.equal(classifyTransition(18, 2), 'handover');
  assert.equal(classifyTransition(3, 3), 'none');
});

test('odometer formatting (01..19), chapter fill ratio, and top hairline progress work accurately', () => {
  assert.equal(formatSlideNumber(0), '01');
  assert.equal(formatSlideNumber(15), '16');
  assert.equal(formatSlideNumber(18), '19');
  assert.equal(clampStepIndex(-5), 0);
  assert.equal(clampStepIndex(99), 18);
  assert.equal(getOverallProgressRatio(0), 1 / 19);
  assert.equal(getOverallProgressRatio(18), 1);

  const ch2 = CHAPTERS[2];
  assert.equal(getChapterFillRatio(ch2, 4), 0);
  assert.equal(getChapterFillRatio(ch2, 5), 1 / 3);
  assert.equal(getChapterFillRatio(ch2, 7), 1);
  assert.equal(getActiveJourneyStation(18), 5);
});

test('verbatim Arabic content integrity and exact MIRATTI -> CITRON -> ANOU -> AMAZ startup order', () => {
  const joined = VERBATIM_CONTENT.slide04.segments.map((s) => s.text).join('');
  assert.equal(joined, VERBATIM_CONTENT.slide04.fullText);
  assert.equal(
    VERBATIM_CONTENT.slide14.startups.map((s) => s.brand).join(','),
    'MIRATTI,CITRON,ANOU,AMAZ'
  );
  assert.equal(
    STARTUP_SHOWCASE_ORDER.map((s) => s.brand).join(','),
    'MIRATTI,CITRON,ANOU,AMAZ'
  );
  assert.equal(VERBATIM_CONTENT.slide15.sectors.length, 8);
  assert.equal(VERBATIM_CONTENT.finale.title, 'خاتمة — رحلة رائد الأعمال');
  assert.equal(VERBATIM_CONTENT.finale.recapCards.length, 4);
  assert.equal(VERBATIM_CONTENT.finale.recapCards[2].speakerName, 'أميمة');
  assert.ok(VERBATIM_CONTENT.finale.recapCards[2].description.includes('علّمتنا أميمة'));
  assert.ok(!JSON.stringify(VERBATIM_CONTENT).includes('تميمة'));
});

test('profile sanitization merges partial data, migrates legacy typo/role, and rejects unsafe values', () => {
  const sanitized = sanitizeSpeakerProfiles([
    { id: 0, name: 'ريان', role: 'المقدمة وخريطة الرحلة', avatarUrl: 'data:image/png;base64,abc' },
    { id: 1, name: '   ', role: 'مقدم', avatarUrl: 'javascript:alert(1)' },
    { id: 3, name: 'تميمة', role: 'الحصة الثالثة — مهمتك كمقاول', avatarUrl: null },
  ]);
  assert.equal(sanitized.length, 5);
  assert.equal(sanitized[0].name, 'ريان');
  assert.equal(sanitized[0].role, 'المقدمة والخاتمة');
  assert.equal(sanitized[3].name, 'أميمة');
  assert.equal(sanitized[3].initials, 'أ');
});

test('all 19 slide icons and 4 Moroccan startup logos exist on disk with exact case-sensitive names and GitHub-Pages-safe relative paths', () => {
  const iconEntries = Object.values(SLIDE_ICONS);
  const logoEntries = Object.values(STARTUP_LOGOS);
  assert.equal(iconEntries.length, 19);
  assert.equal(logoEntries.length, 4);

  const allPaths = [...iconEntries.map((i) => i.src), ...logoEntries.map((l) => l.src)];
  assert.equal(new Set(allPaths).size, 23);

  const assetDir = path.join(process.cwd(), 'public', 'assets', 'aistudio');
  const diskFiles = fs.readdirSync(assetDir);
  assert.equal(diskFiles.length, 23);
  const diskFileSet = new Set(diskFiles);

  for (const relUrl of allPaths) {
    assert.ok(relUrl.startsWith('./assets/aistudio/'));
    const filename = relUrl.slice('./assets/aistudio/'.length);
    assert.ok(diskFileSet.has(filename), `Missing exact case-sensitive asset: ${filename}`);
  }
});

test('exact 19-slide video choreography modes, audio rules, durations, and GitHub-Pages-safe video paths', () => {
  assert.equal(Object.keys(SLIDE_VIDEO_MAP).length, 19);
  assert.equal(resolveVideoUrl('06.mp4'), './assets/videos/06.mp4');
  assert.equal(resolveVideoUrl(OUTRO_VIDEO_FILENAME), './assets/videos/19.mp4');

  // Slides 01 & 04: NO VIDEO
  assert.equal(getSlideVideoConfig(0).mode, 'none');
  assert.equal(getSlideVideoConfig(3).mode, 'none');

  // Slides 02, 03, 05 prominent durations
  assert.equal(getSlideVideoConfig(1).prominentMs, 4000);
  assert.equal(getSlideVideoConfig(2).prominentMs, 10000);
  assert.equal(getSlideVideoConfig(4).filename, '05.mp4');

  // MODE A infinite loops (06, 08, 10, 12) + soft audio 0.12 on Slide 06
  for (const idx of [5, 7, 9, 11]) {
    const cfg = getSlideVideoConfig(idx);
    assert.equal(cfg.mode, 'mode-a-loop');
    assert.equal(cfg.loop, true);
    assert.equal(cfg.floatingContent, true);
  }
  assert.equal(getSlideVideoConfig(5).muted, false);
  assert.equal(getSlideVideoConfig(5).volume, 0.12);
  assert.equal(getSlideVideoConfig(7).prominentMs, 3000);

  // MODE B disappear rules (07, 09, 11, 13, 14, 15, 17, 18)
  assert.equal(getSlideVideoConfig(6).disappearAtMs, 3500);
  assert.equal(getSlideVideoConfig(8).disappearAtMs, 9000);
  assert.equal(getSlideVideoConfig(10).disappearOnEnded, true);
  assert.equal(getSlideVideoConfig(12).prominentMs, 8000);
  assert.equal(getSlideVideoConfig(12).disappearAtMs, 8000);
  assert.equal(getSlideVideoConfig(13).prominentMs, 3000);
  assert.equal(getSlideVideoConfig(13).disappearAtMs, 5000);
  assert.equal(getSlideVideoConfig(14).disappearOnEnded, true);
  assert.equal(getSlideVideoConfig(16).disappearOnEnded, true);
  assert.equal(getSlideVideoConfig(17).disappearOnEnded, true);

  // Slide 16 Showcase & Slide 19 Click-Triggered Outro
  assert.equal(getSlideVideoConfig(STARTUP_SHOWCASE_INDEX).mode, 'showcase');
  assert.equal(getSlideVideoConfig(STARTUP_SHOWCASE_INDEX).volume, 1.0);
  assert.equal(getSlideVideoConfig(FINALE_INDEX).mode, 'outro-click');
  assert.equal(getSlideVideoConfig(FINALE_INDEX).filename, '19.mp4');
});

test('two-stage Hero Intro (4000ms), prominent video skip, Slide 16 sequential showcase, and Slide 19 outro state transitions', () => {
  assert.equal(HERO_INTRO_DURATION_MS, 4000);

  // Phase after intro
  assert.equal(getPhaseAfterIntro(0), 'docked'); // Slide 01 no video
  assert.equal(getPhaseAfterIntro(1), 'video-prominent'); // Slide 02 has 4s prominent lead
  assert.equal(getPhaseAfterIntro(5), 'docked'); // Slide 06 MODE A immediate dimmed loop
  assert.equal(getPhaseAfterIntro(STARTUP_SHOWCASE_INDEX), 'docked'); // Slide 16 click-triggered
  assert.equal(getPhaseAfterIntro(FINALE_INDEX), 'docked'); // Slide 19 click-triggered

  // Skip intro -> enters video-prominent or docked
  assert.deepEqual(resolveNextAction(0, 'intro', true, 'idle'), { type: 'skip-intro', nextPhase: 'docked' });
  assert.deepEqual(resolveNextAction(1, 'intro', true, 'idle'), { type: 'skip-intro', nextPhase: 'video-prominent' });

  // Skip prominent video wait -> immediately docks content
  assert.deepEqual(resolveNextAction(1, 'video-prominent', true, 'idle'), { type: 'skip-video-prominent' });

  // Slide 16 sequential 8-step showcase (card -> video x4) then Slide 17
  assert.deepEqual(resolveNextAction(STARTUP_SHOWCASE_INDEX, 'docked', true, 'idle', 0), { type: 'set-startup-step', step: 1 });
  assert.deepEqual(resolveNextAction(STARTUP_SHOWCASE_INDEX, 'docked', true, 'idle', 6), { type: 'set-startup-step', step: 7 });
  assert.deepEqual(resolveNextAction(STARTUP_SHOWCASE_INDEX, 'docked', true, 'idle', 7), { type: 'navigate', targetIndex: 16 });
  assert.deepEqual(resolvePrevAction(STARTUP_SHOWCASE_INDEX, 'docked', true, 'idle', 3), { type: 'set-startup-step', step: 2 });
  assert.deepEqual(resolvePrevAction(STARTUP_SHOWCASE_INDEX, 'docked', true, 'idle', 0), { type: 'navigate', targetIndex: 14 });

  // Slide 19 click-triggered Final Outro Screen + back out of outro
  assert.deepEqual(resolveNextAction(FINALE_INDEX, 'docked', true, 'idle'), { type: 'enter-outro' });
  assert.deepEqual(resolveNextAction(FINALE_INDEX, 'outro', true, 'idle'), { type: 'none' });
  assert.deepEqual(resolvePrevAction(FINALE_INDEX, 'outro', true, 'idle'), { type: 'exit-outro' });
});

test('startup video playback resolves imported IndexedDB ObjectURL first and falls back to default assets path', () => {
  const imported = {
    MIRATTI: {
      brand: 'MIRATTI' as StartupBrandKey,
      objectUrl: 'blob:http://localhost:3000/miratti-custom-id',
      fileName: 'miratti-hd.mp4',
      size: 48 * 1024 * 1024,
    },
  };

  assert.equal(
    resolveStartupPlaybackUrl('MIRATTI', 'miratti.mp4', imported),
    'blob:http://localhost:3000/miratti-custom-id'
  );
  assert.equal(
    resolveStartupPlaybackUrl('CITRON', 'citron.mp4', imported),
    './assets/videos/citron.mp4'
  );
  assert.equal(
    resolveStartupPlaybackUrl('ANOU', 'anou.mp4', {}),
    './assets/videos/anou.mp4'
  );
  assert.equal(
    resolveStartupPlaybackUrl('AMAZ', 'amaz.mp4', undefined),
    './assets/videos/amaz.mp4'
  );

  assert.equal(formatVideoFileSize(0), '0 B');
  assert.equal(formatVideoFileSize(512 * 1024), '512 KB');
  assert.equal(formatVideoFileSize(44 * 1024 * 1024), '44.0 MB');
});
