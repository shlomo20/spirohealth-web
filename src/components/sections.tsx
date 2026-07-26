import { CalendarArt, ExtractionArt, TrendsArt, glyphs } from "./art";
import { LogoReversed, SpineDivider, SpineMark } from "./brand";
import { Container, CtaBlock, Eyebrow, Section, SectionHeading } from "./ui";
import {
  closing,
  features,
  forPatients,
  hero,
  howItWorks,
  principles,
  problem,
  security,
} from "@/content/site";

/** Caption used under every illustration, so nothing reads as a real record. */
function ArtNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-4 text-center text-xs leading-relaxed text-charcoal/70">
      {children}
    </p>
  );
}

/* ========================================================================== */
/* Hero                                                                       */
/* ========================================================================== */

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-10 pb-24 sm:pt-16 lg:pt-20 lg:pb-32">
      {/* Background geometry — oversized overlapping circles bleeding off the
          canvas, the same language as the brand's social card. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[-18rem] right-[-14rem] h-[46rem] w-[46rem] rounded-full bg-sage/45" />
        <div className="absolute top-[6rem] right-[-22rem] h-[34rem] w-[34rem] rounded-full bg-aqua/25" />
        <div className="absolute bottom-[-20rem] left-[-16rem] h-[38rem] w-[38rem] rounded-full bg-sage/25" />
      </div>

      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-12">
          {/* Copy */}
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <SpineMark height={34} animated />
              <Eyebrow>{hero.eyebrow}</Eyebrow>
            </div>

            <h1 className="mt-7 text-[2.6rem] leading-[1.05] tracking-[-0.028em] text-charcoal sm:text-[3.4rem] lg:text-[3.9rem]">
              {hero.headline}
            </h1>

            <p className="mt-7 text-lg leading-relaxed text-charcoal/72 sm:text-xl sm:leading-relaxed">
              {hero.lede}
            </p>

            <div className="mt-10">
              <CtaBlock />
            </div>
          </div>

          {/* Illustration */}
          <div className="reveal">
            <div className="rounded-3xl bg-white p-4 shadow-deep sm:p-6">
              <TrendsArt className="h-auto w-full" />
            </div>
            <ArtNote>
              Illustrative only — symptom scores, lab markers and treatment
              periods on one shared axis. No patient data is shown.
            </ArtNote>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ========================================================================== */
/* Problem                                                                    */
/* ========================================================================== */

