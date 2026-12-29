import React from 'react';
import {
  SLIDES_META,
  TOTAL_CONTENT_SLIDES,
  VERBATIM_CONTENT,
  type SpeakerProfile,
} from '../data/slidesData';
import { STARTUP_LOGOS, type StartupBrandKey } from '../data/slideIcons';
import { SlideSectionIcon, SpeakerAvatar } from './MotionPrimitives';

interface PrintDeckViewProps {
  profiles: SpeakerProfile[];
}

export const PrintDeckView: React.FC<PrintDeckViewProps> = React.memo(({ profiles }) => {
  const speakerOf = (slideIndex: number) => {
    const id = SLIDES_META[slideIndex].speakerId;
    if (id === null) return null;
    return profiles[id] ?? profiles[0];
  };

  const renderSlideFrame = (
    slideIndex: number,
    children: React.ReactNode,
    dark = false
  ) => {
    const meta = SLIDES_META[slideIndex];
    const speaker = speakerOf(slideIndex);

    return (
      <section
        key={meta.index}
        className={`print-slide-page flex min-h-[640px] flex-col justify-between rounded-[20px] border p-10 ${
          dark
            ? 'border-[#374151] bg-[#1C1F26] text-white'
            : 'border-[#E2E5EB] bg-[#F4F5F7] text-[#111827]'
        }`}
      >
        <div className="flex items-center justify-between border-b border-current/15 pb-4 text-sm font-bold">
          <span>
            {speaker ? `${speaker.name} — ${speaker.role}` : 'فريق برنامج الابتكار والمقاولاتية (PIE)'}
          </span>
          <span dir="ltr">
            {String(meta.slideNumber).padStart(2, '0')} / {TOTAL_CONTENT_SLIDES}
          </span>
        </div>

        <div className="my-6 flex-1">{children}</div>

        <div className="flex items-center justify-between text-xs font-semibold opacity-70">
          <span>رحلة رائد الأعمال — برنامج الابتكار المقاولاتي (PIE)</span>
          <span>{meta.sessionBadge}</span>
        </div>
      </section>
    );
  };

  return (
    <div className="hidden print:block" dir="rtl">
      {/* Slide 01 */}
      {renderSlideFrame(
        0,
        <div className="space-y-5">
          <p className="text-sm font-bold text-[#D1D5DB]">{VERBATIM_CONTENT.slide01.programTag}</p>
          <div className="flex items-center gap-3.5">
            <SlideSectionIcon iconKey="slide01" staticRender />
            <h1 className="text-5xl font-black">{VERBATIM_CONTENT.slide01.title}</h1>
          </div>
          {VERBATIM_CONTENT.slide01.lines.map((line, i) => (
            <p key={i} className="text-xl leading-relaxed text-[#E5E7EB]">
              {line}
            </p>
          ))}
        </div>,
        true
      )}

      {/* Slide 02 */}
      {renderSlideFrame(
        1,
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <SlideSectionIcon iconKey="slide02" staticRender />
            <h1 className="text-3xl font-black text-[#111827]">{VERBATIM_CONTENT.slide02.title}</h1>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {VERBATIM_CONTENT.slide02.stations.map((st) => (
              <div key={st.number} className="rounded-[18px] border border-[#E2E5EB] bg-white p-5">
                <p className="text-sm font-extrabold text-[#1F242D]">
                  {st.ordinal}: {st.title}
                </p>
                <p className="mt-2 text-base font-semibold leading-relaxed text-[#374151]">
                  {st.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Slide 03 */}
      {renderSlideFrame(
        2,
        <div className="space-y-4 rounded-[18px] border border-[#E2E5EB] bg-white p-8">
          <div className="flex items-center gap-3.5">
            <SlideSectionIcon iconKey="slide03" staticRender className="!w-16" />
            <h1 className="text-3xl font-black text-[#111827]">{VERBATIM_CONTENT.slide03.title}</h1>
          </div>
          <p className="text-xl leading-loose text-[#374151]">
            {VERBATIM_CONTENT.slide03.paragraph}
          </p>
        </div>
      )}

      {/* Slide 04 */}
      {renderSlideFrame(
        3,
        <div className="space-y-4 rounded-[18px] border border-[#E2E5EB] bg-white p-8">
          <div className="flex items-center gap-3">
            <SlideSectionIcon iconKey="slide04" staticRender />
            <h1 className="text-3xl font-black text-[#111827]">{VERBATIM_CONTENT.slide04.title}</h1>
          </div>
          <p className="text-xl leading-loose text-[#374151]">
            {VERBATIM_CONTENT.slide04.fullText}
          </p>
        </div>
      )}

      {/* Slide 05 */}
      {renderSlideFrame(
        4,
        <div className="space-y-5 rounded-[18px] border border-[#E2E5EB] bg-white p-8">
          <div className="flex items-center gap-3">
            <SlideSectionIcon iconKey="slide05" staticRender />
            <h1 className="text-3xl font-black text-[#111827]">{VERBATIM_CONTENT.slide05.title}</h1>
          </div>
          <p className="text-xl leading-relaxed text-[#374151]">
            {VERBATIM_CONTENT.slide05.paragraph1}
          </p>
          <hr className="border-[#E2E5EB]" />
          <p className="text-xl font-bold leading-relaxed text-[#111827]">
            {VERBATIM_CONTENT.slide05.paragraph2}
          </p>
        </div>
      )}

      {/* Slide 06 */}
      {renderSlideFrame(
        5,
        <div className="space-y-4 rounded-[18px] border border-[#E2E5EB] bg-white p-8">
          <div className="flex items-center gap-3">
            <SlideSectionIcon iconKey="slide06Main" staticRender />
            <h1 className="text-3xl font-black text-[#111827]">{VERBATIM_CONTENT.slide06.title}</h1>
          </div>
          <h2 className="text-xl font-black text-[#111827]">
            {VERBATIM_CONTENT.slide06.card1Heading}
          </h2>
          <p className="text-xl leading-relaxed text-[#374151]">
            {VERBATIM_CONTENT.slide06.card1Body}
          </p>
        </div>
      )}

      {/* Slide 07 */}
      {renderSlideFrame(
        6,
        <div className="space-y-4 rounded-[18px] border border-[#E2E5EB] bg-white p-8">
          <div className="flex items-center gap-3">
            <SlideSectionIcon iconKey="slide06Station" staticRender />
            <h1 className="text-3xl font-black text-[#111827]">
              {VERBATIM_CONTENT.slide06.card2Heading}
            </h1>
          </div>
          <p className="text-xl leading-relaxed text-[#374151]">
            {VERBATIM_CONTENT.slide06.card2Body}
          </p>
        </div>
      )}

      {/* Slide 08 */}
      {renderSlideFrame(
        7,
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <SlideSectionIcon iconKey="slide07" staticRender />
            <h1 className="text-3xl font-black text-[#111827]">{VERBATIM_CONTENT.slide07.title}</h1>
          </div>
          <div className="rounded-[18px] border border-[#E2E5EB] bg-white p-6">
            <h2 className="text-xl font-black text-[#111827]">
              {VERBATIM_CONTENT.slide07.card1Heading}
            </h2>
            <p className="mt-2 text-lg leading-relaxed text-[#374151]">
              {VERBATIM_CONTENT.slide07.card1Body}
            </p>
          </div>
          <div className="rounded-[18px] bg-[#1C1F26] p-6 text-white">
            <div className="flex items-center gap-2.5">
              <SlideSectionIcon iconKey="slide07Next" size="sm" staticRender />
              <h2 className="text-xl font-black text-[#D1D5DB]">
                {VERBATIM_CONTENT.slide07.card2Heading}
              </h2>
            </div>
            <p className="mt-2 text-lg leading-relaxed">{VERBATIM_CONTENT.slide07.card2Body}</p>
          </div>
        </div>
      )}

      {/* Slide 09 */}
      {renderSlideFrame(
        8,
        <div className="space-y-5 rounded-[18px] border border-[#E2E5EB] bg-white p-8">
          <div className="flex items-center gap-3">
            <SlideSectionIcon iconKey="slide08" staticRender />
            <h1 className="text-3xl font-black text-[#111827]">{VERBATIM_CONTENT.slide08.title}</h1>
          </div>
          <p className="text-xl font-bold text-[#374151]">{VERBATIM_CONTENT.slide08.greeting}</p>
          <div className="rounded-[16px] border border-[#D1D5DB] bg-[#F4F5F7] p-6">
            <h2 className="text-xl font-black text-[#111827]">
              {VERBATIM_CONTENT.slide08.boxHeading}
            </h2>
            <p className="mt-2 text-lg leading-relaxed text-[#374151]">
              {VERBATIM_CONTENT.slide08.boxBody}
            </p>
          </div>
        </div>
      )}

      {/* Slide 10 */}
      {renderSlideFrame(
        9,
        <div className="space-y-4 rounded-[18px] border border-[#E2E5EB] bg-white p-8">
          <div className="flex items-center gap-3">
            <SlideSectionIcon iconKey="slide09" staticRender />
            <h1 className="text-3xl font-black text-[#111827]">{VERBATIM_CONTENT.slide09.title}</h1>
          </div>
          <p className="text-xl font-bold text-[#111827]">{VERBATIM_CONTENT.slide09.listLead}</p>
          <ul className="list-disc space-y-2 pr-6 text-lg font-semibold text-[#374151]">
            {VERBATIM_CONTENT.slide09.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
          <p className="rounded-[14px] border border-[#D1D5DB] bg-[#ECEEF2] p-4 text-lg font-bold text-[#111827]">
            {VERBATIM_CONTENT.slide09.distinctionNote}
          </p>
        </div>
      )}

      {/* Slide 11 */}
      {renderSlideFrame(
        10,
        <div className="space-y-5 rounded-[18px] border border-[#E2E5EB] bg-white p-8">
          <div className="flex items-center gap-3">
            <SlideSectionIcon iconKey="slide10" staticRender />
            <h1 className="text-3xl font-black text-[#111827]">{VERBATIM_CONTENT.slide10.title}</h1>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h2 className="text-xl font-black text-[#111827]">
                {VERBATIM_CONTENT.slide10.missionHeading}
              </h2>
              <p className="mt-2 text-lg leading-relaxed text-[#374151]">
                {VERBATIM_CONTENT.slide10.missionBody}
              </p>
            </div>
            <div>
              <h2 className="text-xl font-black text-[#111827]">
                {VERBATIM_CONTENT.slide10.rulesHeading}
              </h2>
              <p className="text-sm font-bold text-[#6B7280]">{VERBATIM_CONTENT.slide10.rulesLead}</p>
              <ul className="mt-3 space-y-2 font-extrabold text-[#1F242D]">
                {VERBATIM_CONTENT.slide10.rules.map((r, i) => (
                  <li key={i}>• {r}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Slide 12 */}
      {renderSlideFrame(
        11,
        <div className="space-y-5 rounded-[18px] border border-[#E2E5EB] bg-white p-8">
          <div className="flex items-center gap-3">
            <SlideSectionIcon iconKey="slide11" staticRender />
            <h1 className="text-2xl font-black text-[#111827]">
              {VERBATIM_CONTENT.slide11.heroHeading}
            </h1>
          </div>
          <p className="text-lg leading-relaxed text-[#374151]">
            {VERBATIM_CONTENT.slide11.heroBody}
          </p>
          <div className="rounded-[18px] bg-[#1C1F26] p-6 text-white">
            <h2 className="text-lg font-extrabold text-[#9CA3AF]">
              {VERBATIM_CONTENT.slide11.goldenHeading}
            </h2>
            <p className="mt-2 text-2xl font-black">{VERBATIM_CONTENT.slide11.goldenBody}</p>
          </div>
          <p className="text-left text-lg font-bold text-[#6B7280]">
            {VERBATIM_CONTENT.slide11.closing}
          </p>
        </div>
      )}

      {/* Slide 13 */}
      {renderSlideFrame(
        12,
        <div className="space-y-4 rounded-[18px] border border-[#E2E5EB] bg-white p-8">
          <div className="flex items-center gap-3">
            <SlideSectionIcon iconKey="slide12" staticRender />
            <h1 className="text-4xl font-black text-[#111827]">
              {VERBATIM_CONTENT.slide12.title}{' '}
              <span dir="ltr" className="text-2xl text-[#6B7280]">
                ({VERBATIM_CONTENT.slide12.subtitleFr})
              </span>
            </h1>
          </div>
          {VERBATIM_CONTENT.slide12.lines.map((line, i) => (
            <p key={i} className="text-xl font-semibold leading-relaxed text-[#374151]">
              {line}
            </p>
          ))}
        </div>
      )}

      {/* Slide 14 */}
      {renderSlideFrame(
        13,
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <SlideSectionIcon iconKey="slide13" staticRender />
            <h1 className="text-2xl font-black text-[#111827]">{VERBATIM_CONTENT.slide13.title}</h1>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="rounded-[18px] bg-[#1C1F26] p-7 text-white">
              <h2 className="text-xl font-black text-[#D1D5DB]">
                {VERBATIM_CONTENT.slide13.section1Heading}
              </h2>
              <p className="mt-3 text-lg leading-relaxed">{VERBATIM_CONTENT.slide13.section1Body}</p>
            </div>
            <div className="rounded-[18px] border border-[#E2E5EB] bg-white p-7">
              <h2 className="text-xl font-black text-[#111827]">
                {VERBATIM_CONTENT.slide13.section2Heading}
              </h2>
              <p className="mt-3 text-lg leading-relaxed text-[#374151]">
                {VERBATIM_CONTENT.slide13.section2Body}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Slide 15 */}
      {renderSlideFrame(
        14,
        <div className="space-y-4 rounded-[18px] border border-[#E2E5EB] bg-white p-8">
          <div className="flex items-center gap-3">
            <SlideSectionIcon iconKey="slide14Mindset" staticRender />
            <h1 className="text-3xl font-black text-[#111827]">
              {VERBATIM_CONTENT.slide14.mindsetHeading}
            </h1>
          </div>
          <p className="text-xl leading-loose text-[#374151]">
            {VERBATIM_CONTENT.slide14.mindsetBody}
          </p>
        </div>
      )}

      {/* Slide 16 */}
      {renderSlideFrame(
        15,
        <div className="space-y-4 rounded-[18px] border border-[#E2E5EB] bg-white p-7">
          <h1 className="text-2xl font-black text-[#111827]">
            {VERBATIM_CONTENT.slide14.examplesHeading}
          </h1>
          <p className="text-base text-[#6B7280]">{VERBATIM_CONTENT.slide14.examplesLead}</p>
          <div className="grid grid-cols-4 gap-3">
            {VERBATIM_CONTENT.slide14.startups.map((st) => {
              const logo = STARTUP_LOGOS[st.brand as StartupBrandKey];
              return (
                <div
                  key={st.brand}
                  className="flex flex-col gap-2 rounded-xl border border-[#E2E5EB] bg-[#F9FAFB] p-3"
                >
                  <div className="flex h-16 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white px-2 py-1.5">
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <strong dir="ltr" className="text-xs text-[#111827]">
                    {st.brand}
                  </strong>
                  <span className="text-xs text-[#374151]">{st.description}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Slide 17 */}
      {renderSlideFrame(
        16,
        <div className="space-y-5 rounded-[18px] border border-[#E2E5EB] bg-white p-7">
          <div className="flex items-center gap-3">
            <SlideSectionIcon iconKey="slide15" staticRender />
            <h1 className="text-2xl font-black text-[#111827]">{VERBATIM_CONTENT.slide15.title}</h1>
          </div>
          <div>
            <h2 className="text-xl font-black text-[#111827]">
              {VERBATIM_CONTENT.slide15.discoverHeading}
            </h2>
            <p className="mt-1 text-base text-[#6B7280]">{VERBATIM_CONTENT.slide15.discoverLead}</p>
            <ol className="mt-2 list-decimal space-y-1.5 pr-6 text-lg font-semibold text-[#374151]">
              {VERBATIM_CONTENT.slide15.discoverSteps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="text-xl font-black text-[#111827]">
              {VERBATIM_CONTENT.slide15.sectorsHeading}
            </h2>
            <p className="mt-1 text-base text-[#6B7280]">{VERBATIM_CONTENT.slide15.sectorsLead}</p>
            <p className="mt-2 text-lg font-bold text-[#1F242D]">
              {VERBATIM_CONTENT.slide15.sectors.join(' • ')}
            </p>
          </div>
        </div>
      )}

      {/* Slide 18 */}
      {renderSlideFrame(
        17,
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <SlideSectionIcon iconKey="slide16" staticRender />
            <h1 className="text-2xl font-black text-[#111827]">{VERBATIM_CONTENT.slide16.title}</h1>
          </div>
          <div className="rounded-[18px] border border-[#E2E5EB] bg-white p-7">
            <h2 className="text-xl font-black text-[#111827]">
              {VERBATIM_CONTENT.slide16.opportunityHeading}
            </h2>
            <p className="mt-2 text-lg leading-relaxed text-[#374151]">
              {VERBATIM_CONTENT.slide16.opportunityBody}
            </p>
          </div>
          <div className="rounded-[18px] bg-[#1C1F26] p-7 text-white">
            <h2 className="text-xl font-black text-[#D1D5DB]">
              {VERBATIM_CONTENT.slide16.conclusionHeading}
            </h2>
            <p className="mt-2 text-lg leading-relaxed">
              {VERBATIM_CONTENT.slide16.conclusionBody}
            </p>
            <p className="mt-4 text-xl font-black text-[#D1D5DB]">
              {VERBATIM_CONTENT.slide16.closing}
            </p>
          </div>
        </div>
      )}

      {/* Slide 19 (الخاتمة) */}
      {renderSlideFrame(
        18,
        <div className="space-y-5">
          <div className="text-center">
            <p className="text-xs font-extrabold text-[#6B7280]">{VERBATIM_CONTENT.finale.badge}</p>
            <div className="mt-1 flex items-center justify-center gap-3">
              <SlideSectionIcon iconKey="slide17" staticRender />
              <h1 className="text-3xl font-black text-[#111827]">
                {VERBATIM_CONTENT.finale.title}
              </h1>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3.5">
            {VERBATIM_CONTENT.finale.recapCards.map((card) => {
              const member = profiles[card.speakerId];
              const displayName = member?.name ?? card.speakerName;
              return (
                <div key={card.number} className="rounded-[16px] border border-[#E2E5EB] bg-white p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-black text-[#111827]">
                      {card.number}. {displayName} — {card.topicTitle}
                    </p>
                    {member && <SpeakerAvatar profile={member} size="xs" />}
                  </div>
                  <p className="mt-1.5 text-xs font-semibold leading-relaxed text-[#374151]">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col justify-between gap-3 rounded-[16px] bg-[#1C1F26] p-5 text-white">
              <div>
                <p className="text-xs font-bold text-[#9CA3AF]">
                  {VERBATIM_CONTENT.finale.summaryLabel}
                </p>
                <p className="mt-1.5 text-lg font-black">{VERBATIM_CONTENT.finale.summaryQuote}</p>
              </div>
              {profiles[0] && (
                <div className="flex items-center gap-2.5 border-t border-white/15 pt-3">
                  <SpeakerAvatar profile={profiles[0]} size="sm" inverted />
                  <div className="leading-tight">
                    <p className="text-xs font-black text-white">{profiles[0].name}</p>
                    <p className="text-[11px] font-semibold text-[#D1D5DB]">
                      {VERBATIM_CONTENT.finale.presenterLabel}
                    </p>
                  </div>
                </div>
              )}
            </div>
            <div className="flex flex-col justify-center rounded-[16px] border border-[#E2E5EB] bg-white p-5 text-center">
              <p className="text-lg font-black text-[#111827]">
                {VERBATIM_CONTENT.finale.closingTitle}
              </p>
              <p className="mt-1 text-xs font-bold text-[#6B7280]">
                {VERBATIM_CONTENT.finale.closingSubtitle}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});
