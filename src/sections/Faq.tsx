import { useRef, useState } from "react";
import Decor from "../components/Decor";
import Reveal from "../components/Reveal";
import { FAQS, STUDIO } from "../data/site";
import { useLiquidGlassRoot } from "../lib/liquidGlass";

const FAQ_CARD_CONFIG = JSON.stringify({ button: true, cornerRadius: 16 });

export default function Faq() {
  const faqRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useLiquidGlassRoot(faqRef, "[data-lg]");

  return (
    <section className="faq section" id="faq" ref={faqRef}>
      <div className="section-backdrop" aria-hidden="true">
        <img className="section-backdrop__img" src="/brand/editorial-art.webp" alt="" loading="lazy" />
        <div className="section-backdrop__scrim section-backdrop__scrim--faq" />
      </div>
      <Decor variant="constellations" />
      <Decor variant="compass" />

      <Reveal className="faq__intro">
        <p className="mono kicker">✦ Frequently asked questions</p>
        <h2 className="display section-title">
          The <span className="accent">solutions</span>
          <br />
          to your queries
        </h2>
        <p className="faq__note">
          Still unsure? Email{" "}
          <a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a> — a real person answers.
        </p>
      </Reveal>

      {FAQS.map((item, index) => {
        const open = openIndex === index;
        return (
          <div
            className={`faq__item ${open ? "is-open" : ""}`}
            key={item.q}
            data-lg="card"
            data-config={FAQ_CARD_CONFIG}
          >
            <button
              type="button"
              className="faq__question"
              aria-expanded={open}
              aria-controls={`faq-answer-${index}`}
              onClick={() => setOpenIndex(open ? null : index)}
            >
              <span>{item.q}</span>
              <span className="faq__icon" aria-hidden="true">{open ? "−" : "+"}</span>
            </button>
            <div id={`faq-answer-${index}`} className="faq__answer" hidden={!open}>
              <p>{item.a}</p>
            </div>
          </div>
        );
      })}
    </section>
  );
}
