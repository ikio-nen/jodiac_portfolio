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
  "VOT",
  "Mess",
  "Urban Culture",
  "The Flamingo",
  "Bold Reports",
  "Skill-Up",
  "Spirited Away",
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
  image?: string;
  gallery: string[];
  galleryLabels?: string[];
  url?: string;
  accent: "yellow" | "paper" | "black";
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    id: "vot",
    title: "Vibe On Top",
    client: "VOT",
    category: "E-commerce & brand",
    year: "2025",
    summary:
      "A black-and-gold streetwear storefront, a poster system that behaves like a drop, and a shop built to sell out.",
    brief:
      "VOT asked us to make the drop feel like an event, not a product page. We built a poster-led identity around a Spirited Away-inspired illustration, carried it through apparel and print, then shipped the live storefront — monochrome editorial photography, brass accents, business and consumer entry points, and a checkout that keeps the mood.",
    deliverables: [
      "Live e-commerce build",
      "Poster & merch system",
      "Art direction",
      "For Business / For Consumer flows",
    ],
    image: "/work/vot-site.jpg",
    gallery: ["/work/vot.jpg", "/work/aurum.jpg", "/work/merch.jpg"],
    galleryLabels: ["Poster & merch range", "Apparel range", "Design canvas"],
    url: "https://www.vibeontop.com/",
    accent: "yellow",
    featured: true,
  },
  {
    id: "mess",
    title: "Mess",
    client: "Mess",
    category: "Accommodation booking app",
    year: "2025",
    summary:
      "A 37-screen booking journey — from splash to voucher — for finding and reserving stays across Kolkata.",
    brief:
      "Mess needed the whole journey, not a screen or two: onboarding and verification, date and guest selection, filtered hotel lists with map view, photo galleries, order confirmation, voucher redemption, reviews and profile management. We designed each state end to end, then documented the flow so engineering could ship it without guesswork.",
    deliverables: [
      "37 screens, end to end",
      "Search, filters & map view",
      "Booking and payment flow",
      "Profile & voucher system",
    ],
    image: "/work/mess-cover.jpg",
    gallery: ["/work/mess-splash.jpg", "/work/mess-detail.jpg", "/work/mess-photos.jpg"],
    galleryLabels: ["Splash", "Hotel detail", "Photo viewer"],
    accent: "paper",
  },
  {
    id: "urban-culture",
    title: "Urban Culture",
    client: "Urban Culture",
    category: "Brand identity & website",
    year: "2024",
    summary:
      "A city-first culture platform rebuilt around a bold editorial grid and a booking flow that actually converts.",
    brief:
      "Urban Culture needed one place for events, stories and partner enquiries. We designed a type-led identity, a modular editorial layout and a lightweight booking flow, so the team can publish a new drop in minutes without a developer.",
    deliverables: ["Identity", "Editorial design system", "Website", "Booking flow"],
    image: "/work/urban-culture.jpg",
    gallery: [],
    accent: "paper",
  },
  {
    id: "flamingo",
    title: "The Flamingo",
    client: "The Flamingo",
    category: "Campaign & art direction",
    year: "2024",
    summary:
      "A launch campaign that took a single phrase — pretty in pink — and turned it into posters, motion and a teaser site.",
    brief:
      "A launch needs a hook. We built the campaign around one line and one colour, then rolled it across print, social and a countdown site that collected early sign-ups before the reveal.",
    deliverables: ["Campaign concept", "Poster series", "Teaser site", "Social kit"],
    image: "/work/flamingo.jpg",
    gallery: [],
    accent: "black",
  },
  {
    id: "bold-reports",
    title: "Bold Reports",
    client: "Bold Reports",
    category: "Product UI & design system",
    year: "2023",
    summary:
      "Forty screens of analytics UI reduced to a component library your engineers can actually ship.",
    brief:
      "The product had grown faster than its interface. We audited the flows, rebuilt the dashboard hierarchy and handed over a token-based component library with documentation, cutting design-to-build time in half.",
    deliverables: ["UX audit", "Dashboard redesign", "Component library", "Handoff docs"],
    image: "/work/bold-reports.jpg",
    gallery: [],
    accent: "paper",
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
    title: "Product UI & Design Systems",
    text: "Moved into complex product architecture — turning forty screens of analytics for Bold Reports into a shippable token system.",
    image: "/work/bold-reports.jpg",
  },
  {
    year: "2024",
    tag: "Chapter 03",
    title: "Culture & Launch Campaigns",
    text: "Built type-led identities and launch campaigns for Urban Culture and The Flamingo across print, social, and web.",
    image: "/work/urban-culture.jpg",
  },
  {
    year: "2025",
    tag: "Chapter 04",
    title: "Full-Stack Drops & Apps",
    text: "Shipped the live streetwear storefront for Vibe On Top and a 37-screen booking journey for Mess.",
    image: "/work/vot-site.jpg",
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