export function Problem() {
  return (
    <Section className="border-t border-mist">
      <Container>
        <SectionHeading
          eyebrow={problem.eyebrow}
          heading={problem.heading}
          lede={problem.lede}
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-mist sm:grid-cols-3">
          {problem.points.map((point, i) => (
            <div
              key={point.title}
              className="reveal bg-ivory p-8 lg:p-10"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <span
                aria-hidden="true"
                className="block h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: ["#BFD8D6", "#72AEB0", "#2F7E84"][i] }}
              />
              <h3 className="mt-6 text-xl leading-snug text-charcoal">
                {point.title}
              </h3>
              <p className="mt-3 leading-relaxed text-charcoal/72">{point.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ========================================================================== */
/* Principles — the soul of the page, on its own white surface                 */
/* ========================================================================== */

export function Principles() {
  return (
    <Section>
      <Container>
        <div className="overflow-hidden rounded-3xl bg-white shadow-rest">
          <div className="grid gap-12 p-8 sm:p-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 lg:p-16">
            <div>
              <div className="lg:sticky lg:top-32">
                <SectionHeading
                  eyebrow={principles.eyebrow}
                  heading={principles.heading}
                  lede={principles.lede}
                />
                <SpineDivider className="mt-10 justify-start" />
              </div>
            </div>

            <ul className="-my-2">
              {principles.items.map((item, i) => (
                <li
                  key={item.title}
                  className="reveal border-b border-mist py-7 last:border-0 first:pt-0 last:pb-0"
                  style={{ transitionDelay: `${i * 70}ms` }}
                >
                  <div className="flex gap-5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 font-display text-sm font-semibold tabular-nums text-teal"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold leading-snug text-charcoal">
                        {item.title}
                      </h3>
                      <p className="mt-2 leading-relaxed text-charcoal/72">{item.body}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ========================================================================== */
/* How it works                                                               */
/* ========================================================================== */

export function HowItWorks() {
  return (
    <Section id="how-it-works">
      <Container>
        <SectionHeading
          eyebrow={howItWorks.eyebrow}
          heading={howItWorks.heading}
          lede={howItWorks.lede}
          align="center"
        />

        <div className="relative mt-20">
          {/* connector — the spine, laid on its side */}
          <div
            aria-hidden="true"
            className="absolute top-[11px] right-[12%] left-[12%] hidden border-t-2 border-dashed border-sage lg:block"
          />

          <ol className="grid gap-12 lg:grid-cols-4 lg:gap-8">
            {howItWorks.steps.map((step, i) => (
              <li
                key={step.n}
                className="reveal relative"
                style={{ transitionDelay: `${i * 110}ms` }}
              >
                <div className="flex items-center gap-4 lg:block">
                  <span
                    aria-hidden="true"
                    className="relative block shrink-0 rounded-full ring-8 ring-ivory"
                    style={{
                      width: 24,
                      height: 24,
                      backgroundColor: ["#BFD8D6", "#72AEB0", "#2F7E84", "#272B31"][i],
                    }}
                  />
                  <span className="font-display text-sm font-semibold tabular-nums text-charcoal/70 lg:mt-6 lg:block">
                    {step.n}
                  </span>
                </div>
                <h3 className="mt-3 text-xl leading-snug text-charcoal lg:mt-2">
                  {step.title}
                </h3>
                <p className="mt-3 leading-relaxed text-charcoal/72">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* the review step, drawn */}
        <div className="reveal mt-20 overflow-hidden rounded-3xl border border-mist bg-white">
          <div className="grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <Eyebrow>Step 03, up close</Eyebrow>
              <h3 className="mt-4 text-2xl leading-snug text-charcoal sm:text-3xl">
                Nothing reaches the chart unread.
              </h3>
              <p className="mt-5 leading-relaxed text-charcoal/72">
                The extraction is proposed, not applied. A clinician sees each
                field beside the page it came from and accepts, corrects or
                rejects it. That review is the point of the whole pipeline — the
                software does the transcription, the clinician keeps the
                judgement.
              </p>
            </div>
            <div>
              <ExtractionArt className="h-auto w-full" />
              <ArtNote>Illustrative only — no patient data is shown.</ArtNote>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ========================================================================== */
/* Features — a bento of the real, shipped capability set                      */
/* ========================================================================== */

const SPAN: Record<string, string> = {
  record: "lg:col-span-2",
  trends: "lg:col-span-4",
  extraction: "lg:col-span-4",
  flags: "lg:col-span-2",
  forms: "lg:col-span-2",
  careplans: "lg:col-span-2",
  messaging: "lg:col-span-2",
  scheduling: "lg:col-span-3",
  roles: "lg:col-span-3",
};

export function Features() {
  return (
    <Section id="features" className="border-t border-mist">
      <Container>
        <SectionHeading
          eyebrow={features.eyebrow}
          heading={features.heading}
          lede={features.lede}
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {features.groups.map((group, i) => {
            const Glyph = glyphs[group.art as keyof typeof glyphs];
            const wide = group.art === "trends" || group.art === "extraction";

            return (
              <article
                key={group.title}
                className={`reveal group flex flex-col rounded-2xl border border-mist bg-white p-7 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-aqua hover:shadow-lift sm:col-span-1 ${SPAN[group.art] ?? "lg:col-span-2"} ${wide ? "sm:col-span-2" : ""}`}
                style={{ transitionDelay: `${Math.min(i, 6) * 60}ms` }}
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sage/40 transition-colors group-hover:bg-sage/70">
                    <Glyph className="h-6 w-6" />
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-charcoal">
                    {group.title}
                  </h3>
                </div>

                <p className="mt-4 leading-relaxed text-charcoal/72">{group.body}</p>

                {group.art === "trends" ? (
                  <div className="mt-7 flex justify-center rounded-xl bg-ivory p-6">
                    <CalendarArt className="h-auto w-full max-w-[280px]" />
                  </div>
                ) : null}

                {group.art === "extraction" ? (
                  <div className="mt-7 rounded-xl bg-ivory p-6">
                    <ExtractionArt className="h-auto w-full" />
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>

        <ArtNote>
          Illustrations above are abstract representations of the interface. They
          are not screenshots, and no patient data is shown.
        </ArtNote>
      </Container>
    </Section>
  );
}

/* ========================================================================== */
/* For patients                                                               */
/* ========================================================================== */

export function ForPatients() {
  return (
    <Section id="for-patients" className="overflow-hidden bg-sage">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-[-16rem] left-[-10rem] h-[32rem] w-[32rem] rounded-full bg-white/35" />
        <div className="absolute top-[-14rem] right-[-8rem] h-[26rem] w-[26rem] rounded-full bg-aqua/30" />
      </div>

      <Container className="relative">
        <SectionHeading
          eyebrow={forPatients.eyebrow}
          heading={forPatients.heading}
          lede={forPatients.lede}
          tone="sage"
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {forPatients.items.map((item, i) => (
            <div
              key={item.title}
              className="reveal rounded-2xl bg-white/80 p-7 backdrop-blur-sm"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <h3 className="font-display text-lg font-semibold text-charcoal">
                {item.title}
              </h3>
              <p className="mt-3 leading-relaxed text-charcoal/70">{item.body}</p>
            </div>
          ))}

          <div className="reveal flex flex-col justify-between rounded-2xl bg-charcoal p-7 text-white">
            <div>
              <h3 className="font-display text-lg font-semibold">
                {forPatients.access.title}
              </h3>
              <p className="mt-3 leading-relaxed text-sage">
                {forPatients.access.body}
              </p>
            </div>
            <SpineDivider tone="dark" className="mt-8 justify-start" />
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ========================================================================== */
/* Security                                                                   */
/* ========================================================================== */

function Tick() {
  return (
    <span
      aria-hidden="true"
      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal"
    >
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path
          d="M2.5 6.4 4.7 8.6 9.5 3.8"
          stroke="#FFFFFF"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function Security() {
  return (
    <Section id="security">
      <Container>
        <div className="overflow-hidden rounded-3xl bg-white shadow-rest">
          <div className="p-8 sm:p-12 lg:p-16">
            <SectionHeading
              eyebrow={security.eyebrow}
              heading={security.heading}
              lede={security.lede}
            />

            <div className="mt-14 grid gap-x-12 gap-y-9 sm:grid-cols-2">
              {security.items.map((item, i) => (
                <div
                  key={item.title}
                  className="reveal flex gap-4"
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <Tick />
                  <div>
                    <h3 className="font-display text-base font-semibold leading-snug text-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-charcoal/72">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="reveal mt-14 rounded-2xl bg-ivory p-6 text-sm leading-relaxed text-charcoal/72 sm:p-7">
              {security.posture}
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ========================================================================== */
/* Closing CTA                                                                */
/* ========================================================================== */

export function ClosingCta() {
  return (
    <Section className="overflow-hidden bg-teal">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-[-18rem] left-[-12rem] h-[40rem] w-[40rem] rounded-full bg-white/8" />
        <div className="absolute right-[-14rem] bottom-[-22rem] h-[36rem] w-[36rem] rounded-full bg-aqua/25" />
      </div>

      <Container className="relative">
        <div className="flex flex-col items-center text-center">
          <LogoReversed width={150} className="reveal h-12 w-auto" />
          <h2 className="reveal mt-10 max-w-2xl text-3xl leading-[1.12] text-white sm:text-4xl lg:text-[2.9rem]">
            {closing.heading}
          </h2>
          <p className="reveal mt-6 max-w-xl text-lg leading-relaxed text-white">
            {closing.lede}
          </p>
          <div className="reveal mt-11">
            <CtaBlock tone="dark" align="center" />
          </div>
        </div>
      </Container>
    </Section>
  );
}
