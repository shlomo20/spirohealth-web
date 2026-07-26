/**
 * Illustrations. Everything here is drawn by hand in the eight brand colours.
 *
 * IMPORTANT: none of this is a screenshot of the application, and no value
 * shown is real or derived from a real record. The curves, bars and chips are
 * abstract shapes chosen to read as "a history across time" — they carry no
 * clinical meaning and are labelled as illustrative wherever they appear.
 */

type Point = readonly [number, number];

/**
 * Catmull-Rom through the given points, emitted as cubic beziers. Gives a
 * smooth curve that actually passes through each point.
 */
function smoothPath(points: readonly Point[]): string {
  if (points.length < 2) return "";
  const d: string[] = [`M ${points[0][0]} ${points[0][1]}`];

  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? points[i + 1];

    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;

    d.push(
      `C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2[0]} ${p2[1]}`,
    );
  }
  return d.join(" ");
}

const X = [60, 117, 175, 232, 290, 347, 405, 462, 520];

const SERIES = {
  /** reads as a symptom burden easing across the year */
  symptom: X.map(
    (x, i) => [x, [96, 124, 104, 152, 176, 158, 204, 214, 230][i]] as Point,
  ),
  /** reads as a marker climbing back into range */
  marker: X.map(
    (x, i) => [x, [226, 206, 216, 176, 162, 136, 142, 112, 100][i]] as Point,
  ),
  /** a quieter third series */
  third: X.map(
    (x, i) => [x, [170, 159, 179, 151, 141, 153, 129, 134, 121][i]] as Point,
  ),
};

/**
 * The hero illustration: three normalised series on one shared time axis,
 * event ticks for visits, and a medication strip underneath — the core idea
 * of the product in one picture.
 */
export function TrendsArt({ className }: { className?: string }) {
  const symptom = smoothPath(SERIES.symptom);
  const marker = smoothPath(SERIES.marker);
  const third = smoothPath(SERIES.third);

  return (
    <svg
      viewBox="0 0 580 400"
      className={className}
      role="img"
      aria-label="Illustration: three health measures plotted on one shared time axis, with visit markers and a medication strip beneath. Sample shapes only — not real patient data."
    >
      <defs>
        <linearGradient id="fadeTeal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2F7E84" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#2F7E84" stopOpacity="0" />
        </linearGradient>
        <clipPath id="plotClip">
          <rect x="52" y="46" width="480" height="220" rx="8" />
        </clipPath>
      </defs>

      {/* panel */}
      <rect x="0" y="0" width="580" height="400" rx="20" fill="#FFFFFF" />

      {/* horizontal grid */}
      <g stroke="#E7EAEC" strokeWidth="1">
        {[70, 118, 166, 214, 262].map((y) => (
          <line key={y} x1="52" y1={y} x2="532" y2={y} />
        ))}
      </g>

      {/* visit event ticks */}
      <g clipPath="url(#plotClip)">
        {[117, 290, 462].map((x) => (
          <g key={x}>
            <line
              x1={x}
              y1="52"
              x2={x}
              y2="262"
              stroke="#BFD8D6"
              strokeWidth="1.5"
              strokeDasharray="3 5"
            />
            <circle cx={x} cy="52" r="3.5" fill="#BFD8D6" />
          </g>
        ))}
      </g>

      {/* area under the primary series */}
      <path
        d={`${symptom} L 520 266 L 60 266 Z`}
        fill="url(#fadeTeal)"
        clipPath="url(#plotClip)"
      />

      {/* series */}
      <path
        d={third}
        fill="none"
        stroke="#6C7680"
        strokeWidth="1.75"
        strokeDasharray="5 6"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d={marker}
        fill="none"
        stroke="#72AEB0"
        strokeWidth="2.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={symptom}
        fill="none"
        stroke="#2F7E84"
        strokeWidth="3.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* data points on the primary series */}
      {SERIES.symptom.map(([cx, cy]) => (
        <circle
          key={cx}
          cx={cx}
          cy={cy}
          r="4.5"
          fill="#FFFFFF"
          stroke="#2F7E84"
          strokeWidth="2.5"
        />
      ))}

      {/* one emphasised reading */}
      <circle cx="290" cy="176" r="9" fill="#2F7E84" opacity="0.14" />
      <circle
        cx="290"
        cy="176"
        r="5.5"
        fill="#2F7E84"
        stroke="#FFFFFF"
        strokeWidth="2"
      />

      {/* axis */}
      <line x1="52" y1="286" x2="532" y2="286" stroke="#E7EAEC" strokeWidth="1.5" />

      {/* medication strip — which treatments were running when */}
      <g>
        {[
          { y: 306, x: 60, w: 250, fill: "#2F7E84" },
          { y: 306, x: 330, w: 190, fill: "#2F7E84", opacity: 0.55 },
          { y: 332, x: 118, w: 344, fill: "#72AEB0" },
          { y: 358, x: 175, w: 120, fill: "#BFD8D6" },
          { y: 358, x: 355, w: 165, fill: "#BFD8D6" },
        ].map((bar, i) => (
          <rect
            key={i}
            x={bar.x}
            y={bar.y}
            width={bar.w}
            height="12"
            rx="6"
            fill={bar.fill}
            opacity={bar.opacity ?? 1}
          />
        ))}
      </g>
    </svg>
  );
}

