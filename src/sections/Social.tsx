import Reveal from "../components/Reveal";
import { STUDIO } from "../data/site";
import { useGlassPhysics } from "../lib/useGlassPhysics";

const FEATURED = ["Instagram", "Dribbble", "LinkedIn"];

function SocialCard({ social }: { social: (typeof STUDIO.socials)[number] }) {
  const { ref, handlers } = useGlassPhysics<HTMLAnchorElement>({
    maxTilt: 5.5,
    lift: -5,
    hoverScale: 1.02,
  });

  return (
    <a
      ref={ref}
      className="social__card glass-panel"
      href={social.href}
      target="_blank"
      rel="noreferrer noopener"
      data-cursor={`Open ${social.label}`}
      {...handlers}
    >
      <span className="mono social__platform">{social.label}</span>
      <span className="social__handle">{social.handle}</span>
      <span className="social__arrow" aria-hidden="true">↗</span>
    </a>
  );
}

export default function Social() {
  const featured = STUDIO.socials.filter((social) => FEATURED.includes(social.label));

  return (
    <section className="social section" aria-labelledby="social-title">
      <div className="shell">
        <Reveal>
          <p className="mono kicker">✦ Follow us on</p>
          <h2 id="social-title" className="display social__title">
            Social <span className="accent">media</span>
          </h2>
        </Reveal>

        <div className="social__grid">
          {featured.map((social) => (
            <SocialCard key={social.label} social={social} />
          ))}
        </div>

        <Reveal>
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
      </div>
    </section>
  );
}
