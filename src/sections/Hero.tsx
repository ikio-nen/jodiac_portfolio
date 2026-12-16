import { useRef } from "react";
import Decor from "../components/Decor";
import { STUDIO } from "../data/site";
import { useLiquidGlassRoot } from "../lib/liquidGlass";

const HERO_BTN_CONFIG = JSON.stringify({ button: true, cornerRadius: 40 });

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  useLiquidGlassRoot(heroRef, "[data-lg]");

  return (
    <section className="hero" id="top" ref={heroRef}>
      <div className="section-backdrop hero__art" aria-hidden="true">
        <img
          className="section-backdrop__img hero__art-img"
          src="/brand/hero-art.webp"
          alt=""
          width={1344}
          height={756}
          fetchPriority="high"
        />
        <div className="section-backdrop__scrim section-backdrop__scrim--hero" />
      </div>
      <Decor variant="constellations" />
      <Decor variant="compass" />

      <div className="shell hero__shell">
        <div className="hero__meta">
          <span className="mono">✦ Independent design &amp; web studio</span>
          <span className="mono">Kolkata, IN · Est. {STUDIO.founded}</span>
        </div>

        <h1 className="hero__title display">
          <span className="hero__line hero__line--accent">Next-Gen</span>
          <span className="hero__line">Web Solutions</span>
        </h1>

        <div className="hero__foot">
          <p className="hero__copy">
            Jodiac embodies creativity, innovation, and seamless digital experiences — blending
            aesthetics with functionality. We design brands and websites that make ambitious teams
            look like the category leader.
          </p>
        </div>
      </div>

      <a
        className="btn btn--yellow hero__cta"
        href="#book"
        data-cursor="Book a gig"
        data-lg="button"
        data-config={HERO_BTN_CONFIG}
      >
        Book a Gig
        <span className="btn__arrow" aria-hidden="true">↗</span>
      </a>

      <div className="hero__ticker" aria-hidden="true">
        <div className="hero__ticker-track">
          {Array.from({ length: 2 }).map((_, copy) => (
            <span key={copy} className="hero__ticker-group">
              Branding <i>✦</i> UI/UX <i>✦</i> Web Development <i>✦</i> Merch <i>✦</i> Art Direction <i>✦</i>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
