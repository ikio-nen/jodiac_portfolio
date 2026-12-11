import { useId } from "react";

type Variant = "ribbon" | "constellations" | "compass";

/**
 * Hand-drawn animated poster marks in yellow or chalk white.
 * Static geometry is hoisted outside render; CSS handles gentle motion.
 */

const RIBBONS = Array.from({ length: 8 }, (_, i) => {
  const y = 112 + i * 22;
  const lift = 36 + i * 3.5;
  const wobble = (i % 2 === 0 ? 1 : -1) * 8;
  return `M -30 ${y + wobble} C 64 ${y - lift}, 148 ${y + lift}, 248 ${y - wobble * 0.5} S 378 ${y - lift * 0.65}, 442 ${y + wobble * 0.4}`;
});

const COMPASS_TICKS = Array.from({ length: 36 }, (_, i) => {
  const angle = (i * 10 * Math.PI) / 180;
  const inner = i % 3 === 0 ? 142 : 152;
  const outer = 164;
  return {
    x1: Math.round((200 + Math.cos(angle) * inner) * 10) / 10,
    y1: Math.round((200 + Math.sin(angle) * inner) * 10) / 10,
    x2: Math.round((200 + Math.cos(angle) * outer) * 10) / 10,
    y2: Math.round((200 + Math.sin(angle) * outer) * 10) / 10,
    major: i % 9 === 0,
  };
});

const CONSTELLATION_LINES = [
  "M 76 118 L 138 78 L 214 96 L 266 56 L 348 84 L 412 48",
  "M 138 78 L 166 154 L 236 168 L 214 96",
  "M 520 72 L 594 114 L 668 82 L 732 138 L 654 186 L 594 114",
  "M 848 168 L 916 118 L 988 144 L 1064 92 L 1118 148 L 1034 218 L 988 144",
  "M 786 356 L 854 308 L 928 334 L 982 284 L 1062 326",
  "M 392 318 L 468 274 L 542 308 L 494 374 Z",
];

const CONSTELLATION_STARS = [
  { x: 76, y: 118, r: 2.8, delay: 0 },
  { x: 138, y: 78, r: 3.4, delay: -0.9 },
  { x: 214, y: 96, r: 2.5, delay: -1.7 },
  { x: 266, y: 56, r: 3.8, delay: -2.4 },
  { x: 348, y: 84, r: 2.6, delay: -3.1 },
  { x: 412, y: 48, r: 3.1, delay: -0.5 },
  { x: 166, y: 154, r: 2.4, delay: -2.1 },
  { x: 236, y: 168, r: 3.2, delay: -1.2 },
  { x: 520, y: 72, r: 3.0, delay: -1.8 },
  { x: 594, y: 114, r: 3.9, delay: -0.4 },
  { x: 668, y: 82, r: 2.6, delay: -2.9 },
  { x: 732, y: 138, r: 3.3, delay: -1.5 },
  { x: 654, y: 186, r: 2.4, delay: -3.6 },
  { x: 848, y: 168, r: 2.7, delay: -0.7 },
  { x: 916, y: 118, r: 3.6, delay: -2.2 },
  { x: 988, y: 144, r: 3.1, delay: -1.1 },
  { x: 1064, y: 92, r: 4.0, delay: -2.8 },
  { x: 1118, y: 148, r: 2.5, delay: -0.3 },
  { x: 1034, y: 218, r: 3.0, delay: -1.9 },
  { x: 786, y: 356, r: 2.6, delay: -2.6 },
  { x: 854, y: 308, r: 3.5, delay: -1.4 },
  { x: 928, y: 334, r: 2.8, delay: -3.3 },
  { x: 982, y: 284, r: 3.8, delay: -0.8 },
  { x: 1062, y: 326, r: 2.9, delay: -2.0 },
  { x: 392, y: 318, r: 2.5, delay: -1.3 },
  { x: 468, y: 274, r: 3.4, delay: -2.7 },
  { x: 542, y: 308, r: 2.7, delay: -0.6 },
  { x: 494, y: 374, r: 3.2, delay: -3.2 },
];

