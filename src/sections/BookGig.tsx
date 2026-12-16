import { useRef, useState, type CSSProperties, type FormEvent } from "react";
import Reveal from "../components/Reveal";
import { BUDGET, PROJECT_TYPES, STUDIO } from "../data/site";
import { submitLead } from "../lib/leads";
import { useLiquidGlassRoot } from "../lib/liquidGlass";

type Status = "idle" | "sending" | "sent" | "error";

const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const BOOK_FORM_CONFIG = JSON.stringify({ cornerRadius: 20 });

export default function BookGig() {
  const bookRef = useRef<HTMLElement>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [budget, setBudget] = useState(BUDGET.start);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [trap, setTrap] = useState("");

  useLiquidGlassRoot(bookRef, "[data-lg]", [status === "sent"]);

  const budgetPercent = ((budget - BUDGET.min) / (BUDGET.max - BUDGET.min)) * 100;

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (name.trim().length < 2) {
      setStatus("error");
      setError("Please add your name so we know who we're replying to.");
      return;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      setStatus("error");
      setError("That email doesn't look right — check it and try again.");
      return;
    }
    if (message.trim().length < 10) {
      setStatus("error");
      setError("Tell us a little more about the project (at least a sentence).");
      return;
    }

    setStatus("sending");
    setError("");

    const result = await submitLead({ name, email, projectType, budget, message }, trap);

    if (result.ok) {
      setStatus("sent");
      setName("");
      setEmail("");
      setProjectType(PROJECT_TYPES[0]);
      setBudget(BUDGET.start);
      setMessage("");
      setTrap("");
      return;
    }

    setStatus("error");
    setError(
      result.error ||
        `We couldn't send that from here. Please email ${STUDIO.email} and we'll pick it up right away.`
    );
  };

  return (
    <section className="book section" id="book" ref={bookRef}>
      <div className="section-backdrop" aria-hidden="true">
        <img className="section-backdrop__img book__backdrop-img" src="/bg/story-water.webp" alt="" loading="lazy" />
        <div className="section-backdrop__scrim section-backdrop__scrim--book" />
      </div>

      <Reveal className="book__intro">
        <p className="mono kicker">✦ Book a gig</p>
        <h2 className="display section-title">
          <span className="accent">Ideas to life</span>
          <br />
          book a gig today!
        </h2>
        <p className="book__headline display">Share your ideas!</p>
        <p className="book__copy">
          Book a gig now and bring your project to life. Fill out the form and our team will
          reach out within 2–3 business days with all the details.
        </p>

        <ul className="book__reassure">
          <li>
            <span className="mono">01</span> No obligation, no hard sell
          </li>
          <li>
            <span className="mono">02</span> Fixed scope, fixed price
          </li>
          <li>
            <span className="mono">03</span> Reply within 2–3 business days
          </li>
        </ul>

        <div className="book__direct">
          <span className="mono">Prefer email?</span>
          <a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>
        </div>
      </Reveal>

      {status === "sent" ? (
        <div className="book__success glass-panel" role="status" data-lg="panel" data-config={BOOK_FORM_CONFIG}>
          <span className="book__success-mark" aria-hidden="true">✦</span>
          <h3 className="display">Enquiry received</h3>
          <p>
            Thanks for reaching out. We&rsquo;ll come back to you within 2–3 business days
            with next steps and a rough estimate.
          </p>
          <button type="button" className="btn btn--ghost" onClick={() => setStatus("idle")}>
            Send another enquiry
          </button>
        </div>
      ) : (
        <form
          className="book__form glass-panel"
          onSubmit={onSubmit}
          noValidate
          data-lg="panel"
          data-config={BOOK_FORM_CONFIG}
        >
                {/* Honeypot: hidden from people and assistive tech, filled only by bots. */}
                <div className="hp-field" aria-hidden="true">
                  <label htmlFor="field-company">Company</label>
                  <input
                    id="field-company"
                    name="company"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={trap}
                    onChange={(event) => setTrap(event.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="field-name">
                    <span className="mono">01</span> Full Name
                  </label>
                  <input
                    id="field-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    autoComplete="name"
                    placeholder="Ada Lovelace"
                  />
                </div>

                <div className="field">
                  <label htmlFor="field-email">
                    <span className="mono">02</span> E-mail
                  </label>
                  <input
                    id="field-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                    placeholder="you@company.com"
                  />
                </div>

                <div className="field">
                  <label htmlFor="field-type">
                    <span className="mono">03</span> What do you need?
                  </label>
                  <select
                    id="field-type"
                    name="projectType"
                    value={projectType}
                    onChange={(event) => setProjectType(event.target.value)}
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field field--range">
                  <label htmlFor="field-budget">
                    <span className="mono">04</span> Your budget
                    <span className="field__value">₹{budget.toLocaleString("en-IN")}</span>
                  </label>
                  <input
                    id="field-budget"
                    name="budget"
                    type="range"
                    min={BUDGET.min}
                    max={BUDGET.max}
                    step={BUDGET.step}
                    value={budget}
                    style={{ "--fill": `${budgetPercent}%` } as CSSProperties}
                    onChange={(event) => setBudget(Number(event.target.value))}
                  />
                  <div className="field__scale mono">
                    <span>₹{BUDGET.min.toLocaleString("en-IN")}</span>
                    <span>₹{BUDGET.max.toLocaleString("en-IN")}+</span>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="field-message">
                    <span className="mono">05</span> Your message
                  </label>
                  <textarea
                    id="field-message"
                    name="message"
                    rows={3}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="A little about the project, your timeline, and any links."
                  />
                </div>

                {status === "error" ? (
                  <p className="book__error" role="alert">
                    {error}
                  </p>
                ) : null}

                <div className="book__actions">
                  <button
                    type="submit"
                    className="btn btn--yellow"
                    disabled={status === "sending"}
                    data-cursor="hover"
                  >
                    {status === "sending" ? "Sending…" : "Send an Inquiry"}
                  </button>
                  <a
                    className="book__round"
                    href={`mailto:${STUDIO.email}`}
                    aria-label="Email us instead"
                    data-cursor="Email"
                  >
                    ↗
                  </a>
                </div>

          <p className="book__note">
            Enquiries save to Cloudflare D1 in production (and local browser demo storage in dev).
          </p>
        </form>
      )}
    </section>
  );
}
