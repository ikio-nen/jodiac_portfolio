/** Jodiac content and imagery reused across the animation demos. */

export const SHOTS = {
  vot: "/work/vot-phones.webp",
  votSite: "/work/vot-site.webp",
  votPoster: "/work/vot.webp",
  aurum: "/work/aurum.webp",
  jodiac: "/work/jodiac-showcase.webp",
  merch: "/work/merch.webp",
  greyToGreen: "/work/grey-to-green.webp",
  dattatreya: "/work/dattatreya.webp",
  mess: "/work/mess-cover.webp",
  splash: "/work/mess-splash.webp",
  list: "/work/mess-list.webp",
  detail: "/work/mess-detail.webp",
  photos: "/work/mess-photos.webp",
};

export const LAB_STATEMENT =
  "We build brands and websites that make ambitious teams look like the category leader.";

export const PROJECT_CARDS = [
  { label: "Vibe On Top", src: SHOTS.vot, alt: "Vibe On Top mobile storefront" },
  { label: "Jodiac", src: SHOTS.jodiac, alt: "Jodiac visual identity & web services" },
  { label: "Grey to Green", src: SHOTS.greyToGreen, alt: "Grey to Green environmental platform" },
  { label: "Dattatreya", src: SHOTS.dattatreya, alt: "Dattatreya startup and investor platform" },
  { label: "Mess", src: SHOTS.mess, alt: "Mess booking app screens" },
];

export const PROJECT_NAMES = [
  { name: "Vibe On Top", image: SHOTS.vot, alt: "Vibe On Top mobile storefront" },
  { name: "Jodiac", image: SHOTS.jodiac, alt: "Jodiac visual identity & web services" },
  { name: "Grey to Green", image: SHOTS.greyToGreen, alt: "Grey to Green environmental platform" },
  { name: "Dattatreya", image: SHOTS.dattatreya, alt: "Dattatreya startup and investor platform" },
  { name: "Mess", image: SHOTS.mess, alt: "Mess booking app screens" },
  { name: "VOT Live", image: SHOTS.votSite, alt: "Vibe On Top live storefront" },
  { name: "Spirited Away", image: SHOTS.votPoster, alt: "VOT poster series" },
  { name: "Aurum", image: SHOTS.aurum, alt: "Apparel range artwork" },
];

export const GALLERY_PHOTOS = [
  {
    title: "Vibe On Top",
    text: "A storefront built like a drop, <b>sold out twice</b>.",
    image: SHOTS.vot,
    alt: "Vibe On Top mobile storefront",
  },
  {
    title: "Jodiac",
    text: "Identity, decks and <b>web services</b>.",
    image: SHOTS.jodiac,
    alt: "Jodiac visual identity showcase",
  },
  {
    title: "Grey to Green",
    text: "295+ projects united for <b>a trillion trees</b>.",
    image: SHOTS.greyToGreen,
    alt: "Grey to Green restoration platform",
  },
  {
    title: "Dattatreya",
    text: "Connecting 3,000+ founders with <b>ideas and capital</b>.",
    image: SHOTS.dattatreya,
    alt: "Dattatreya startup community",
  },
  {
    title: "Mess",
    text: "Thirty-seven screens, <b>one booking journey</b>.",
    image: SHOTS.splash,
    alt: "Mess app splash screen",
  },
];

export const CURTAIN_SLIDES = [
  { src: SHOTS.vot, alt: "Vibe On Top mobile storefront", title: "Vibe On Top", label: "Ecommerce · 2025" },
  { src: SHOTS.jodiac, alt: "Jodiac brand and web services", title: "Jodiac", label: "Web Services · 2025" },
  { src: SHOTS.greyToGreen, alt: "Grey to Green environmental platform", title: "Grey to Green", label: "Environment · 2023" },
  { src: SHOTS.dattatreya, alt: "Dattatreya startup platform", title: "Dattatreya", label: "Tech & Business · 2023" },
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
    image: SHOTS.jodiac,
    alt: "Jodiac design canvas with artboards",
  },
  {
    num: "03",
    title: "Build",
    text: "Pixel-accurate development, tested on real devices.",
    image: SHOTS.votSite,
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
    work: ["Vibe On Top", "Jodiac", "Grey to Green", "Dattatreya"],
    services: ["UI & UX", "Web development", "Merch", "Branding"],
    studio: ["About us", "Process", "Numbers", "Timeline"],
    contact: ["Book a gig", "Email us", "Careers", "Press"],
  },
  secondaryLinks: [
    { label: "Instagram", href: "https://instagram.com/jodiac.id" },
    { label: "LinkedIn", href: "https://linkedin.com/company/jodiac" },
  ],
};

export const SPLIT_FLAP_SETS = [
  ["Vibe On Top", "Ecommerce", "2025"],
  ["Jodiac", "Web Services", "2025"],
  ["Grey to Green", "Environment", "2023"],
  ["Dattatreya", "Tech & Business", "2023"],
];
