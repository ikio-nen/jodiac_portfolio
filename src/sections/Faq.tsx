import { useState } from "react";
import Decor from "../components/Decor";
import Reveal from "../components/Reveal";
import { FAQS, STUDIO } from "../data/site";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="faq section" id="faq">
      <Decor variant="constellations" />
      <Decor variant="compass" />
      <div className="shell faq__grid">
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

        <div className="faq__list">
          {FAQS.map((item, index) => {
            const open = openIndex === index;
            return (
              <div className={`faq__item ${open ? "is-open" : ""}`} key={item.q}>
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
        </div>
      </div>
    </section>
  );
}
