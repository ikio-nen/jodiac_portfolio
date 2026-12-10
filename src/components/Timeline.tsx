import { useEffect, useRef, useState } from "react";
import { imageSize, responsiveSrcSet, type StoryMilestone } from "../data/site";
import { useGlassPhysics } from "../lib/useGlassPhysics";

type Props = {
  items: StoryMilestone[];
};

function TimelineCard({ item }: { item: StoryMilestone }) {
  const { ref, handlers } = useGlassPhysics<HTMLDivElement>({
    maxTilt: 3.5,
    lift: -3,
    hoverScale: 1.008,
  });
  const size = item.image ? imageSize(item.image) : undefined;

  return (
    <div ref={ref} className="timeline__card glass-panel glass-panel--light" {...handlers}>
      <div className="timeline__body">
        <h4 className="display timeline__title">{item.title}</h4>
        <p className="timeline__text">{item.text}</p>
      </div>
      {item.image && size ? (
        <div className="timeline__media">
          <img
            src={item.image}
            srcSet={responsiveSrcSet(item.image)}
            sizes="(max-width: 780px) 280px, 190px"
            width={size.width}
            height={size.height}
            alt={item.title}
            loading="lazy"
            decoding="async"
          />
        </div>
      ) : null}
    </div>
  );
}

/** Vertical scroll-driven timeline story: fills its spine and lights milestones as you scroll down. */
export default function Timeline({ items }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [litCount, setLitCount] = useState(1);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      setLitCount(items.length);
      return;
    }

    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const triggerY = vh * 0.68;
      const total = rect.height || 1;
      const raw = (triggerY - rect.top) / total;
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);

      const children = el.querySelectorAll<HTMLElement>("[data-milestone]");
      let active = 0;
      children.forEach((node, idx) => {
        const r = node.getBoundingClientRect();
        if (r.top <= vh * 0.72) {
          active = idx + 1;
        }
      });
      setLitCount(Math.max(1, active));
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [items.length]);

  return (
    <div className="timeline" ref={wrapRef}>
      <div className="timeline__rail" aria-hidden="true">
        <div className="timeline__fill" style={{ transform: `scaleY(${progress})` }} />
        <div className="timeline__bead" style={{ top: `${progress * 100}%` }} />
      </div>

      <ol className="timeline__list">
        {items.map((item, index) => {
          const lit = index < litCount;
          return (
            <li
              key={item.year}
              data-milestone
              className={`timeline__item ${lit ? "is-lit" : ""}`}
            >
              <span className="timeline__node" aria-hidden="true" />
              <div className="timeline__meta">
                <span className="timeline__year">{item.year}</span>
                <span className="mono timeline__tag">{item.tag}</span>
              </div>
              <TimelineCard item={item} />
            </li>
          );
        })}
      </ol>
    </div>
  );
}
