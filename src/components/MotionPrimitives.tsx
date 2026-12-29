import React from 'react';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import type { SpeakerProfile } from '../data/slidesData';
import { SLIDE_ICONS, type SlideIconKey } from '../data/slideIcons';

export const HIGH_REFRESH_SPRING = {
  type: 'spring' as const,
  stiffness: 185,
  damping: 26,
  mass: 0.85,
  restDelta: 0.001,
};

export const MORPH_SPRING = HIGH_REFRESH_SPRING;

export const HANDOVER_SPRING = HIGH_REFRESH_SPRING;

export const HERO_DOCK_SPRING = HIGH_REFRESH_SPRING;

export const TEXT_EASE = [0.22, 1, 0.36, 1] as const;

export const dockedContentContainer: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.075,
      delayChildren: 0.26,
    },
  },
  exit: {
    opacity: 0,
    x: -28,
    scale: 0.99,
    transition: {
      duration: 0.22,
      ease: TEXT_EASE,
    },
  },
};

export const dockedCardStaggerContainer: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.085,
      delayChildren: 0.26,
    },
  },
  exit: {
    opacity: 0,
    x: -28,
    scale: 0.99,
    transition: {
      duration: 0.22,
      ease: TEXT_EASE,
    },
  },
};

export const rtlStaggerContainer: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.075,
      delayChildren: 0.04,
    },
  },
  exit: {
    opacity: 0,
    x: -28,
    scale: 0.99,
    transition: {
      duration: 0.22,
      ease: TEXT_EASE,
    },
  },
};

export const rtlGlideItem: Variants = {
  hidden: { opacity: 0, x: 36, scale: 0.985 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.42,
      ease: TEXT_EASE,
    },
  },
  exit: {
    opacity: 0,
    x: -28,
    scale: 0.99,
    transition: {
      duration: 0.22,
      ease: TEXT_EASE,
    },
  },
};

export const cardStaggerContainer: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.085,
      delayChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    x: -28,
    scale: 0.99,
    transition: {
      duration: 0.22,
      ease: TEXT_EASE,
    },
  },
};

interface ClassicRuleProps {
  centered?: boolean;
  dark?: boolean;
  className?: string;
}

export const ClassicRule: React.FC<ClassicRuleProps> = React.memo(({
  centered = false,
  dark = false,
  className = '',
}) => {
  const lineColor = dark ? 'bg-[#D1D5DB]/30' : 'bg-[#D1D5DB]';
  const diamondColor = dark ? 'bg-[#D1D5DB]' : 'bg-[#1F242D]';

  if (centered) {
    return (
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.48, ease: TEXT_EASE }}
        className={`gpu-layer flex w-full max-w-[220px] items-center gap-3 ${className}`}
        aria-hidden="true"
      >
        <span className={`h-px flex-1 ${lineColor}`} />
        <span className={`h-2 w-2 rotate-45 ${diamondColor}`} />
        <span className={`h-px flex-1 ${lineColor}`} />
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      animate={{ scaleX: 1, opacity: 1 }}
      transition={{ duration: 0.5, ease: TEXT_EASE }}
      className={`gpu-layer flex w-full origin-right items-center gap-2.5 ${className}`}
      aria-hidden="true"
    >
      <span className={`h-2 w-2 shrink-0 rotate-45 ${diamondColor}`} />
      <span className={`h-px flex-1 ${lineColor}`} />
    </motion.div>
  );
});

interface OdometerCounterProps {
  value: string;
  className?: string;
}

export const OdometerCounter: React.FC<OdometerCounterProps> = React.memo(({ value, className = '' }) => {
  const digits = value.split('');

  return (
    <span className={`inline-flex items-center tabular-nums leading-none ${className}`} dir="ltr">
      {digits.map((digit, idx) => (
        <span
          key={idx}
          className="relative inline-block h-[1.15em] w-[0.65em] overflow-hidden text-center"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={`${idx}-${digit}`}
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              exit={{ y: '-100%', opacity: 0 }}
              transition={{ duration: 0.28, ease: TEXT_EASE }}
              className="gpu-layer absolute inset-0 flex items-center justify-center"
            >
              {digit}
            </motion.span>
          </AnimatePresence>
        </span>
      ))}
    </span>
  );
});

interface SpeakerAvatarProps {
  profile: SpeakerProfile;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  inverted?: boolean;
}

