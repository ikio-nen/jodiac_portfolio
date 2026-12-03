import type { ReactNode } from "react";
import {
  Accordion,
  AsciiOverlay,
  CurtainSlider,
  DiagonalGallery,
  DualScramble,
  EchoHeadline,
  ElasticDivider,
  FeatureDialog,
  FloatingNavbar,
  GooeyPreloader,
  HoverIndex,
  ImageFlyIn,
  MagneticTagCloud,
  MultiLevelDrawerMenu,
  Pricing,
  ProcessRail,
  RotatingWords,
  ScaleSlider,
  SplitFlapBoard,
  StackingCards,
  TextReveal,
} from "./anm";
import {
  CURTAIN_SLIDES,
  DRAWER_MENU,
  GALLERY_PHOTOS,
  LAB_FAQS,
  LAB_STATEMENT,
  PRICING_PLANS,
  PROCESS_STEPS,
  PROJECT_CARDS,
  PROJECT_NAMES,
  SHOTS,
  SPLIT_FLAP_SETS,
} from "./data";
import "./lab.css";

type SectionProps = {
  id: string;
  num: string;
  name: string;
  note: string;
  children: ReactNode;
  bleed?: boolean;
  stage?: "default" | "tall" | "trap" | "trap-short";
};

function LabSection({ id, num, name, note, children, bleed = false, stage = "default" }: SectionProps) {
  return (
    <section className={`lab__section ${bleed ? "lab__section--bleed" : ""}`} id={id}>
      <div className="shell">
        <div className="lab__head">
          <div>
            <span className="mono lab__num">✦ {num}</span>
            <h2 className="display lab__name">{name}</h2>
          </div>
          <p className="lab__note">{note}</p>
        </div>
      </div>
      <div className={`lab__stage ${stage !== "default" ? `lab__stage--${stage}` : ""}`}>{children}</div>
    </section>
  );
}

const SLIDER_IMAGES = [
  SHOTS.vot,
  SHOTS.mess,
  SHOTS.splash,
  SHOTS.list,
  SHOTS.detail,
  SHOTS.photos,
  SHOTS.aurum,
  SHOTS.votPoster,
  SHOTS.merch,
];

