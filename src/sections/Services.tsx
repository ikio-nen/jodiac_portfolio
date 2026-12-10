import { useState } from "react";
import Decor from "../components/Decor";
import Reveal from "../components/Reveal";
import { SERVICES } from "../data/site";

export default function Services() {
  const [openId, setOpenId] = useState<string | null>(SERVICES[0].id);

  return (
    <section className="services section" id="services">
      <Decor variant="ribbon" />
      <div className="shell">
        <Reveal>
          <div className="section-top section-top--light">
            <p className="mono kicker">✦ Our services</p>
            <h2 className="display section-title">
              Unlock success
              <br />
              with us at <span className="script">Jodiac</span><span className="script-dot">.</span>
            </h2>
            <div className="section-top__aside">
              <a className="btn btn--yellow" href="#book" data-cursor="Book a gig">
                Book A Gig!
                <span className="btn__arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </Reveal>

        <div className="services__list">
          {SERVICES.map((service, index) => {
            const open = openId === service.id;
            return (
              <Reveal key={service.id} delay={index * 50}>
                <div className={`service ${open ? "is-open" : ""}`}>
                  <button
                    type="button"
                    className="service__head"
                    aria-expanded={open}
                    aria-controls={`service-panel-${service.id}`}
                    onClick={() => setOpenId(open ? null : service.id)}
                    data-cursor={open ? "Close" : "Open"}
                  >
                    <span className="display service__title">{service.title}</span>
                    <span className="service__icon" aria-hidden="true">{open ? "−" : "+"}</span>
                  </button>

                  <div id={`service-panel-${service.id}`} className="service__panel" hidden={!open}>
                    <div className="service__inner">
                      <p className="service__blurb">{service.blurb}</p>
                      <ol className="service__points">
                        {service.points.map((point, pointIndex) => (
                          <li key={point}>
                            <span className="mono">{String(pointIndex + 1).padStart(2, "0")}</span>
                            {point}
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
