export type IconFrameMode =
  | 'blend'
  | 'blendClean'
  | 'blendCleanStrong'
  | 'logo'
  | 'cropShutterstock'
  | 'cropAlamy'
  | 'cropRightPuzzle';

export interface SlideIconAsset {
  src: string;
  alt: string;
  mode: IconFrameMode;
}

export type SlideIconKey =
  | 'slide01'
  | 'slide02'
  | 'slide03'
  | 'slide04'
  | 'slide05'
  | 'slide06Main'
  | 'slide06Station'
  | 'slide07'
  | 'slide07Next'
  | 'slide08'
  | 'slide09'
  | 'slide10'
  | 'slide11'
  | 'slide12'
  | 'slide13'
  | 'slide14Mindset'
  | 'slide15'
  | 'slide16'
  | 'slide17';

export type StartupBrandKey = 'CITRON' | 'MIRATTI' | 'ANOU' | 'AMAZ';

const BASE_URL =
  typeof import.meta !== 'undefined' &&
  import.meta.env &&
  typeof import.meta.env.BASE_URL === 'string'
    ? import.meta.env.BASE_URL
    : './';

function assetUrl(filename: string): string {
  const normalizedBase = BASE_URL.endsWith('/') ? BASE_URL : `${BASE_URL}/`;
  return `${normalizedBase}assets/aistudio/${filename}`;
}

export const SLIDE_ICONS: Record<SlideIconKey, SlideIconAsset> = {
  slide01: {
    src: assetUrl('simple-black-and-white-compass-icon-representing-direction-and-navigation-vector_d32c88d1.jpg'),
    alt: 'أيقونة بوصلة رحلة رائد الأعمال',
    mode: 'blend',
  },
  slide02: {
    src: assetUrl('roadmap_cffe7bcb.jpg'),
    alt: 'أيقونة خريطة محطات الرحلة',
    mode: 'blend',
  },
  slide03: {
    src: assetUrl('images_e1733a7a.jpeg'),
    alt: 'شعار برنامج الابتكار والمقاولاتية PIE',
    mode: 'logo',
  },
  slide04: {
    src: assetUrl('minimalist-black-icon-of-an-open-book-with-a-lightbulb-and-upward-arrow-representing-education-knowledge-growth-and-creative-learning-concepts-free-vector_3d6b5c51.jpg'),
    alt: 'أيقونة التعلم والنمو المعرفي',
    mode: 'blend',
  },
  slide05: {
    src: assetUrl('images__1__84fa6f0d.jpeg'),
    alt: 'أيقونة التطبيق العملي والتجربة',
    mode: 'blendClean',
  },
  slide06Main: {
    src: assetUrl('images__2__1c659d1b.jpeg'),
    alt: 'أيقونة اكتشاف رواد الأعمال',
    mode: 'blendCleanStrong',
  },
  slide06Station: {
    src: assetUrl('images_f5ef5e0a.png'),
    alt: 'أيقونة محطة البرنامج',
    mode: 'blendClean',
  },
  slide07: {
    src: assetUrl('16771057_c69fbecd.png'),
    alt: 'أيقونة الدروس والمهارات المكتسبة',
    mode: 'blend',
  },
  slide07Next: {
    src: assetUrl('milestone-w0fbjoiy04qfebi1rtwfb_f80c8c5a.png'),
    alt: 'أيقونة الاستعداد للمحطة المقبلة',
    mode: 'blend',
  },
  slide08: {
    src: assetUrl('minimalist-black-crosshair-symbol-isolated-on-a-white-background-target-icon-for-concepts-of-precision-accuracy-and-strategic-focus-free-vector_a4a4693f.jpg'),
    alt: 'أيقونة الهدف ومهمة المقاول',
    mode: 'blend',
  },
  slide09: {
    src: assetUrl('meeting-question-representing-inquiry-raised-discussions-presentations-conferences-collaborative-business-sessions-477206622_82385c2c.jpg'),
    alt: 'أيقونة الفئة المستهدفة والتساؤل',
    mode: 'blendClean',
  },
  slide10: {
    src: assetUrl('security-checklist-protection-shield-icon-260nw-2762480439_eaaa7477.jpg'),
    alt: 'أيقونة المهمة وقواعد المقاول',
    mode: 'cropShutterstock',
  },
  slide11: {
    src: assetUrl('trophy-cup-icon-with-star-emblem-in-simple-black-outline-winner-award-symbol-for-achievement-success-competition-ranking-prize-badge-and-victory-concept-vector_fec9b57d.jpg'),
    alt: 'أيقونة المقاول البطل والإنجاز',
    mode: 'blend',
  },
  slide12: {
    src: assetUrl('images__1__fea00a8e.png'),
    alt: 'أيقونة لماذا نقاول',
    mode: 'blend',
  },
  slide13: {
    src: assetUrl('images__2__2453bfa8.png'),
    alt: 'أيقونة مفهوم المقاولة والنمو',
    mode: 'blendClean',
  },
  slide14Mindset: {
    src: assetUrl('images__3__96b395fd.png'),
    alt: 'أيقونة عقلية المقاول الناجح',
    mode: 'cropAlamy',
  },
  slide15: {
    src: assetUrl('idea-icon-lightbulb-puzzle-symbol-representing-creative-strategy-and-problem-solving-solution-concept-for-business-innovation-media-applications-free-vector_db9247f7.jpg'),
    alt: 'أيقونة اكتشاف المشاكل وإيجاد الحلول',
    mode: 'cropRightPuzzle',
  },
  slide16: {
    src: assetUrl('innovation-concept-with-light-bulb-and-gear-symbolizing-creativity-and-industry-vector_d2b6d368.jpg'),
    alt: 'أيقونة تحويل المشكلة إلى فرصة وابتكار',
    mode: 'blend',
  },
  slide17: {
    src: assetUrl('black-and-white-laurel-wreath-icon-simple-elegant-victory-symbol-achievement-award-success-graphic-free-vector_eedbab77.jpg'),
    alt: 'أيقونة إكليل التميز وخاتمة الرحلة',
    mode: 'blend',
  },
};

