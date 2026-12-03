import Magnetic from "../components/Magnetic";
import { STUDIO } from "../data/site";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="shell">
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

          <div className="hero__actions">
            <Magnetic>
              <a className="btn btn--yellow" href="#book" data-cursor="Book a gig">
                Book a Gig
                <span className="btn__arrow" aria-hidden="true">↗</span>
              </a>
            </Magnetic>

            <a className="orbit" href="#work" aria-label="View our work" data-cursor="See the work">
              <svg className="orbit__ring" viewBox="0 0 140 140" aria-hidden="true">
                <defs>
                  <path
                    id="orbit-path"
                    d="M70,70 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0"
                  />
                </defs>
                <text>
                  <textPath href="#orbit-path" startOffset="0">
                    VIEW OUR WORK · VIEW OUR WORK ·
                  </textPath>
                </text>
              </svg>
              <span className="orbit__arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>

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
