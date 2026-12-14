import { useRef } from "react";
import Reveal from "../components/Reveal";
import { STUDIO } from "../data/site";
import { useLiquidGlassRoot } from "../lib/liquidGlass";

const FEATURED = ["Instagram", "Dribbble", "LinkedIn"];
const SOCIAL_CARD_CONFIG = JSON.stringify({ button: true, cornerRadius: 16 });

function SocialCard({
  social,
  slotClass,
}: {
  social: (typeof STUDIO.socials)[number];
  slotClass: string;
}) {
  return (
    <a
      className={`social__card glass-panel ${slotClass}`}
      href={social.href}
      target="_blank"
      rel="noreferrer noopener"
      data-cursor={`Open ${social.label}`}
      data-lg="button"
      data-config={SOCIAL_CARD_CONFIG}
    >
      <span className="mono social__platform">{social.label}</span>
      <span className="social__handle">{social.handle}</span>
      <span className="social__arrow" aria-hidden="true">↗</span>
    </a>
  );
}

export default function Social() {
  const socialRef = useRef<HTMLElement>(null);
  const featured = STUDIO.socials.filter((social) => FEATURED.includes(social.label));

  useLiquidGlassRoot(socialRef, "[data-lg]");

  return (
    <section className="social section" aria-labelledby="social-title" ref={socialRef}>
      <div className="section-backdrop" aria-hidden="true">
        <img className="section-backdrop__img" src="/bg/social-street.webp" alt="" loading="lazy" />
        <div className="section-backdrop__scrim section-backdrop__scrim--social" />
      </div>

      <Reveal className="social__head">
        <p className="mono kicker">✦ Follow us on</p>
        <h2 id="social-title" className="display social__title">
          Social <span className="accent">media</span>
        </h2>
      </Reveal>

      {featured.map((social, index) => (
        <SocialCard key={social.label} social={social} slotClass={`social__card--col-${index + 1}`} />
      ))}

      <Reveal className="social__note-wrap">
        <div className="social__note">
          <p>
            New posters, builds and behind-the-scenes work go up weekly. Come say hello — we answer
            DMs faster than emails.
          </p>
          <a className="link-arrow" href="#book">
            Work with us <span aria-hidden="true">↗</span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
