import { Suspense, lazy, useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import Modal from "../components/Modal";
import Reveal from "../components/Reveal";
import {
  PROJECTS,
  STUDIO,
  imageSize,
  responsiveSrcSet,
  type Project,
} from "../data/site";
import { getPublishedProjects } from "../lib/leads";
import { useLiquidGlassRoot } from "../lib/liquidGlass";

const CurtainSlider = lazy(
  () => import("../annnimate/curtain-slider/curtain-slider") as Promise<{ default: ComponentType<any> }>
);
const ScaleSlider = lazy(
  () => import("../annnimate/scale-slider/scale-slider") as Promise<{ default: ComponentType<any> }>
);

const REEL_IMAGES = [
  "/work/vot-phones.webp",
  "/work/jodiac-showcase.webp",
  "/work/grey-to-green.webp",
  "/work/dattatreya.webp",
  "/work/mess-cover.webp",
  "/work/vot-site.webp",
  "/work/vot.webp",
  "/work/aurum.webp",
];

const WORK_CARD_CONFIG = JSON.stringify({ button: true, cornerRadius: 14 });
const WORK_BTN_CONFIG = JSON.stringify({ button: true, cornerRadius: 40 });

function WorkCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
}) {
  const size = imageSize(project.image);
  const slotClass =
    index === 4
      ? "work-card--span"
      : index % 2 === 0
        ? "work-card--left"
        : "work-card--right";

  return (
    <button
      type="button"
      className={`work-card glass-panel glass-panel--liquid work-card--${project.accent} ${slotClass}`}
      onClick={() => onOpen(project)}
      data-cursor="View case"
      aria-label={`Open case study: ${project.title}`}
      data-lg="card"
      data-config={WORK_CARD_CONFIG}
    >
      <span className="work-card__media">
        <img
          src={project.image}
          srcSet={responsiveSrcSet(project.image)}
          sizes="(max-width: 780px) 100vw, 46vw"
          width={size.width}
          height={size.height}
          alt={`${project.title} — ${project.category}`}
          loading="lazy"
          decoding="async"
        />
        <span className="work-card__badge">{project.year}</span>
      </span>

      <span className="work-card__body">
        <span className="mono work-card__client">
          {project.year} • {project.category}
        </span>
        <span className="work-card__title display">{project.title}</span>
        <span className="work-card__open" aria-hidden="true">↗</span>
      </span>
    </button>
  );
}

