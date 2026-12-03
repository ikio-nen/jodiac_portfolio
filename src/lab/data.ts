/** Jodiac content and imagery reused across the animation demos. */

export const SHOTS = {
  vot: "/work/vot-site.jpg",
  votPoster: "/work/vot.jpg",
  aurum: "/work/aurum.jpg",
  editorial: "/work/editorial.jpg",
  merch: "/work/merch.jpg",
  mess: "/work/mess-cover.jpg",
  splash: "/work/mess-splash.jpg",
  list: "/work/mess-list.jpg",
  detail: "/work/mess-detail.jpg",
  photos: "/work/mess-photos.jpg",
};

export const LAB_STATEMENT =
  "We build brands and websites that make ambitious teams look like the category leader.";

export const PROJECT_CARDS = [
  { label: "Vibe On Top", src: SHOTS.vot, alt: "Vibe On Top storefront homepage" },
  { label: "Mess", src: SHOTS.mess, alt: "Mess booking app screens" },
  { label: "Poster range", src: SHOTS.votPoster, alt: "VOT poster and merch range" },
  { label: "Apparel", src: SHOTS.aurum, alt: "Apparel range artwork" },
  { label: "Design canvas", src: SHOTS.merch, alt: "Jodiac design canvas with artboards" },
];

export const PROJECT_NAMES = [
  { name: "Vibe On Top", image: SHOTS.vot, alt: "Vibe On Top storefront homepage" },
  { name: "Mess", image: SHOTS.mess, alt: "Mess booking app screens" },
  { name: "Urban Culture", image: SHOTS.detail, alt: "Mess hotel detail screen" },
  { name: "The Flamingo", image: SHOTS.aurum, alt: "Apparel range artwork" },
  { name: "Bold Reports", image: SHOTS.list, alt: "Mess hotel list screen" },
  { name: "Skill-Up", image: SHOTS.photos, alt: "Mess photo viewer screen" },
  { name: "Spirited Away", image: SHOTS.merch, alt: "Merch and apparel artwork" },
  { name: "VOT drop", image: SHOTS.votPoster, alt: "VOT poster series" },
];

export const GALLERY_PHOTOS = [
  {
    title: "Vibe On Top",
    text: "A storefront built like a drop, <b>sold out twice</b>.",
    image: SHOTS.vot,
    alt: "Vibe On Top storefront homepage",
  },
  {
    title: "Mess",
    text: "Thirty-seven screens, <b>one booking journey</b>.",
    image: SHOTS.splash,
    alt: "Mess app splash screen",
  },
  {
    title: "Mess",
    text: "Filters, map view and <b>a checkout that holds</b>.",
    image: SHOTS.list,
    alt: "Mess hotel list screen",
  },
  {
    title: "Poster range",
    text: "Poster system for a <b>launch campaign</b>.",
    image: SHOTS.votPoster,
    alt: "VOT poster and merch range",
  },
  {
    title: "Apparel",
    text: "Print-ready artwork, <b>carried off screen</b>.",
    image: SHOTS.aurum,
    alt: "Apparel range artwork",
  },
];

export const CURTAIN_SLIDES = [
  { src: SHOTS.vot, alt: "Vibe On Top storefront homepage", title: "Vibe On Top", label: "E-commerce" },
  { src: SHOTS.mess, alt: "Mess app screens", title: "Mess", label: "Product design" },
  { src: SHOTS.aurum, alt: "Aurum poster", title: "Aurum", label: "Poster system" },
  { src: SHOTS.merch, alt: "Merch artwork", title: "Merch", label: "Art direction" },
];

export const PROCESS_STEPS = [
  {
    num: "01",
    title: "Brief",
    text: "A 30-minute call, a written brief, and a scope with a fixed price.",
    image: SHOTS.mess,
    alt: "Mess booking app screens",
  },
  {
    num: "02",
    title: "Design",
    text: "Moodboard to high-fidelity screens. You review in Figma.",
    image: SHOTS.merch,
    alt: "Jodiac design canvas with artboards",
  },
  {
    num: "03",
    title: "Build",
    text: "Pixel-accurate development, tested on real devices.",
    image: SHOTS.vot,
    alt: "Vibe On Top storefront homepage",
  },
  {
    num: "04",
    title: "Launch",
    text: "Handover with docs, a walkthrough recording and aftercare.",
    image: SHOTS.votPoster,
    alt: "VOT poster and merch range",
  },
];

export const PRICING_PLANS = [
  {
    name: "Launch",
    nameClass: "prc_name_silver",
    monthly: 8000,
    yearly: 80000,
    popular: false,
    features: ["One-page site", "Brand refresh", "Copy support", "30 days of aftercare"],
    ctaLabel: "Start with Launch",
  },
  {
    name: "Studio",
    nameClass: "prc_name_champagne",
    monthly: 24000,
    yearly: 240000,
    popular: true,
    features: ["Up to 6 pages", "Design system", "CMS or Cloudflare D1", "Three revision rounds", "60 days of aftercare"],
    ctaLabel: "Book the Studio",
  },
  {
    name: "Partner",
    nameClass: "prc_name_ice",
    monthly: 80000,
    yearly: 800000,
    popular: false,
    features: ["Unlimited pages", "Product UI", "Monthly retainer", "Priority support", "Quarterly strategy"],
    ctaLabel: "Talk about Partner",
  },
];

export const LAB_FAQS = [
  {
    title: "How much does a website cost?",
    content:
      "Small marketing sites usually start around ₹8,000; brand-led builds with custom interaction sit higher. Send a brief and you get an estimate with the timeline.",
    defaultOpen: true,
    enableStagger: true,
  },
  {
    title: "Can you work with our limited budget?",
    content:
      "Often, yes. We scope to the budget rather than the other way around — a tighter budget usually means a smaller first release with room to grow.",
    enableStagger: true,
  },
  {
    title: "How long does a project take?",
    content:
      "A focused marketing site takes 3–5 weeks. A larger brand and e-commerce build runs 6–10 weeks, with progress visible every week.",
    enableStagger: true,
  },
  {
    title: "What are your payment terms?",
    content: "50% to book the slot, 50% on launch. Larger projects split into three milestones.",
    enableStagger: true,
  },
];

export const DRAWER_MENU = {
  primaries: [
    { id: "work", label: "Work" },
    { id: "services", label: "Services" },
    { id: "studio", label: "Studio" },
    { id: "contact", label: "Contact" },
  ],
  sublists: {
    work: ["Vibe On Top", "Mess", "Urban Culture", "The Flamingo"],
    services: ["UI & UX", "Web development", "Merch", "Branding"],
    studio: ["About us", "Process", "Numbers", "Journal"],
    contact: ["Book a gig", "Email us", "Careers", "Press"],
  },
  secondaryLinks: [
    { label: "Instagram", href: "https://instagram.com/jodiac.id" },
    { label: "LinkedIn", href: "https://linkedin.com/company/jodiac" },
  ],
};

export const SPLIT_FLAP_SETS = [
  ["Vibe On Top", "E-commerce", "2025"],
  ["Mess", "Product UI", "2025"],
  ["Aurum", "Poster system", "2024"],
  ["Urban Culture", "Identity", "2024"],
];
