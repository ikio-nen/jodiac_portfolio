import { useEffect, useRef, useState } from "react";

type Props = {
  /** Final value as it should read on the page, e.g. "20+", "95%", "03+". */
  value: string;
  duration?: number;
};

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export default function CountUp({ value, duration = 1400 }: Props) {
  const match = /^(\d+)(.*)$/.exec(value);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : value;
  const pad = match ? match[1].length : 0;

  const format = (n: number) => String(n).padStart(pad, "0") + suffix;

  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(() => (match ? format(0) : value));

  useEffect(() => {
    if (!match) return;
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }

    let raf = 0;

    const run = () => {
      window.cancelAnimationFrame(raf);
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        setDisplay(t < 1 ? format(Math.round(target * easeOut(t))) : value);
        if (t < 1) raf = window.requestAnimationFrame(step);
      };
      raf = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            run();
          } else {
            window.cancelAnimationFrame(raf);
            setDisplay(format(0));
          }
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration]);

  return (
    <span ref={ref}>
      <span aria-hidden="true">{display}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
