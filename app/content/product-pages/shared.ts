// What the product pages have in common: their categories and the words used
// on every page.
import { keepTogether } from "./keep-together";
import type { ProductCategory } from "./types";

export const castingEquipment: ProductCategory = {
  slug: "casting-equipment",
  label: "Casting equipment",
  drawingPrefix: "",
  relatedTitle: { lines: ["More from the "], accent: "casting floor." },
};

export const sandHandlingEquipment: ProductCategory = {
  slug: "sand-handling-equipment",
  label: "Sand handling",
  drawingPrefix: "S",
  relatedTitle: { lines: ["More from the "], accent: "sand plant." },
};

/** The words used on every product page. */
// The footer's introduction, company links and copyright line. They are the
// words the site's earlier footer used, kept as they were for these pages.
export const productPageFooterText = {
  intro:
    "Manufacturers of sand casting foundry equipment since 1990. Moulding boxes, pouring ladles, conveyor systems and sand handling equipment — built in Punjab for foundries across India.",
  companyLinks: [
    { label: "About Us", to: "/about" },
    { label: "Knowledge Base", to: "/blog" },
    { label: "Get a Quote", to: "/quote" },
    { label: "Contact", to: "/contact" },
  ],
  copyright: "© 2025 B.P. Engineers. All rights reserved. · Est. 1990 · Mubarikpur, Punjab",
};

export const productPageText = keepTogether({
  homeLink: "B.P. Engineers home page",
  logoSince: "Since 1990",
  allProducts: "All products",
  madeBy: "Made by B.P. Engineers",
  madeWhere: "Mubarikpur, Punjab · Since 1990",
  figure: "Fig.",
  scroll: "Scroll to explore ↓",
  /** The slideshow of a product's pictures, for screen readers and its buttons. */
  slides: {
    label: "pictures",
    previous: "Previous picture",
    next: "Next picture",
    of: "of",
    play: "Play the film",
    pause: "Pause the film",
  },
  drawingNumber: "Drg. BP-",
  elevation: "Elevation",
  notToScale: "Not to scale",
  onThisPage: "On this page",
  chapters: {
    overview: "Overview",
    types: "Types we make",
    specifications: "Specifications",
    sizes: "Standard sizes",
    whereUsed: "Where they’re used",
    why: "Why B.P. Engineers",
    faq: "FAQ",
    quote: "Request a quote",
  },
  circle: ["Request", "quote"],
  step: "Step",
  why: { lines: ["Why foundries choose "], accent: "B.P. Engineers." },
  numerals: ["i.", "ii.", "iii.", "iv.", "v.", "vi."],
  faq: { lines: ["Frequently asked "], accent: "questions." },
  question: "Q.",
  bushLabels: { round: "Round", oval: "Oval" },
  quote: {
    title: { lines: ["Send your drawing, sample or dimensions and "], accent: "we’ll quote." },
    note: "We will review your requirements and respond within 24 hours on working days with pricing and availability.",
    contact: { call: "Call", whatsapp: "WhatsApp", email: "Email" },
    product: "Product",
    prefilled: "Pre-filled",
    name: { label: "Name *", placeholder: "Your full name" },
    company: { label: "Company", placeholder: "Company or foundry name" },
    phone: { label: "Phone / WhatsApp *", placeholder: "+91 XXXXX XXXXX" },
    // The enquiry script cannot receive files, so drawings go by WhatsApp or email.
    drawing: {
      label: "Drawing",
      before: "Send your drawing on ",
      whatsapp: "WhatsApp",
      middle: " or by ",
      email: "email",
      note: "A drawing, sketch or photo of your sample",
    },
    submit: "Request a quote",
    sending: "Sending…",
    sent: "Request sent",
    fine: "Free quote — no obligation.",
    // Each message is written in parts around its links.
    success: {
      text: "✓ Quote request sent! We will respond within 24 hours.",
      before: "Or ",
      link: "WhatsApp us",
      after: " for a faster response.",
    },
    failure: {
      before: "Submission failed. Please ",
      whatsapp: "WhatsApp us",
      middle: " or email ",
      after: ".",
    },
  },
  related: {
    kicker: "Related products",
    view: "View product",
  },
  footer: { company: "Company", contact: "Contact" },
});
