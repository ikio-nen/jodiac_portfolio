export const STUDIO = {
  name: "Jodiac",
  tagline: "Next-gen web solutions",
  email: "hello@jodiac.design",
  address: ["Kolkata, West Bengal", "Hooghly–Chinsurah", "712104"],
  founded: 2022,
  socials: [
    { label: "Instagram", handle: "@jodiac.id", href: "https://instagram.com/jodiac.id" },
    { label: "Dribbble", handle: "jodiac.design", href: "https://dribbble.com/jodiac" },
    { label: "LinkedIn", handle: "jodiac.id", href: "https://linkedin.com/company/jodiac" },
    { label: "X", handle: "@jodiac_id", href: "https://x.com/jodiac_id" },
    { label: "Facebook", handle: "jodiac.id", href: "https://facebook.com/jodiac.id" },
  ],
};

export const NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "Our Works", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#about" },
  { label: "Book a Gig", href: "#book" },
  { label: "FAQ", href: "#faq" },
];

export const CLIENTS = [
  "Vibe On Top",
  "Jodiac",
  "Grey to Green",
  "Dattatreya",
  "Mess",
  "Spirited Away",
];

export type ClientLogo = {
  name: string;
  /** Single-letter monogram shown in the square mark. */
  mark: string;
  /** Wordmark treatment: condensed display (default) or spaced small caps. */
  style?: "display" | "wide";
};

/// Typographic logo lockups for the client marquee (no third-party logo files are used).
export const CLIENT_LOGOS: ClientLogo[] = [
  { name: "Vibe On Top", mark: "V", style: "display" },
  { name: "Jodiac", mark: "J", style: "display" },
  { name: "Grey to Green", mark: "G", style: "wide" },
  { name: "Dattatreya", mark: "D", style: "wide" },
  { name: "Mess", mark: "M", style: "display" },
  { name: "Spirited Away", mark: "S", style: "wide" },
];

export type Service = {
  id: string;
  title: string;
  blurb: string;
  points: string[];
};

