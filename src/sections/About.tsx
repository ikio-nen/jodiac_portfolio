import CountUp from "../components/CountUp";
import Reveal from "../components/Reveal";
import Timeline from "../components/Timeline";
import { PROCESS, STATS, STORY_TIMELINE } from "../data/site";

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="shell">
        <Reveal>
          <div className="about__top">
            <div>
              <p className="mono kicker">✦ About us</p>
              <h2 className="display section-title">
                Where bold
                <br />
                ideas <span className="accent">find form</span>
              </h2>
            </div>
            <p className="about__copy">
              At Jodiac, we believe that every great idea deserves the perfect platform to grow. As a
              team of skilled creatives, tech experts, and strategic minds, we are committed to
              bringing your vision to life — on time, on budget, and with the detail that makes it
              feel inevitable.
            </p>
          </div>
        </Reveal>

        <Reveal className="about__stats">
          <h3 className="about__stats-title display">Jodiac in numbers</h3>
          <div className="about__stats-grid">
            {STATS.map((stat) => (
              <div className="stat" key={stat.label}>
                <span className="mono stat__label">{stat.label}</span>
                <span className="display stat__value">
                  <CountUp value={stat.value} />
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="story">
          <Reveal>
            <p className="mono kicker">✦ Our story</p>
          </Reveal>
          <Timeline items={STORY_TIMELINE} />
        </div>

        <div className="process">
          <Reveal>
            <p className="mono kicker">✦ How we work</p>
          </Reveal>
          <div className="process__grid">
            {PROCESS.map((item, index) => (
              <Reveal key={item.step} delay={index * 70}>
                <div className="process__item">
                  <span className="mono process__step">{item.step}</span>
                  <h3 className="process__title">{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