export const STARTUP_LOGOS: Record<StartupBrandKey, { src: string; alt: string }> = {
  CITRON: {
    src: assetUrl('images__3__780db813.jpeg'),
    alt: 'شعار مقاولة CITRON',
  },
  MIRATTI: {
    src: assetUrl('images__4__83e64a6d.jpeg'),
    alt: 'شعار مقاولة MIRATTI',
  },
  ANOU: {
    src: assetUrl('images__4__6ef012f2.png'),
    alt: 'شعار مقاولة ANOU',
  },
  AMAZ: {
    src: assetUrl('images__5__4c241f35.jpeg'),
    alt: 'شعار مقاولة AMAZ',
  },
};

export const ALL_PRESENTATION_ASSET_URLS: readonly string[] = [
  ...Object.values(SLIDE_ICONS).map((asset) => asset.src),
  ...Object.values(STARTUP_LOGOS).map((asset) => asset.src),
];

let preloadedAssetsOnce = false;

/**
 * Eagerly preloads and decodes every slide icon and Moroccan startup logo
 * on initial app mount so slide transitions run at 120Hz/240Hz with zero image decode stutter.
 */
export function preloadPresentationAssets(): void {
  if (preloadedAssetsOnce || typeof window === 'undefined' || typeof Image === 'undefined') {
    return;
  }
  preloadedAssetsOnce = true;

  for (const url of ALL_PRESENTATION_ASSET_URLS) {
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    if (typeof img.decode === 'function') {
      img.decode().catch(() => {
        // Ignore decode rejection for browsers that defer off-DOM decode
      });
    }
  }
}