export default function LabPage() {
  return (
    <div className="lab">
      <header className="lab__bar">
        <a className="lab__bar-logo" href="/">
          <img src="/brand/jodiac-wordmark.png" alt="Jodiac" width={1058} height={350} />
        </a>
        <nav className="lab__bar-links" aria-label="Lab">
          <a href="/">← Back to the site</a>
          <a href="#text-reveal">Start the tour</a>
        </nav>
      </header>

      <div className="shell lab__hero">
        <p className="mono kicker">✦ Animation lab</p>
        <h1 className="display lab__title">
          Twenty-one
          <br />
          moving parts
        </h1>
        <p className="lab__lede">
          Every component from the Annnimate starter pack, wired with Jodiac&rsquo;s own work and
          copy. Scroll through, or jump straight to one below.
        </p>

        <nav className="lab__index" aria-label="Components">
          {COMPONENT_INDEX.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.num} {item.name}
            </a>
          ))}
        </nav>
      </div>

      <LabSection
        id="text-reveal"
        num="01"
        name="Text reveal"
        note="Words rise into place as the block scrolls in. Used on the hero statement of the main site."
      >
        <div className="lab__pad">
          <TextReveal type="words" start="top 82%" stagger={0.06}>
            {LAB_STATEMENT}
          </TextReveal>
        </div>
      </LabSection>

      <LabSection
        id="accordion"
        num="02"
        name="Accordion"
        note="Rows open with an animated height and the icon flips; the answer can reveal line by line."
      >
        <div className="lab__pad">
          <Accordion allowMultiple={false} duration={0.8} ease="expo.inOut" iconMode="both" iconRotation={-180}>
            {LAB_FAQS.map((item) => (
              <Accordion.Item
                key={item.title}
                defaultOpen={item.defaultOpen || false}
                duration={0.8}
                ease="expo.inOut"
                iconMode="both"
                iconRotation={-180}
                enableStagger={item.enableStagger || false}
                staggerDuration={0.6}
                staggerDelay={0.12}
                staggerEase="expo.out"
                staggerYPercent={110}
                staggerStartDelay={180}
              >
                {({ toggle, contentRef, iconRef, verticalBarRef }: any) => (
                  <>
                    <button type="button" onClick={toggle} className="acc_lab_trigger">
                      <span>{item.title}</span>
                      <svg ref={iconRef} className="acc_lab_icon" viewBox="0 0 16 16" fill="none">
                        <path ref={verticalBarRef} d="M8 1V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M1 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </button>
                    <div ref={contentRef} className="acc_lab_content">
                      <p>{item.content}</p>
                    </div>
                  </>
                )}
              </Accordion.Item>
            ))}
          </Accordion>
        </div>
      </LabSection>

      <LabSection
        id="dual-scramble"
        num="03"
        name="Dual scramble"
        note="Letters scramble through a brand colour before settling. No layout shift, and screen readers get the real words."
      >
        <div className="lab__pad">
          <DualScramble />
        </div>
      </LabSection>

      <LabSection
        id="multi-level-drawer-menu"
        num="04"
        name="Multi-level drawer"
        note="A drawer that opens a second panel beside the first for sub-links; taps drill down on phones."
      >
        <MultiLevelDrawerMenu
          panelBg="#f4f2ec"
          logo="Jodiac"
          primaries={DRAWER_MENU.primaries}
          sublists={DRAWER_MENU.sublists}
          secondaryLinks={DRAWER_MENU.secondaryLinks}
          cards={[
            { src: SHOTS.vot, alt: "Vibe On Top storefront homepage", label: "Vibe On Top" },
            { src: SHOTS.mess, alt: "Mess booking app screens", label: "Mess" },
          ]}
          heroEyebrow="Studio / 2025"
          heroHeading="Where bold ideas find form."
          heroSub="Design and build for ambitious teams."
          heroImage={SHOTS.vot}
        />
      </LabSection>

      <LabSection
        id="image-fly-in"
        num="05"
        name="Image fly-in"
        note="Imagery flies in from deep inside the page, with a clear zone in the middle for the copy."
        bleed
      >
        <ImageFlyIn
          images={PROJECT_CARDS.map((card, i) => ({
            src: card.src,
            alt: card.alt,
            aspect: ["portrait_lg", "portrait_md", "square_lg", "landscape_lg", "portrait_sm"][i % 5],
          }))}
          headline="Work that carries."
          support="Posters, storefronts and products for teams who care about the details."
        />
      </LabSection>

      <LabSection
        id="scale-slider"
        num="06"
        name="Scale slider"
        note="A row of photos shrinking toward one edge. Drag it, throw it, or let it drift."
        bleed
      >
        <ScaleSlider images={SLIDER_IMAGES} direction="rtl" autoplay={0.0016} />
      </LabSection>

      <LabSection
        id="curtain-slider"
        num="07"
        name="Curtain slider"
        note="Slide changes are split into twelve columns that wipe across one after another."
        bleed
      >
        <CurtainSlider images={CURTAIN_SLIDES} duration={1.1} columns={12} drag />
      </LabSection>

      <LabSection
        id="feature-dialog"
        num="08"
        name="Feature dialog"
        note="A preview tile that opens a tall dialog — page dims, focus and Escape are handled."
      >
        <div className="lab__pad">
          <FeatureDialog
            duration={0.7}
            label="Vibe On Top, 01"
            title="Sold out twice"
            tileImage={{ src: SHOTS.vot, alt: "Vibe On Top storefront homepage" }}
            sheetTitle="A storefront built like a drop"
            sheetText="Poster-led identity, monochrome editorial photography and a checkout that keeps the mood."
            actionLabel="Open the story"
            mediaImages={[
              { src: SHOTS.aurum, alt: "Aurum poster design" },
              { src: SHOTS.merch, alt: "Merch and apparel artwork" },
            ]}
            stats={[
              { num: "2025", label: "Launched" },
              { num: "2×", label: "Sold out" },
              { num: "6 wk", label: "From brief to live" },
            ]}
            sheetImage={{ src: SHOTS.merch, alt: "Jodiac design canvas with artboards" }}
            outro="Built with a two-person team, in six weeks, before a Friday drop."
          />
        </div>
      </LabSection>

      <LabSection
        id="ascii-overlay"
        num="09"
        name="Ascii overlay"
        note="Characters bloom over the photo as you scroll, tinted by the pixels underneath."
        bleed
      >
        <div className="lab__stage--trap" style={{ height: "70vh" }}>
          <AsciiOverlay image={SHOTS.vot} cellSize={8} />
        </div>
      </LabSection>

      <LabSection
        id="pricing"
        num="10"
        name="Pricing"
        note="Switch monthly and yearly and every price rolls digit by digit, with a savings chip popping in."
      >
        <Pricing
          title="Studio packages"
          logoSrc=""
          plans={PRICING_PLANS}
          currency="₹"
          savingsLabel="Save 17%"
          defaultPeriod="monthly"
          showSavingsChip
        />
      </LabSection>

      <LabSection
        id="split-flap-board"
        num="11"
        name="Split-flap board"
        note="A mechanical board: click it or use the arrows and every tile riffles to the next result."
      >
        <SplitFlapBoard sets={SPLIT_FLAP_SETS} />
      </LabSection>

      <LabSection
        id="process-rail"
        num="12"
        name="Process rail"
        note="A bead draws the line as you scroll, lighting each step as it arrives."
        bleed
      >
        <ProcessRail steps={PROCESS_STEPS} scrub={0.6} beadSize={10} sticky stagger={0.08} />
      </LabSection>

      <LabSection
        id="elastic-divider"
        num="13"
        name="Elastic divider"
        note="One hairline that springs away and rings back when the cursor sweeps across it."
      >
        <div className="lab__pad">
          <div className="lab__divider-block">
            <span className="mono">Next section</span>
            <p>Sweep across the line.</p>
          </div>
          <ElasticDivider color="#ffd400" weight={1.2} maxAmplitude={46} />
        </div>
      </LabSection>

      <LabSection
        id="magnetic-tag-cloud"
        num="14"
        name="Magnetic tag cloud"
        note="Tags get knocked outward by the pointer, tilt as they bump, then pull back to their own spot."
      >
        <div className="lab__pad">
          <MagneticTagCloud
            tags={[
              { label: "VOT", href: "#", color: "ink" },
              { label: "Mess", href: "#", color: "outline" },
              { label: "Urban Culture", href: "#", color: "outline" },
              { label: "The Flamingo", href: "#", color: "accent" },
              { label: "Bold Reports", href: "#", color: "outline" },
              { label: "Skill-Up", href: "#", color: "ink" },
              { label: "Spirited Away", href: "#", color: "outline" },
              { label: "Branding", href: "#", color: "outline" },
              { label: "Web", href: "#", color: "outline" },
              { label: "Merch", href: "#", color: "outline" },
            ]}
            maxRows={4}
          />
        </div>
      </LabSection>

      <LabSection
        id="rotating-words"
        num="15"
        name="Rotating words"
        note="A wheel of words: the middle one stands out while the rest fade above and below."
      >
        <div className="lab__pad lab__pad--tall lab__pad--paper">
          <RotatingWords
            words={["Branding", "UI & UX", "Web", "Merch", "Art direction", "Product"]}
            scrub
            spin={2.4}
            step={18}
            nav
            blur={8}
          />
        </div>
      </LabSection>

      <LabSection
        id="echo-headline"
        num="16"
        name="Echo headline"
        note="A single word grows a 3D slab of its own copies as you scroll."
      >
        <EchoHeadline copies={8} depth={1} rotateX={20} rotateY={20} rotateZ={0} fade="opacity" trigger="scrub" scrub={0.5} hold={0.2}>
          Jodiac
        </EchoHeadline>
      </LabSection>

      <LabSection
        id="stacking-cards"
        num="17"
        name="Stacking cards"
        note="Cards hold the screen while you scroll; each new one covers the last, which shrinks back underneath."
        bleed
      >
        <StackingCards cards={PROJECT_CARDS} ariaLabel="Jodiac projects" />
      </LabSection>

      <LabSection
        id="floating-navbar"
        num="18"
        name="Floating navbar"
        note="A wide header that folds into a floating pill once you scroll."
        stage="trap-short"
      >
        <FloatingNavbar
          threshold={80}
          wordmark="Jodiac"
          mark="J"
          links={[
            { label: "Work", href: "/#work" },
            { label: "Services", href: "/#services" },
            { label: "About", href: "/#about" },
          ]}
          ctaLabel="Book a gig"
          ctaHref="/#book"
        />
        <div className="lab__floating-hero">
          <p className="mono">Scroll inside the page to see it fold</p>
          <h3 className="display">A million miles away from here</h3>
        </div>
      </LabSection>

      <LabSection
        id="diagonal-gallery"
        num="19"
        name="Diagonal gallery"
        note="Photos step on along a diagonal; the live one sits large in the middle with its copy beside it."
        bleed
      >
        <DiagonalGallery photos={GALLERY_PHOTOS} step={110} duration={0.9} thumb={22} />
      </LabSection>

      <LabSection
        id="hover-index"
        num="20"
        name="Hover index"
        note="The pointer is the lens: names brighten by proximity and a preview card wipes to the next photo."
      >
        <div className="lab__stage--full">
          <HoverIndex range={2} dim={14} follow={9} projects={PROJECT_NAMES} />
        </div>
      </LabSection>

      <LabSection
        id="gooey-preloader"
        num="21"
        name="Gooey preloader"
        note="Blobs swirl and melt into a disc while the counter steps to 100, then the disc opens onto the page."
      >
        <GooeyPreloader
          minDuration={2}
          goo={14}
          blobs={5}
          pageImage={{ src: SHOTS.mess, alt: "Mess booking app screens" }}
          headline={[
            { text: "Bold ideas", dim: false },
            { text: "find form.", dim: true },
          ]}
          brand="Jodiac"
          links={["Work", "Services", "Book"]}
        />
      </LabSection>

      <div className="shell lab__foot">
        <p>21 components · Annnimate starter pack · Jodiac content</p>
        <a className="link-arrow" href="/">
          Back to the site <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}

