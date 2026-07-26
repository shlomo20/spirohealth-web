/**
 * Brand primitives.
 *
 * The logo lockups are the supplied SVG assets, rendered as-is — never
 * re-typeset, recoloured or restretched. The spine mark is reproduced inline
 * (identical geometry to public/brand/logos/spiro-mark.svg) so it can be used
 * as a motif and animated; its colours are unchanged.
 */

const LOGO_RATIO = 419 / 240;

/** Vertebrae of the spine mark, top to bottom. Geometry from spiro-mark.svg. */
export const VERTEBRAE = [
  { cx: 208.5, cy: 16, rx: 11, ry: 11.5, fill: "#72AEB0" },
  { cx: 209, cy: 43.5, rx: 5.5, ry: 6, fill: "#72AEB0" },
  { cx: 212, cy: 62, rx: 8.5, ry: 8.5, fill: "#2F7E84" },
  { cx: 218, cy: 82, rx: 8.5, ry: 8.5, fill: "#2F7E84" },
  { cx: 221, cy: 104.5, rx: 11.5, ry: 12, fill: "#2F7E84" },
  { cx: 218.5, cy: 127.5, rx: 9, ry: 9, fill: "#2F7E84" },
  { cx: 214, cy: 148, rx: 10.5, ry: 10.5, fill: "#2F7E84" },
  { cx: 208.5, cy: 169.5, rx: 9, ry: 9, fill: "#272B31" },
  { cx: 203.5, cy: 217.5, rx: 5, ry: 5, fill: "#272B31" },
  { cx: 206.5, cy: 231.5, rx: 4, ry: 4, fill: "#272B31" },
] as const;

/**
 * The standalone spine mark. `animated` staggers the vertebrae in once on
 * mount — used a single time, in the hero.
 */
export function SpineMark({
  height = 240,
  className,
  animated = false,
}: {
  height?: number;
  className?: string;
  animated?: boolean;
}) {
  return (
    <svg
      viewBox="190 0 48 240"
      height={height}
      width={(48 / 240) * height}
      className={className}
      role="img"
      aria-label="Spiro Health"
    >
      {VERTEBRAE.map((v, i) => (
        <ellipse
          key={i}
          cx={v.cx}
          cy={v.cy}
          rx={v.rx}
          ry={v.ry}
          fill={v.fill}
          style={
            animated
              ? {
                  animation: `var(--animate-vertebra)`,
                  animationDelay: `${180 + i * 70}ms`,
                }
              : undefined
          }
        />
      ))}
    </svg>
  );
}

/** Primary full lockup — for ivory and white fields only. */
export function Logo({
  width = 148,
  className,
  priority,
}: {
  width?: number;
  className?: string;
  priority?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/logos/logo-spiro.svg"
      alt="Spiro Health"
      width={width}
      height={Math.round(width / LOGO_RATIO)}
      className={className}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}

/** Reversed lockup — for teal and charcoal fields only. */
export function LogoReversed({
  width = 148,
  className,
}: {
  width?: number;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/logos/logo-spiro-reversed.svg"
      alt="Spiro Health"
      width={width}
      height={Math.round(width / LOGO_RATIO)}
      className={className}
      decoding="async"
    />
  );
}

/**
 * A short run of vertebrae used as a section divider. Purely decorative —
 * proportions and spacing are preserved from the mark.
 */
export function SpineDivider({
  tone = "light",
  className = "",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const dots =
    tone === "dark"
      ? ["#BFD8D6", "#BFD8D6", "#FFFFFF", "#BFD8D6", "#BFD8D6"]
      : ["#BFD8D6", "#72AEB0", "#2F7E84", "#72AEB0", "#BFD8D6"];

  return (
    <div
      className={`flex items-center justify-center gap-2 ${className}`}
      aria-hidden="true"
    >
      {dots.map((fill, i) => (
        <span
          key={i}
          className="block rounded-full"
          style={{
            width: i === 2 ? 9 : i === 1 || i === 3 ? 7 : 5,
            height: i === 2 ? 9 : i === 1 || i === 3 ? 7 : 5,
            backgroundColor: fill,
          }}
        />
      ))}
    </div>
  );
}