export default function Decor({
  variant,
  className = "",
}: {
  variant: Variant;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const filterId = `sketch-${uid}`;
  const viewBox = variant === "constellations" ? "0 0 1200 460" : "0 0 400 400";

  return (
    <svg
      className={`decor decor--${variant} ${className}`.trim()}
      viewBox={viewBox}
      preserveAspectRatio={variant === "constellations" ? "xMidYMid slice" : "xMidYMid meet"}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter id={filterId} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.032" numOctaves="2" seed="7" result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale="2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>

      <g filter={`url(#${filterId})`} strokeLinecap="round" strokeLinejoin="round">
        {variant === "ribbon" ? (
          <g className="decor__layer decor__layer--drift">
            {RIBBONS.map((d, i) => (
              <path
                key={d}
                className="decor__stroke"
                style={{ animationDelay: `${-i * 0.9}s` }}
                d={d}
                opacity={0.34 + i * 0.075}
                strokeWidth={i % 3 === 0 ? 1.55 : 1.05}
              />
            ))}
            <path
              className="decor__stroke decor__stroke--dash"
              d="M 18 88 C 110 54, 210 132, 344 74"
              opacity={0.42}
              strokeWidth={1.1}
            />
            <path
              className="decor__star"
              d="M 318 68 L 323 54 L 328 68 L 342 73 L 328 78 L 323 92 L 318 78 L 304 73 Z"
              strokeWidth={1.2}
              opacity={0.75}
            />
          </g>
        ) : null}

        {variant === "constellations" ? (
          <g className="decor__layer decor__layer--drift">
            {CONSTELLATION_LINES.map((d, i) => (
              <path
                key={d}
                className="decor__stroke decor__stroke--constellation"
                style={{ animationDelay: `${-i * 1.4}s` }}
                d={d}
                strokeWidth={1.15}
                opacity={0.62}
              />
            ))}
            <path
              className="decor__stroke decor__stroke--dash"
              d="M 48 258 C 290 148, 690 364, 1146 212"
              strokeWidth={1}
              opacity={0.38}
            />
            {CONSTELLATION_STARS.map((star) => (
              <g key={`${star.x}-${star.y}`} className="decor__star" style={{ animationDelay: `${star.delay}s` }}>
                <circle cx={star.x} cy={star.y} r={star.r} fill="currentColor" stroke="none" />
                <circle cx={star.x} cy={star.y} r={star.r * 2.5} strokeWidth={0.75} opacity={0.45} />
              </g>
            ))}
          </g>
        ) : null}

        {variant === "compass" ? (
          <g className="decor__compass">
            <g className="decor__layer decor__layer--orbit">
              <circle cx="200" cy="200" r="164" strokeWidth={1.2} opacity={0.55} />
              <circle cx="200" cy="200" r="134" className="decor__stroke decor__stroke--dash" strokeWidth={1} opacity={0.48} />
              {COMPASS_TICKS.map((tick, i) => (
                <line
                  key={i}
                  x1={tick.x1}
                  y1={tick.y1}
                  x2={tick.x2}
                  y2={tick.y2}
                  strokeWidth={tick.major ? 1.8 : 0.9}
                  opacity={tick.major ? 0.85 : 0.45}
                />
              ))}
            </g>

            <g className="decor__layer decor__layer--orbit-reverse" opacity={0.65}>
              <circle cx="200" cy="200" r="96" strokeWidth={1.1} />
              <path d="M 132 132 L 268 268 M 268 132 L 132 268" strokeWidth={0.85} opacity={0.45} />
            </g>

            <g className="decor__needle">
              <polygon points="200,56 214,200 200,184 186,200" fill="currentColor" stroke="none" opacity={0.85} />
              <polygon points="200,344 214,200 200,216 186,200" strokeWidth={1.2} opacity={0.65} />
              <polygon points="56,200 200,188 186,200 200,212" strokeWidth={1} opacity={0.55} />
              <polygon points="344,200 200,188 214,200 200,212" strokeWidth={1} opacity={0.55} />
              <circle cx="200" cy="200" r="7" fill="currentColor" stroke="none" />
              <circle cx="200" cy="200" r="15" strokeWidth={1.2} />
            </g>
          </g>
        ) : null}
      </g>
    </svg>
  );
}