export const SERVICES: Service[] = [
  {
    id: "ui-ux",
    title: "UI & UX Design",
    blurb:
      "Building products users adore means prioritizing the user throughout every design phase.",
    points: [
      "Understanding User Needs",
      "High-End Prototyping Solutions",
      "Optimizing User Experience",
    ],
  },
  {
    id: "web",
    title: "Web Development",
    blurb:
      "Fast, accessible builds that stay faithful to the design and easy for your team to run.",
    points: [
      "Design-Accurate Front-End Builds",
      "Performance & Accessibility",
      "CMS, Payments & Edge D1 Backends",
    ],
  },
  {
    id: "merch",
    title: "Merch Design",
    blurb:
      "Posters, apparel and drop campaigns that carry the brand off the screen and into the street.",
    points: [
      "Apparel & Poster Systems",
      "Print-Ready Artwork",
      "Limited Drop Campaigns",
    ],
  },
  {
    id: "branding",
    title: "Branding",
    blurb:
      "Identities built to hold attention — from the logotype down to the last template.",
    points: [
      "Identity & Logotype",
      "Voice, Tone & Guidelines",
      "Launch & Social Assets",
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  client: string;
  category: string;
  year: string;
  summary: string;
  brief: string;
  deliverables: string[];
  image: string;
  gallery: string[];
  galleryLabels?: string[];
  url?: string;
  accent: "yellow" | "paper" | "black";
  featured?: boolean;
  /** Outcome facts taken from the brief — shown as tiles in the case study. */
  metrics?: { value: string; label: string }[];
  /** Client testimonial. Left empty until the client confirms the wording. */
  quote?: { text: string; author: string; role?: string };
};

/**
 * Intrinsic pixel sizes for every image in `public/work/`.
 * Used for `width`/`height` on `img` elements so the browser reserves space
 * before the file loads (no layout shift).
 */
export const IMAGE_SIZES: Record<string, { width: number; height: number }> = {
  "/work/vot-phones.webp": { width: 1200, height: 750 },
  "/work/vot-site.webp": { width: 1600, height: 1000 },
  "/work/vot.webp": { width: 1000, height: 945 },
  "/work/aurum.webp": { width: 1000, height: 967 },
  "/work/merch.webp": { width: 1000, height: 654 },
  "/work/jodiac-showcase.webp": { width: 1440, height: 900 },
  "/work/grey-to-green.webp": { width: 1120, height: 700 },
  "/work/dattatreya.webp": { width: 1120, height: 700 },
  "/work/mess-cover.webp": { width: 1200, height: 800 },
  "/work/mess-splash.webp": { width: 375, height: 812 },
  "/work/mess-detail.webp": { width: 375, height: 1390 },
  "/work/mess-photos.webp": { width: 375, height: 815 },
};

const DEFAULT_IMAGE_SIZE = { width: 1200, height: 750 };

/** Intrinsic size for an image path, with a safe fallback for D1-supplied URLs. */
export function imageSize(src: string): { width: number; height: number } {
  return IMAGE_SIZES[src] ?? DEFAULT_IMAGE_SIZE;
}

/** True when a `-800.webp` responsive variant exists next to the full-size file. */
export function hasMobileVariant(src: string): boolean {
  return src.endsWith(".webp") && !src.includes("/mess-");
}

/** Builds a `srcset` with the 800w variant plus the full-size file. */
export function responsiveSrcSet(src: string): string | undefined {
  if (!hasMobileVariant(src)) return undefined;
  return `${src.replace(/\.webp$/, "-800.webp")} 800w, ${src} ${imageSize(src).width}w`;
}

export const PROJECTS: Project[] = [
  {
    id: "vot",
    title: "Vibe On Top",
    client: "VOT",
    category: "Ecommerce",
    year: "2025",
    summary:
      "A black-and-gold streetwear storefront, mobile drop experience, and a poster system built to sell out.",
    brief:
      "VOT asked us to make every drop feel like an event, not a catalogue. We built a poster-led identity, mobile-first product views with Business and Consumer entry points, and shipped the live storefront at vibeontop.com.",
    deliverables: [
      "Live e-commerce build",
      "Mobile storefront UI",
      "Poster & merch system",
      "For Business / For Consumer flows",
    ],
    image: "/work/vot-phones.webp",
    gallery: ["/work/vot-site.webp", "/work/vot.webp", "/work/aurum.webp"],
    galleryLabels: ["Live storefront", "Poster & merch range", "Apparel range"],
    url: "https://www.vibeontop.com/",
    accent: "yellow",
    featured: true,
    metrics: [
      { value: "Live", label: "Storefront at vibeontop.com" },
      { value: "2", label: "Entry flows: business & consumer" },
      { value: "Drop", label: "Poster and merch system" },
    ],
  },
  {
    id: "jodiac",
    title: "Jodiac",
    client: "Jodiac",
    category: "Web Services",
    year: "2025",
    summary:
      "Our studio identity, proposal deck, and web services system — designed to turn bold ideas into category leaders.",
    brief:
      "We rebuilt our own studio presentation around a high-contrast black, paper, and electric yellow visual system. From proposal decks and positioning matrices to modular Figma components, every touchpoint reflects how we design and ship.",
    deliverables: [
      "Brand & visual identity",
      "Proposal deck system",
      "Studio web platform",
      "Interactive motion lab",
    ],
    image: "/work/jodiac-showcase.webp",
    gallery: ["/work/merch.webp"],
    galleryLabels: ["Studio proposal & design canvas"],
    accent: "black",
    metrics: [
      { value: "4", label: "Services, one design system" },
      { value: "2022", label: "Studio founded in Kolkata" },
      { value: "1", label: "Source of truth in Figma" },
    ],
  },
  {
    id: "grey-to-green",
    title: "Grey to Green",
    client: "Grey to Green",
    category: "Environment",
    year: "2023",
    summary:
      "An environmental restoration platform uniting 295+ global reforestation projects around the trillion-tree mission.",
    brief:
      "Grey to Green needed a clear digital home to connect donors, educators, and regional tree-planting initiatives. We designed an interactive project map, transparent progress tracking, research & awareness hubs, and a streamlined donation journey.",
    deliverables: [
      "Global project map UI",
      "Donation & support flow",
      "Education & awareness hub",
      "Responsive web design",
    ],
    image: "/work/grey-to-green.webp",
    gallery: [],
    accent: "paper",
    metrics: [
      { value: "295+", label: "Reforestation projects mapped" },
      { value: "1T", label: "Tree mission the platform serves" },
      { value: "3", label: "Audiences: donors, educators, partners" },
    ],
  },
  {
    id: "dattatreya",
    title: "Dattatreya",
    client: "Dattatreya",
    category: "Tech & Business",
    year: "2023",
    summary:
      "A startup-founder and investor community platform connecting 3,000+ early-stage ideas with mentorship and capital.",
    brief:
      "Early-stage builders often lack visibility and direct investor feedback. For Dattatreya, we designed an idea-discovery feed, structured startup profiles, search and filtering across 3,000+ listings, and built-in real-time founder-to-investor messaging.",
    deliverables: [
      "Founder & investor platform UI",
      "Idea search & discovery",
      "Real-time messaging UI",
      "Onboarding & auth flows",
    ],
    image: "/work/dattatreya.webp",
    gallery: [],
    accent: "paper",
    metrics: [
      { value: "3,000+", label: "Startup ideas in the feed" },
      { value: "Real-time", label: "Founder to investor messaging" },
      { value: "2", label: "Sides of the marketplace connected" },
    ],
  },
  {
    id: "mess",
    title: "Mess",
    client: "Mess",
    category: "Accommodation App",
    year: "2025",
    summary:
      "A 37-screen booking journey — from splash to voucher — for finding and reserving stays across Kolkata.",
    brief:
      "Mess needed the whole journey, not a screen or two: onboarding and verification, date and guest selection, filtered hotel lists with map view, photo galleries, order confirmation, voucher redemption, reviews and profile management.",
    deliverables: [
      "37 screens, end to end",
      "Search, filters & map view",
      "Booking and payment flow",
      "Profile & voucher system",
    ],
    image: "/work/mess-cover.webp",
    gallery: ["/work/mess-splash.webp", "/work/mess-detail.webp", "/work/mess-photos.webp"],
    galleryLabels: ["Splash", "Hotel detail", "Photo viewer"],
    accent: "paper",
    metrics: [
      { value: "37", label: "Screens, end to end" },
      { value: "Map", label: "Filtered stays with map view" },
      { value: "Voucher", label: "Booking through redemption" },
    ],
  },
];

export const STATS = [
  { label: "Projects completed", value: "20+" },
  { label: "Client retention rate", value: "95%" },
  { label: "Years of experience", value: "03+" },
];

export type StoryMilestone = {
  year: string;
  tag: string;
  title: string;
  text: string;
  image?: string;
};

export const STORY_TIMELINE: StoryMilestone[] = [
  {
    year: "2022",
    tag: "Chapter 01",
    title: "Started in Kolkata",
    text: "Founded Jodiac in Hooghly–Chinsurah with a simple rule: design that feels editorial and ships without bloat.",
  },
  {
    year: "2023",
    tag: "Chapter 02",
    title: "Environment & Tech Platforms",
    text: "Designed Grey to Green's global reforestation hub and Dattatreya's founder-and-investor community platform.",
    image: "/work/grey-to-green.webp",
  },
  {
    year: "2024",
    tag: "Chapter 03",
    title: "Identity & Web Systems",
    text: "Refined Jodiac's modular design language — uniting brand strategy, proposal systems, and interactive motion.",
    image: "/work/jodiac-showcase.webp",
  },
  {
    year: "2025",
    tag: "Chapter 04",
    title: "Full-Stack Drops & Apps",
    text: "Shipped the live streetwear storefront for Vibe On Top and a 37-screen booking journey for Mess.",
    image: "/work/vot-phones.webp",
  },
];

export const PROCESS = [
  {
    step: "01",
    title: "Brief",
    text: "A 30-minute call, a written brief, and a scope with a fixed price and timeline.",
  },
  {
    step: "02",
    title: "Design",
    text: "Moodboard to high-fidelity screens. You review in Figma, we iterate in the open.",
  },
  {
    step: "03",
    title: "Build",
    text: "Pixel-accurate development, tested on real devices, wired to your CMS or Cloudflare D1.",
  },
  {
    step: "04",
    title: "Launch",
    text: "Handover with docs, a walkthrough recording, and 30 days of aftercare.",
  },
];

export const FAQS = [
  {
    q: "How much does a website cost?",
    a: "We don't have fixed prices for projects. Each brief has unique requirements that influence the scope of the job. Once we receive the brief, we can provide an estimate of cost and timeline. Small marketing sites usually start around ₹8,000; brand-led builds with custom interaction sit higher.",
  },
  {
    q: "Can you work with our limited budget?",
    a: "Often, yes. We scope to the budget rather than the other way around — a tighter budget usually means a smaller first release with room to grow. Tell us your range in the enquiry form and we'll be straight with you about what's possible.",
  },
  {
    q: "How long does a website project take?",
    a: "A focused marketing site takes 3–5 weeks. A larger brand and e-commerce build runs 6–10 weeks. Design and development overlap, so you see progress every week instead of waiting for one big reveal.",
  },
  {
    q: "What are your payment terms?",
    a: "50% to book the slot, 50% on launch. Larger projects can be split into three milestones. We invoice in INR or USD and share everything through a single project channel.",
  },
  {
    q: "Can we arrange a phone call to discuss?",
    a: "Of course. Send an enquiry with a couple of times that suit you, or email hello@jodiac.design, and we'll set up a 30-minute call.",
  },
];

export const BUDGET = {
  min: 8000,
  max: 80000,
  step: 2000,
  start: 24000,
};

export const PROJECT_TYPES = [
  "Website design & build",
  "Brand identity",
  "UI/UX for a product",
  "Merch & poster design",
  "Something else",
];
