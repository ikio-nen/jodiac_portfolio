import { Suspense, lazy, type ComponentType } from "react";
import Cursor from "./components/Cursor";
import EmailToast from "./components/EmailToast";
import LiquidGlassDriver from "./components/LiquidGlassDriver";
import Nav from "./components/Nav";
import About from "./sections/About";
import BookGig from "./sections/BookGig";
import Clients from "./sections/Clients";
import Faq from "./sections/Faq";
import Footer from "./sections/Footer";
import Hero from "./sections/Hero";
import Services from "./sections/Services";
import Social from "./sections/Social";
import Work from "./sections/Work";

const ElasticDivider = lazy(
  () => import("./annnimate/elastic-divider/elastic-divider") as Promise<{ default: ComponentType<any> }>
);

const onLabPage = /^\/lab\/?$/.test(window.location.pathname);

// The lab is an internal playground: keep it out of search indexes and previews.
if (onLabPage) {
  document.title = "Jodiac — Animation lab (internal)";
  const robots = document.querySelector('meta[name="robots"]');
  if (robots) {
    robots.setAttribute("content", "noindex, nofollow");
  } else {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
  }
  document.querySelector('link[rel="canonical"]')?.remove();
}

// The animation lab drags in GSAP and three.js, so it only loads on its own route.
const LabPage = lazy(() => import("./lab/LabPage"));

export default function App() {
  if (onLabPage) {
    return (
      <Suspense fallback={<div className="lab-boot" aria-busy="true" />}>
        <LabPage />
      </Suspense>
    );
  }

  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute", pointerEvents: "none" }} aria-hidden="true">
        <defs>
          {/*
            Refraction, in two strengths, as described in Apple's Liquid Glass notes:
            the material bends what sits behind it instead of only blurring it.
            A stretched noise field (baseFrequency x !== y) reads as a lens ribbing
            rather than a random wobble; the alpha ramp keeps the bend at the edges.
          */}
          <filter id="apple-liquid-glass" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.009 0.017" numOctaves="2" seed="11" result="noise" />
            <feGaussianBlur in="noise" stdDeviation="1.4" result="softNoise" />
            <feComponentTransfer in="softNoise" result="lensMap">
              <feFuncR type="linear" slope="1.4" intercept="-0.2" />
              <feFuncG type="linear" slope="1.4" intercept="-0.2" />
              <feFuncB type="linear" slope="1.4" intercept="-0.2" />
            </feComponentTransfer>
            <feDisplacementMap in="SourceGraphic" in2="lensMap" scale="10" xChannelSelector="R" yChannelSelector="G" />
          </filter>

          {/* Clear variant: less frost and a smaller bend, for small controls. */}
          <filter id="apple-liquid-glass-clear" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.022" numOctaves="2" seed="4" result="noise" />
            <feGaussianBlur in="noise" stdDeviation="1" result="softNoise" />
            <feDisplacementMap in="SourceGraphic" in2="softNoise" scale="6" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Cursor />
      <EmailToast />
      <LiquidGlassDriver />
      <Nav />
      <main id="main">
        <Hero />
        <Clients />
        <Work />
        <div className="section-divider" aria-hidden="true">
          <Suspense fallback={null}>
            <ElasticDivider color="#ffd400" weight={1.2} maxAmplitude={38} />
          </Suspense>
        </div>
        <Services />
        <About />
        <BookGig />
        <div className="section-divider" aria-hidden="true">
          <Suspense fallback={null}>
            <ElasticDivider color="#ffd400" weight={1.2} maxAmplitude={38} />
          </Suspense>
        </div>
        <Faq />
        <Social />
      </main>
      <Footer />
    </>
  );
}
