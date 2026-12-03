import { Suspense, lazy, type ComponentType } from "react";
import Cursor from "./components/Cursor";
import EmailToast from "./components/EmailToast";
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
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Cursor />
      <EmailToast />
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