export const SpeakerAvatar: React.FC<SpeakerAvatarProps> = React.memo(({
  profile,
  size = 'md',
  inverted = false,
}) => {
  const sizeClasses = {
    xs: 'h-7 w-7 text-xs',
    sm: 'h-9 w-9 text-sm',
    md: 'h-11 w-11 text-base',
    lg: 'h-14 w-14 text-lg',
    xl: 'h-20 w-20 text-2xl',
  }[size];

  const [imgError, setImgError] = React.useState(false);

  React.useEffect(() => {
    setImgError(false);
  }, [profile.avatarUrl]);

  if (profile.avatarUrl && !imgError) {
    return (
      <div
        className={`${sizeClasses} relative shrink-0 overflow-hidden rounded-full border ${
          inverted ? 'border-[#D1D5DB]/40 bg-white/10' : 'border-[#D1D5DB] bg-[#ECEEF2]'
        }`}
      >
        <img
          src={profile.avatarUrl}
          alt={profile.name}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClasses} relative flex shrink-0 items-center justify-center rounded-full font-extrabold tracking-tight ${
        inverted
          ? 'border border-[#D1D5DB]/40 bg-white text-[#1C1F26] shadow-xs'
          : 'border border-[#D1D5DB]/30 bg-[#1F242D] text-white shadow-2xs'
      }`}
      aria-hidden="true"
    >
      {profile.initials}
    </div>
  );
});

interface SlideSectionIconProps {
  iconKey: SlideIconKey;
  size?: 'sm' | 'md';
  variant?: 'docked' | 'hero';
  layoutId?: string;
  delay?: number;
  staticRender?: boolean;
  className?: string;
}

export const SlideSectionIcon: React.FC<SlideSectionIconProps> = React.memo(({
  iconKey,
  size = 'md',
  variant = 'docked',
  layoutId,
  delay = 0.02,
  staticRender = false,
  className = '',
}) => {
  const asset = SLIDE_ICONS[iconKey];
  const isLogo = asset.mode === 'logo';
  const isHero = variant === 'hero';

  const boxSizeClass = isHero
    ? isLogo
      ? 'h-[152px] w-[216px] md:h-[168px] md:w-[244px] rounded-[28px] p-5'
      : 'h-[156px] w-[156px] md:h-[172px] md:w-[172px] rounded-[28px] p-5'
    : size === 'sm'
      ? 'h-10 w-10 md:h-11 md:w-11 rounded-[12px] p-1.5'
      : isLogo
        ? 'h-11 w-16 md:h-12 md:w-[74px] rounded-[14px] p-1.5'
        : 'h-11 w-11 md:h-12 md:w-12 rounded-[14px] p-2';

  const surfaceClass = isHero
    ? 'bg-white border-[#E5E7EB] shadow-[0_22px_48px_-14px_rgba(17,24,39,0.14)] ring-1 ring-black/[0.03]'
    : isLogo
      ? 'bg-white border-[#E5E7EB] shadow-2xs'
      : 'bg-[#F3F4F6] border-[#E5E7EB] shadow-2xs';

  const renderImg = () => {
    switch (asset.mode) {
      case 'logo':
        return (
          <img
            src={asset.src}
            alt={asset.alt}
            decoding="async"
            className="h-full w-full object-contain"
          />
        );
      case 'blendClean':
        return (
          <img
            src={asset.src}
            alt={asset.alt}
            decoding="async"
            className="h-full w-full object-contain mix-blend-multiply contrast-[1.18] brightness-[1.06]"
          />
        );
      case 'blendCleanStrong':
        return (
          <img
            src={asset.src}
            alt={asset.alt}
            decoding="async"
            className="h-full w-full object-contain mix-blend-multiply contrast-[1.5] brightness-[1.15]"
          />
        );
      case 'cropShutterstock':
        return (
          <span className="flex h-full w-full items-start justify-center overflow-hidden">
            <img
              src={asset.src}
              alt={asset.alt}
              decoding="async"
              className="h-[118%] w-full max-w-none object-contain object-top mix-blend-multiply contrast-[1.1]"
            />
          </span>
        );
      case 'cropAlamy':
        return (
          <span className="flex h-full w-full items-start justify-center overflow-hidden">
            <img
              src={asset.src}
              alt={asset.alt}
              decoding="async"
              className="h-[115%] w-full max-w-none object-contain object-top mix-blend-multiply contrast-[1.15]"
            />
          </span>
        );
      case 'cropRightPuzzle':
        return (
          <span className="block h-full w-full overflow-hidden">
            <img
              src={asset.src}
              alt={asset.alt}
              decoding="async"
              className="h-full w-full object-cover object-right mix-blend-multiply"
            />
          </span>
        );
      case 'blend':
      default:
        return (
          <img
            src={asset.src}
            alt={asset.alt}
            decoding="async"
            className="h-full w-full object-contain mix-blend-multiply"
          />
        );
    }
  };

  if (staticRender) {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center border ${boxSizeClass} ${surfaceClass} ${className}`}
      >
        {renderImg()}
      </span>
    );
  }

  return (
    <motion.span
      layout={Boolean(layoutId)}
      layoutId={layoutId}
      initial={
        isHero
          ? { opacity: 0, scale: 0.84, y: 22 }
          : layoutId
            ? false
            : { scale: 0.84, opacity: 0 }
      }
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={
        layoutId
          ? { layout: HERO_DOCK_SPRING, ...HERO_DOCK_SPRING }
          : { duration: 0.3, delay, ease: TEXT_EASE }
      }
      className={`gpu-layer inline-flex shrink-0 items-center justify-center border ${boxSizeClass} ${surfaceClass} ${className}`}
      data-testid={isHero ? `hero-icon-${iconKey}` : `slide-icon-${iconKey}`}
    >
      {renderImg()}
    </motion.span>
  );
});