export default function Work() {
  const workRef = useRef<HTMLElement>(null);
  const [projects, setProjects] = useState<Project[]>(PROJECTS);
  const [active, setActive] = useState<Project | null>(null);
  const [expanded, setExpanded] = useState(false);

  // Static data paints instantly; published D1 rows can update matching items
  // without dropping projects missing from an older D1 seed.
  useEffect(() => {
    let alive = true;

    getPublishedProjects().then((rows) => {
      if (!alive || rows.length === 0) return;

      const byId = new Map(rows.map((row) => [row.id, row]));
      const merged = PROJECTS.map((local) => {
        const row = byId.get(local.id);
        if (!row) return local;
        const nextImage = row.image_url?.trim();
        return {
          ...local,
          title: row.title?.trim() || local.title,
          summary: row.summary?.trim() || local.summary,
          image: nextImage && !nextImage.endsWith(".jpg") ? nextImage : local.image,
        };
      });

      setProjects(merged);
    });

    return () => {
      alive = false;
    };
  }, []);

  useLiquidGlassRoot(workRef, "[data-lg]", [expanded, projects.length]);

  const curtainSlides = useMemo(
    () =>
      projects.map((project) => ({
        src: project.image,
        alt: `${project.title} — ${project.category}`,
        title: project.title,
        label: `${project.client} · ${project.year}`,
      })),
    [projects]
  );

  const visibleProjects = expanded ? projects : projects.slice(0, 4);
  const hasMore = projects.length > 4;

  const goToBook = () => {
    setActive(null);
    window.setTimeout(() => {
      document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  const activeSize = active ? imageSize(active.image) : { width: 1200, height: 750 };

  return (
    <>
      <section className="work section" id="work" ref={workRef}>
        <div className="section-backdrop" aria-hidden="true">
          <img className="section-backdrop__img" src="/bg/story-water.webp" alt="" loading="lazy" />
          <div className="section-backdrop__scrim section-backdrop__scrim--work" />
        </div>

        <Reveal className="work__head-left">
          <p className="mono kicker">✦ Our works</p>
          <h2 className="display section-title">
            Innovation in <span className="accent">Motion</span>
          </h2>
        </Reveal>

        <Reveal className="work__head-aside">
          <p>
            Real client builds and studio systems — shipped with bold typography, custom motion,
            and clean engineering.
          </p>
        </Reveal>

        <a
          className="btn btn--ghost work__start-btn"
          href="#book"
          data-cursor="Start"
          data-lg="button"
          data-config={WORK_BTN_CONFIG}
        >
          Start a project
          <span className="btn__arrow" aria-hidden="true">↗</span>
        </a>

        <Reveal className="work-showcase glass-panel glass-panel--clear glass-panel--liquid" data-cursor="Drag">
          <Suspense fallback={<div className="work-showcase__fallback" aria-busy="true" />}>
            <CurtainSlider images={curtainSlides} duration={1.05} columns={12} drag />
          </Suspense>
        </Reveal>

        {visibleProjects.map((project, index) => (
          <WorkCard key={project.id} project={project} index={index} onOpen={setActive} />
        ))}

        {hasMore ? (
          <button
            type="button"
            className="work-more__btn work-more__pill"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            data-cursor={expanded ? "Collapse" : "More"}
            data-lg="pill"
            data-config={WORK_BTN_CONFIG}
          >
            <span>{expanded ? "Show Less" : "Load More"}</span>
            <span aria-hidden="true">{expanded ? "↑" : "↗"}</span>
          </button>
        ) : null}

        <Reveal className="work-reel">
          <div className="work-reel__head">
            <span className="mono kicker">✦ Visual archive</span>
            <span className="work-reel__hint mono">Drag or scroll to browse</span>
          </div>
          <div className="work-reel__frame glass-panel glass-panel--clear glass-panel--liquid">
            <Suspense fallback={<div className="work-reel__fallback" aria-busy="true" />}>
              <ScaleSlider images={REEL_IMAGES} direction="rtl" autoplay={0.0014} radius={8} />
            </Suspense>
          </div>
        </Reveal>

        <Reveal className="work-foot__text">
          <span className="display">More in the archive</span>
          <span>Posters, packaging and product work we can walk you through on a call.</span>
        </Reveal>

        <a
          className="btn btn--ghost work__deck-btn"
          href="#book"
          data-cursor="Talk"
          data-lg="button"
          data-config={WORK_BTN_CONFIG}
        >
          Request the full deck
          <span className="btn__arrow" aria-hidden="true">↗</span>
        </a>
      </section>

      <Modal open={active !== null} onClose={() => setActive(null)} label={active?.title ?? "Case study"} wide>
        {active ? (
          <article className="case">
            <p className="mono kicker">
              ✦ {active.category} · {active.year}
            </p>
            <h3 className="display case__title">{active.title}</h3>
            <p className="case__client">Client — {active.client}</p>

            <div className="case__hero">
              <img
                src={active.image}
                srcSet={responsiveSrcSet(active.image)}
                sizes="(max-width: 780px) 100vw, 900px"
                width={activeSize.width}
                height={activeSize.height}
                alt={`${active.title} cover`}
                decoding="async"
              />
            </div>

            {active.metrics && active.metrics.length > 0 ? (
              <dl className="case__metrics">
                {active.metrics.map((metric) => (
                  <div key={metric.label} className="case__metric">
                    <dt className="mono">{metric.label}</dt>
                    <dd className="display">{metric.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}

            {active.gallery.length > 0 ? (
              <div className="case__gallery">
                {active.gallery.map((src, index) => {
                  const size = imageSize(src);
                  return (
                    <figure key={src}>
                      <img
                        src={src}
                        srcSet={responsiveSrcSet(src)}
                        sizes="(max-width: 780px) 100vw, 420px"
                        width={size.width}
                        height={size.height}
                        alt={`${active.title} — ${active.galleryLabels?.[index] ?? "detail"}`}
                        loading="lazy"
                        decoding="async"
                      />
                      <figcaption className="mono">{active.galleryLabels?.[index] ?? "Detail"}</figcaption>
                    </figure>
                  );
                })}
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

            {active.quote ? (
              <blockquote className="case__quote">
                <p>&ldquo;{active.quote.text}&rdquo;</p>
                <footer className="mono">
                  {active.quote.author}
                  {active.quote.role ? ` · ${active.quote.role}` : ""}
                </footer>
              </blockquote>
            ) : null}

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
    </>
  );
}
