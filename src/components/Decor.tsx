import type { ReactElement } from "react";

type Variant = "sun" | "ribbon" | "arcs";

/**
 * Poster marks in yellow or white: a halftone sun, a field of flowing ribbons
 * and a set of orbit arcs. They sit behind the content, never catch the
 * pointer and never move. Each section sets size, place and opacity.
 */

function Sun() {
  const dots: ReactElement[] = [];

  // Rings of dots that shrink as they move out: a printed halftone disc.
  for (let ring = 1; ring <= 11; ring++) {
    const radius = ring * 17;
    const count = Math.max(6, Math.round((Math.PI * 2 * radius) / 15));
    const size = Math.max(0.7, 3.2 * (1 - ring / 13));

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + ring * 0.14;
      dots.push(
        <circle
          key={`${ring}-${i}`}
          cx={200 + Math.cos(angle) * radius}
          cy={200 + Math.sin(angle) * radius}
          r={size}
          fill="currentColor"
          stroke="none"
        />
      );
    }
  }

  return (
    <>
      {dots}
      <circle cx="200" cy="200" r="4" fill="currentColor" stroke="none" />
      <circle cx="200" cy="200" r="196" strokeWidth="1" />
    </>
  );
}

const RIBBONS = Array.from({ length: 8 }, (_, i) => {
  const y = 118 + i * 21;
  const lift = 34 + i * 3;
  return `M -30 ${y} C 60 ${y - lift}, 150 ${y + lift}, 250 ${y} S 380 ${y - lift * 0.7}, 440 ${y}`;
});

export default function Decor({
  variant,
  className = "",
}: {
  variant: Variant;
  className?: string;
}) {
  return (
    <svg
      className={`decor decor--${variant} ${className}`.trim()}
      viewBox="0 0 400 400"
      aria-hidden="true"
      focusable="false"
    >
      {variant === "sun" ? <Sun /> : null}

      {variant === "ribbon" ? (
        <>
          {RIBBONS.map((d, i) => (
            <path key={d} d={d} opacity={0.35 + i * 0.075} />
          ))}
        </>
      ) : null}

      {variant === "arcs" ? (
        <>
          <ellipse cx="200" cy="200" rx="192" ry="74" transform="rotate(-26 200 200)" />
          <ellipse cx="200" cy="200" rx="150" ry="56" transform="rotate(22 200 200)" />
          <ellipse cx="200" cy="200" rx="108" ry="40" transform="rotate(-6 200 200)" />
          <circle cx="200" cy="200" r="6" fill="currentColor" stroke="none" />
        </>
      ) : null}
    </svg>
  );
}