interface SlideHeroIntroProps {
  slideId: string;
  iconKey: SlideIconKey;
  badge: string;
  title: string;
  subtitleFr?: string;
  dark?: boolean;
  maxWidthClass?: string;
}

export const SlideHeroIntro: React.FC<SlideHeroIntroProps> = React.memo(({
  slideId,
  iconKey,
  badge,
  title,
  subtitleFr,
  dark = false,
  maxWidthClass = 'max-w-[1140px]',
}) => {
  return (
    <div className={`mx-auto flex w-full ${maxWidthClass} flex-1 items-center justify-center px-4 py-2 md:px-8`}>
      <motion.section
        layoutId="main-stage-card"
        transition={MORPH_SPRING}
        className={`gpu-layer relative flex min-h-[460px] w-full flex-col items-center justify-center overflow-hidden rounded-[20px] px-7 py-10 text-center md:min-h-[540px] md:px-16 md:py-14 ${
          dark
            ? 'dark-matte-card ambient-sheen border border-[#D1D5DB]/25 text-white'
            : 'editorial-card-shadow border border-[#E2E5EB] bg-white text-[#111827]'
        }`}
        data-testid={`slide-hero-intro-${slideId}`}
      >
        {dark && (
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
            viewBox="0 0 1200 640"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="140" cy="540" r="260" stroke="#D1D5DB" strokeWidth="1" strokeDasharray="6 10" />
            <circle cx="1010" cy="120" r="175" stroke="#9CA3AF" strokeWidth="1" />
            <line x1="0" y1="540" x2="1200" y2="540" stroke="#D1D5DB" strokeWidth="0.7" />
          </svg>
        )}

        <div className="relative z-10 flex max-w-4xl flex-col items-center gap-5 md:gap-6">
          <motion.span
            layoutId="session-pill"
            transition={MORPH_SPRING}
            className={`gpu-layer inline-flex items-center rounded-full px-5 py-1.5 text-sm font-bold ${
              dark
                ? 'border border-[#D1D5DB]/25 bg-white/10 text-[#D1D5DB]'
                : 'bg-[#1F242D] text-white'
            }`}
          >
            {badge}
          </motion.span>

          <div className="flex flex-col items-center gap-2.5">
            <motion.h1
              layout="position"
              layoutId={`slide-title-${slideId}`}
              initial={{ opacity: 0, scale: 0.9, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={HERO_DOCK_SPRING}
              className={`gpu-layer text-balance text-3xl font-black tracking-tight md:text-5xl ${
                dark ? 'text-white' : 'text-[#111827]'
              }`}
            >
              {title}
            </motion.h1>

            {subtitleFr && (
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...HERO_DOCK_SPRING, delay: 0.04 }}
                dir="ltr"
                className="gpu-layer inline-flex items-center rounded-[12px] border border-[#D1D5DB] bg-[#ECEEF2] px-4 py-1 text-base font-extrabold text-[#374151] md:text-xl"
              >
                {subtitleFr}
              </motion.span>
            )}
          </div>

          <ClassicRule centered dark={dark} />

          <div className="pt-1">
            <SlideSectionIcon
              iconKey={iconKey}
              variant="hero"
              layoutId={`slide-icon-${slideId}`}
            />
          </div>
        </div>
      </motion.section>
    </div>
  );
});