/** Document in, structured data out — with the review step made explicit. */
export function ExtractionArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 240"
      className={className}
      role="img"
      aria-label="Illustration: a document on the left, structured rows on the right, with a review step between them. Sample shapes only — not real patient data."
    >
      {/* source document */}
      <g>
        <rect
          x="16"
          y="30"
          width="132"
          height="180"
          rx="10"
          fill="#FFFFFF"
          stroke="#E7EAEC"
          strokeWidth="1.5"
        />
        <rect x="34" y="52" width="72" height="8" rx="4" fill="#272B31" />
        <g fill="#E7EAEC">
          {[74, 90, 106, 130, 146, 162, 178].map((y) => (
            <rect
              key={y}
              x="34"
              y={y}
              width={y === 130 ? 62 : y === 178 ? 54 : 96}
              height="7"
              rx="3.5"
            />
          ))}
        </g>
        <rect x="34" y="112" width="42" height="7" rx="3.5" fill="#BFD8D6" />
      </g>

      {/* flow */}
      <g stroke="#BFD8D6" strokeWidth="2" strokeLinecap="round">
        <line x1="158" y1="120" x2="186" y2="120" strokeDasharray="2 7" />
        <line x1="234" y1="120" x2="262" y2="120" strokeDasharray="2 7" />
      </g>

      {/* the human review step */}
      <circle cx="210" cy="120" r="24" fill="#2F7E84" />
      <circle cx="210" cy="112" r="7.5" fill="#FFFFFF" />
      <path
        d="M196 138c2.6-8 7.6-12 14-12s11.4 4 14 12z"
        fill="#FFFFFF"
      />

      {/* structured output */}
      <g>
        <rect
          x="272"
          y="46"
          width="132"
          height="148"
          rx="10"
          fill="#FFFFFF"
          stroke="#E7EAEC"
          strokeWidth="1.5"
        />
        {[68, 100, 132, 164].map((y, i) => (
          <g key={y}>
            <circle cx="292" cy={y} r="5" fill={i === 1 ? "#2F7E84" : "#72AEB0"} />
            <rect x="306" y={y - 8} width="52" height="7" rx="3.5" fill="#272B31" />
            <rect
              x="306"
              y={y + 3}
              width="76"
              height="6"
              rx="3"
              fill="#E7EAEC"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** A month of activity as tinted day chips. */
export function CalendarArt({ className }: { className?: string }) {
  const tones: Record<number, string> = {
    3: "#BFD8D6",
    5: "#2F7E84",
    9: "#BFD8D6",
    12: "#72AEB0",
    13: "#BFD8D6",
    17: "#2F7E84",
    18: "#BFD8D6",
    22: "#72AEB0",
    25: "#BFD8D6",
    26: "#72AEB0",
    30: "#2F7E84",
  };

  return (
    <svg
      viewBox="0 0 300 220"
      className={className}
      role="img"
      aria-label="Illustration: a month grid with some days tinted to show activity. Sample shapes only — not real patient data."
    >
      <g>
        {Array.from({ length: 35 }).map((_, i) => {
          const col = i % 7;
          const row = Math.floor(i / 7);
          const fill = tones[i];
          return (
            <rect
              key={i}
              x={10 + col * 41}
              y={10 + row * 41}
              width="33"
              height="33"
              rx="9"
              fill={fill ?? "#FFFFFF"}
              stroke={fill ? "none" : "#E7EAEC"}
              strokeWidth="1.5"
            />
          );
        })}
      </g>
    </svg>
  );
}

/* ---------------------------------------------------------------------------
   Feature glyphs — 32×32, built from the same circle-and-rounded-rect language
   as the spine mark. Stroke-based so they stay crisp at any size.
--------------------------------------------------------------------------- */

type GlyphProps = { className?: string };

function Glyph({
  children,
  className,
}: GlyphProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      stroke="#2F7E84"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const glyphs = {
  record: (p: GlyphProps) => (
    <Glyph {...p}>
      <rect x="5" y="4" width="22" height="24" rx="4" />
      <line x1="5" y1="11" x2="27" y2="11" />
      <circle cx="11" cy="18" r="2.4" fill="#2F7E84" stroke="none" />
      <line x1="17" y1="18" x2="23" y2="18" />
      <line x1="11" y1="23.5" x2="23" y2="23.5" />
    </Glyph>
  ),
  trends: (p: GlyphProps) => (
    <Glyph {...p}>
      <path d="M5 22c4-1 5.5-9 9-9s5 7 9 5.5S27 10 27 10" />
      <line x1="5" y1="27" x2="27" y2="27" />
      <circle cx="14" cy="13" r="2.2" fill="#2F7E84" stroke="none" />
    </Glyph>
  ),
  extraction: (p: GlyphProps) => (
    <Glyph {...p}>
      <rect x="4" y="5" width="13" height="17" rx="3" />
      <line x1="8" y1="10" x2="13" y2="10" />
      <line x1="8" y1="14" x2="13" y2="14" />
      <path d="M20 16h7" />
      <path d="M24 13l3 3-3 3" />
      <circle cx="24" cy="25" r="2.2" fill="#2F7E84" stroke="none" />
    </Glyph>
  ),
  flags: (p: GlyphProps) => (
    <Glyph {...p}>
      <circle cx="16" cy="16" r="11" />
      <line x1="16" y1="10.5" x2="16" y2="17" />
      <circle cx="16" cy="21.5" r="1.6" fill="#2F7E84" stroke="none" />
    </Glyph>
  ),
  forms: (p: GlyphProps) => (
    <Glyph {...p}>
      <rect x="5" y="5" width="22" height="22" rx="4" />
      <line x1="5" y1="12.5" x2="27" y2="12.5" />
      <line x1="12.5" y1="12.5" x2="12.5" y2="27" />
      <circle cx="20" cy="19" r="2" fill="#2F7E84" stroke="none" />
    </Glyph>
  ),
  careplans: (p: GlyphProps) => (
    <Glyph {...p}>
      <path d="M8 4h16a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z" />
      <line x1="10.5" y1="11" x2="21.5" y2="11" />
      <line x1="10.5" y1="16" x2="21.5" y2="16" />
      <circle cx="12" cy="21.5" r="2" fill="#2F7E84" stroke="none" />
      <line x1="17" y1="21.5" x2="21.5" y2="21.5" />
    </Glyph>
  ),
  messaging: (p: GlyphProps) => (
    <Glyph {...p}>
      <path d="M5 12a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v3a5 5 0 0 1-5 5h-6l-5 4v-4a5 5 0 0 1-2-4z" />
      <circle cx="24" cy="23" r="4" />
    </Glyph>
  ),
  scheduling: (p: GlyphProps) => (
    <Glyph {...p}>
      <rect x="5" y="7" width="22" height="20" rx="4" />
      <line x1="5" y1="13" x2="27" y2="13" />
      <line x1="11" y1="4" x2="11" y2="8" />
      <line x1="21" y1="4" x2="21" y2="8" />
      <circle cx="12" cy="19" r="2.2" fill="#2F7E84" stroke="none" />
      <circle cx="20" cy="19" r="2.2" fill="#BFD8D6" stroke="none" />
    </Glyph>
  ),
  roles: (p: GlyphProps) => (
    <Glyph {...p}>
      <circle cx="16" cy="10" r="4.5" />
      <circle cx="7.5" cy="22" r="3.5" />
      <circle cx="24.5" cy="22" r="3.5" />
      <path d="M16 14.5v4M16 18.5l-6 1.5M16 18.5l6 1.5" />
    </Glyph>
  ),
} as const;

export type GlyphName = keyof typeof glyphs;
