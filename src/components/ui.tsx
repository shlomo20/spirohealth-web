import type { ReactNode } from "react";
import { cta } from "@/content/site";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-6 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

/**
 * Surface tones.
 *
 * Colour here is constrained by measured contrast, not taste. Against the ivory
 * canvas the brand's own recommendations fall short of WCAG AA for small text —
 * slate gray lands at 4.28:1 and teal at 4.38:1, both under the 4.5 threshold —
 * and sage on teal is only 3.16:1. So: charcoal (at opacity, which keeps it in
 * palette) carries prose, teal is reserved for accents that are not small text,
 * and text on the teal field is white. Ratios are recorded in the README.
 */
type Tone = "light" | "sage" | "dark";

const TONE = {
  light: {
    eyebrow: "text-charcoal",
    heading: "text-charcoal",
    lede: "text-charcoal/72",
    dot: "#2F7E84",
  },
  sage: {
    eyebrow: "text-charcoal",
    heading: "text-charcoal",
    lede: "text-charcoal/75",
    dot: "#2F7E84",
  },
  dark: {
    eyebrow: "text-white",
    heading: "text-white",
    lede: "text-white",
    dot: "#BFD8D6",
  },
} as const;

/**
 * Section kicker: letter-spaced small caps, the brand's label style. The teal
 * accent is carried by a vertebra dot rather than by the text colour, because
 * teal type this small doesn't clear AA on ivory.
 */
export function Eyebrow({
  children,
  tone = "light",
  dot = true,
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  dot?: boolean;
  className?: string;
}) {
  return (
    <p
      className={`eyebrow flex items-center gap-2.5 ${TONE[tone].eyebrow} ${className}`}
    >
      {dot ? (
        <span
          aria-hidden="true"
          className="block h-1.5 w-1.5 shrink-0 rounded-full"
          style={{ backgroundColor: TONE[tone].dot }}
        />
      ) : null}
      {children}
    </p>
  );
}

/** Section heading block: eyebrow + h2 + lede, consistently proportioned. */
export function SectionHeading({
  eyebrow,
  heading,
  lede,
  tone = "light",
  align = "left",
  className = "",
}: {
  eyebrow: string;
  heading: string;
  lede?: string;
  tone?: Tone;
  align?: "left" | "center";
  className?: string;
}) {
  const t = TONE[tone];
  return (
    <div
      className={`reveal ${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      <Eyebrow tone={tone} className={align === "center" ? "justify-center" : ""}>
        {eyebrow}
      </Eyebrow>
      <h2 className={`mt-4 text-3xl leading-[1.12] sm:text-4xl lg:text-[2.75rem] ${t.heading}`}>
        {heading}
      </h2>
      {lede ? (
        <p className={`mt-5 text-lg leading-relaxed ${t.lede}`}>{lede}</p>
      ) : null}
    </div>
  );
}

/** Consistent vertical rhythm for every band on the page. */
export function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative py-24 sm:py-28 lg:py-32 ${className}`}>
      {children}
    </section>
  );
}

/**
 * The one conversion action on the site. There is deliberately no sign-up,
 * trial, pricing or email-capture variant of this component.
 */
export function LoginButton({
  variant = "solid",
  size = "md",
  className = "",
}: {
  variant?: "solid" | "onDark" | "quiet";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = {
    sm: "h-10 px-4 text-sm",
    md: "h-12 px-6 text-[0.95rem]",
    lg: "h-14 px-8 text-base",
  };

  const variants = {
    solid:
      "bg-charcoal text-white hover:bg-teal focus-visible:bg-teal shadow-rest hover:shadow-lift",
    onDark: "bg-white text-charcoal hover:bg-sage",
    quiet: "border border-mist bg-white text-charcoal hover:border-aqua",
  };

  return (
    <a
      href={cta.href}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-display font-semibold tracking-tight transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {cta.label}
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="translate-y-px"
      >
        <path
          d="M3 8h9M8.5 4.5 12 8l-3.5 3.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
}

/** Primary CTA plus the invitation-only explainer that must always follow it. */
export function CtaBlock({
  tone = "light",
  align = "left",
}: {
  tone?: "light" | "dark";
  align?: "left" | "center";
}) {
  const dark = tone === "dark";
  return (
    <div className={align === "center" ? "flex flex-col items-center" : ""}>
      <div
        className={`flex flex-wrap items-center gap-4 ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <LoginButton variant={dark ? "onDark" : "solid"} size="lg" />
        <a
          href={cta.href}
          className={`font-display text-[0.95rem] font-semibold underline decoration-1 underline-offset-[6px] transition-colors ${
            dark
              ? "text-white decoration-white/50 hover:decoration-white"
              : "text-charcoal decoration-aqua hover:decoration-charcoal"
          }`}
        >
          {cta.patientLink}
        </a>
      </div>
      <p
        className={`mt-5 max-w-md text-sm leading-relaxed ${
          align === "center" ? "text-center" : ""
        } ${dark ? "text-white" : "text-charcoal/70"}`}
      >
        {cta.note}
      </p>
    </div>
  );
}
