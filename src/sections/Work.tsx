import { Suspense, lazy, useState, type ComponentType } from "react";
import Modal from "../components/Modal";
import Reveal from "../components/Reveal";
import { PROJECTS, STUDIO, type Project } from "../data/site";

const CurtainSlider = lazy(
  () => import("../annnimate/curtain-slider/curtain-slider") as Promise<{ default: ComponentType<any> }>
);
const ScaleSlider = lazy(
  () => import("../annnimate/scale-slider/scale-slider") as Promise<{ default: ComponentType<any> }>
);

const CURTAIN_SLIDES = PROJECTS.filter((p) => p.image).map((p) => ({
  src: p.image as string,
  alt: `${p.title} — ${p.category}`,
  title: p.title,
  label: `${p.client} · ${p.year}`,
}));

const REEL_IMAGES = [
  "/work/vot-site.jpg",
  "/work/mess-cover.jpg",
  "/work/urban-culture.jpg",
  "/work/flamingo.jpg",
  "/work/bold-reports.jpg",
  "/work/vot.jpg",
  "/work/aurum.jpg",
  "/work/merch.jpg",
];

export default function Work() {
  const [active, setActive] = useState<Project | null>(null);

  const goToBook = () => {
    setActive(null);
    window.setTimeout(() => {
      document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  return (
    <section className="work section" id="work">
      <div className="shell">
        <Reveal>
          <div className="section-top">
            <p className="mono kicker">✦ Selected work</p>
            <h2 className="display section-title">
              Our <span className="accent">Works</span>
            </h2>
            <div className="section-top__aside">
              <p>
                A small, deliberate portfolio. Every project below shipped with a real team, a real
                deadline and a launch date.
              </p>
              <a className="link-arrow" href="#book">
                Start a project <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="work-showcase" data-cursor="Drag">
            <Suspense fallback={<div className="work-showcase__fallback" aria-busy="true" />}>
              <CurtainSlider images={CURTAIN_SLIDES} duration={1.05} columns={12} drag />
            </Suspense>
          </div>
        </Reveal>

        <div className="work-grid">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.id} delay={index * 70} className="work-grid__cell">
              <button
                type="button"
                className={`work-card work-card--${project.accent} ${
                  project.featured ? "work-card--featured" : ""
                }`}
                onClick={() => setActive(project)}
                data-cursor="View case"
                aria-label={`Open case study: ${project.title}`}
              >
                {project.image ? (
                  <span className="work-card__media">
                    <img src={project.image} alt={`${project.title} — ${project.category}`} loading="lazy" />
                    <span className="work-card__badge">Year {project.year}</span>
                  </span>
                ) : (
                  <span className="work-card__type" aria-hidden="true">
                    <span>{project.title}</span>
                  </span>
                )}

                <span className="work-card__body">
                  <span className="mono work-card__client">
                    {project.client} · {project.year}
                  </span>
                  <span className="work-card__title display">{project.title}</span>
                  <span className="work-card__cat">{project.category}</span>
                  <span className="work-card__open" aria-hidden="true">↗</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal className="work-reel">
          <div className="work-reel__head">
            <span className="mono kicker">✦ Visual archive</span>
            <span className="work-reel__hint mono">Drag or scroll to browse</span>
          </div>
          <Suspense fallback={<div className="work-reel__fallback" aria-busy="true" />}>
            <ScaleSlider images={REEL_IMAGES} direction="rtl" autoplay={0.0014} radius={8} />
          </Suspense>
        </Reveal>

        <Reveal className="work-foot">
          <p className="work-foot__text">
            <span className="display">More in the archive</span>
            <span>Posters, packaging and product work we can walk you through on a call.</span>
          </p>
          <a className="btn btn--ghost" href="#book" data-cursor="Talk">
            Request the full deck
            <span className="btn__arrow" aria-hidden="true">↗</span>
          </a>
        </Reveal>
      </div>

      <Modal open={active !== null} onClose={() => setActive(null)} label={active?.title ?? "Case study"} wide>
        {active ? (
          <article className="case">
            <p className="mono kicker">
              ✦ {active.category} · {active.year}
            </p>
            <h3 className="display case__title">{active.title}</h3>
            <p className="case__client">Client — {active.client}</p>

            {active.image ? (
              <div className="case__hero">
                <img src={active.image} alt={`${active.title} cover`} />
              </div>
            ) : null}

            {active.gallery.length > 0 ? (
              <div className="case__gallery">
                {active.gallery.map((src, index) => (
                  <figure key={src}>
                    <img src={src} alt={`${active.title} — ${active.galleryLabels?.[index] ?? "detail"}`} loading="lazy" />
                    <figcaption className="mono">{active.galleryLabels?.[index] ?? "Detail"}</figcaption>
                  </figure>
                ))}
              </div>
            ) : null}

            <div className="case__grid">
              <div>
                <h4 className="mono">The brief</h4>
                <p>{active.brief}</p>
              </div>
              <div>
                <h4 className="mono">What we delivered</h4>
                <ul className="case__list">
                  {active.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="case__summary">{active.summary}</p>
              </div>
            </div>

            <div className="case__foot">
              <button type="button" className="btn btn--yellow" onClick={goToBook} data-cursor="Book">
                Start something like this
                <span className="btn__arrow" aria-hidden="true">↗</span>
              </button>
              {active.url ? (
                <a
                  className="link-arrow"
                  href={active.url}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Visit the live site <span aria-hidden="true">↗</span>
                </a>
              ) : null}
              <a
                className="link-arrow"
                href={`mailto:${STUDIO.email}?subject=${encodeURIComponent(`Project enquiry — ${active.title}`)}`}
              >
                Ask about this project <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        ) : null}
      </Modal>
    </section>
  );
}