export const COMPONENT_INDEX = [
  { id: "text-reveal", num: "01", name: "Text reveal" },
  { id: "accordion", num: "02", name: "Accordion" },
  { id: "dual-scramble", num: "03", name: "Dual scramble" },
  { id: "multi-level-drawer-menu", num: "04", name: "Drawer menu" },
  { id: "image-fly-in", num: "05", name: "Image fly-in" },
  { id: "scale-slider", num: "06", name: "Scale slider" },
  { id: "curtain-slider", num: "07", name: "Curtain slider" },
  { id: "feature-dialog", num: "08", name: "Feature dialog" },
  { id: "ascii-overlay", num: "09", name: "Ascii overlay" },
  { id: "pricing", num: "10", name: "Pricing" },
  { id: "split-flap-board", num: "11", name: "Split-flap board" },
  { id: "process-rail", num: "12", name: "Process rail" },
  { id: "elastic-divider", num: "13", name: "Elastic divider" },
  { id: "magnetic-tag-cloud", num: "14", name: "Tag cloud" },
  { id: "rotating-words", num: "15", name: "Rotating words" },
  { id: "echo-headline", num: "16", name: "Echo headline" },
  { id: "stacking-cards", num: "17", name: "Stacking cards" },
  { id: "floating-navbar", num: "18", name: "Floating navbar" },
  { id: "diagonal-gallery", num: "19", name: "Diagonal gallery" },
  { id: "hover-index", num: "20", name: "Hover index" },
  { id: "gooey-preloader", num: "21", name: "Gooey preloader" },
];
