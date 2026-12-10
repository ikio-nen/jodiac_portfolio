import { useState, type FormEvent } from "react";
import Decor from "../components/Decor";
import Modal from "../components/Modal";
import { STUDIO } from "../data/site";
import { subscribeToNewsletter } from "../lib/leads";
import { useGlassPhysics } from "../lib/useGlassPhysics";

type SubscribeState = { status: "idle" | "sending" | "done" | "error"; message: string };

export default function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [subscribe, setSubscribe] = useState<SubscribeState>({ status: "idle", message: "" });
  const emailCardGlass = useGlassPhysics<HTMLAnchorElement>({ maxTilt: 5, lift: -4, hoverScale: 1.015 });
  const gigCardGlass = useGlassPhysics<HTMLAnchorElement>({ maxTilt: 5, lift: -4, hoverScale: 1.015 });

  const onSubscribe = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      setSubscribe({ status: "error", message: "That email doesn't look right." });
      return;
    }
    setSubscribe({ status: "sending", message: "" });
    const result = await subscribeToNewsletter(email, trap);
    if (result.ok) {
      setSubscribe({ status: "done", message: "You're on the list. Talk soon ✦" });
      setEmail("");
      return;
    }
    setSubscribe({
      status: "error",
      message: result.error || `Couldn't subscribe just now — email ${STUDIO.email}.`,
    });
  };

  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="footer">
      <Decor variant="ribbon" />
      <div className="shell">
        <div className="footer__cta">
          <h2 className="display footer__cta-title">
            Let us collaborate
            <br />
            together.
          </h2>

          <div className="footer__cta-cards">
            <a
              ref={emailCardGlass.ref}
              className="cta-card glass-panel"
              href={`mailto:${STUDIO.email}`}
              data-cursor="Email us"
              {...emailCardGlass.handlers}
            >
              <span>Want to discuss through message?</span>
              <span className="cta-card__row">
                <span className="btn btn--yellow btn--sm">Email us</span>
                <span className="btn btn--circle" aria-hidden="true">↗</span>
              </span>
            </a>
            <a
              ref={gigCardGlass.ref}
              className="cta-card glass-panel"
              href="#book"
              data-cursor="Send inquiry"
              onClick={() => {
                window.setTimeout(() => document.getElementById("field-name")?.focus(), 450);
              }}
              {...gigCardGlass.handlers}
            >
              <span>Or discuss through a Gig?</span>
              <span className="cta-card__row">
                <span className="btn btn--yellow btn--sm">Send inquiry</span>
                <span className="btn btn--circle" aria-hidden="true">↗</span>
              </span>
            </a>
          </div>
        </div>

        <div className="footer__subscribe">
          <div>
            <h3 className="display footer__subscribe-title">Subscribe</h3>
            <p>One short email a month: new work, open slots, and the odd poster drop.</p>
          </div>
          <form className="footer__subscribe-form" onSubmit={onSubscribe} noValidate>
            <div className="hp-field" aria-hidden="true">
              <label htmlFor="newsletter-company">Company</label>
              <input
                id="newsletter-company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={trap}
                onChange={(event) => setTrap(event.target.value)}
              />
            </div>
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="Your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <button type="submit" className="btn btn--yellow" disabled={subscribe.status === "sending"}>
              {subscribe.status === "sending" ? "Joining…" : "Subscribe"}
            </button>
          </form>
          {subscribe.message ? (
            <p className={`footer__subscribe-msg ${subscribe.status === "error" ? "is-error" : ""}`} role="status">
              {subscribe.message}
            </p>
          ) : null}
        </div>

        <div className="footer__main">
          <div className="footer__address">
            <p className="mono">Studio</p>
            {STUDIO.address.map((line) => (
              <span key={line}>{line}</span>
            ))}
            <a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>
          </div>

          <div className="footer__wordmark">
            <span className="footer__spark" aria-hidden="true">✦</span>
            <img src="/brand/jodiac-wordmark.png" alt="Jodiac" width={1058} height={350} />
          </div>

          <ul className="footer__socials">
            {STUDIO.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  title={social.label}
                  data-cursor={social.label}
                >
                  {social.label.slice(0, 2)}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__legal">
          <span>© {new Date().getFullYear()} Jodiac</span>
          <nav className="footer__legal-links" aria-label="Footer">
            <a href="#work">Our works</a>
            <button type="button" onClick={() => setPrivacyOpen(true)}>
              Privacy policy
            </button>
            <a href="#book">Contact us</a>
            <a href="/lab">Animation lab</a>
          </nav>
          <button type="button" className="footer__top" onClick={toTop} data-cursor="Top">
            Back to Top <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>

      <Modal open={privacyOpen} onClose={() => setPrivacyOpen(false)} label="Privacy policy">
        <article className="policy">
          <p className="mono kicker">✦ Legal</p>
          <h3 className="display policy__title">Privacy policy</h3>
          <p className="policy__updated">Last updated: {new Date().getFullYear()}</p>
          <h4>What we collect</h4>
          <p>
            When you send an enquiry or subscribe, we store the name, email address, project type,
            budget range and message you provide. Nothing else is collected by these forms.
          </p>
          <h4>Why we collect it</h4>
          <p>
            Only to reply to your enquiry, scope your project and — if you opted in — send the
            occasional studio update. We never sell or rent your details.
          </p>
          <h4>Where it lives</h4>
          <p>
            Enquiries and newsletter addresses are stored in our Cloudflare D1 database (or local
            browser demo storage during offline previews). Only studio members can read them.
          </p>
          <h4>Your choices</h4>
          <p>
            Ask us to delete your data at any time by emailing{" "}
            <a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>, and we&rsquo;ll remove it within 30
            days. You can unsubscribe from the newsletter with one click in any email.
          </p>
          <button type="button" className="btn btn--ghost" onClick={() => setPrivacyOpen(false)}>
            Close
          </button>
        </article>
      </Modal>
    </footer>
  );
}
