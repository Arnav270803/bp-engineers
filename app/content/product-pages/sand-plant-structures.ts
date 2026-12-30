// From the "Sand Plant Structures" sheet of the sand handling product page
// workbook. The sheet offers painted or galvanized steel in its text and FAQ,
// but lists the finish as spray painted; the page shows both as written
// (ARCHITECTURE.md, "Open items").
import { sandHandlingEquipment } from "./shared";
import type { ProductPage } from "./types";

export const sandPlantStructures: ProductPage = {
  slug: "sand-plant-structures",
  category: sandHandlingEquipment,
  number: "04",
  name: "Sand Plant Structures",
  shortName: "Sand plant structures",
  drawing: "sand-plant-structures",
  meta: {
    title: "Sand Plant Structures, Platforms & Walkways | B.P. Engineers, Punjab",
    description:
      "MS frames, platforms, walkways and enclosures for foundry sand mixing and reclamation plants. Painted or galvanized, supplied site-ready. Request a quote.",
  },
  hero: {
    eyebrow: "25–30 days lead time",
    title: { lines: ["Sand plant", "structures, platforms"], accent: "& walkways." },
    standfirst: "The steelwork that holds a sand plant together.",
    caption: "Platform with stair and handrails, elevation",
  },
  overview: {
    title: { lines: ["A rigid base for heavy plant, and "], accent: "safe access." },
    lead: "Support frames for mixers, screens and hoppers, elevated platforms, walkways and stairs for access, and enclosures to contain dust. B.P. Engineers fabricates them in MS structural sections, painted or galvanized, and supplies them ready for assembly at your site.",
    body: [
      "Sand plant equipment is heavy and vibrates all day. A frame that flexes or sits out of level throws conveyors and drives out of line, and brings loose bolts and cracked welds with it. Firm platforms and walkways with handrails make daily cleaning and maintenance safer.",
    ],
  },
  types: {
    title: { lines: ["Supports, platforms, enclosures, or built to "], accent: "your drawing." },
    items: [
      {
        name: "Equipment support structures",
        text: "Frames and guard grills for mixers, screens, hoppers and conveyor drives",
      },
      {
        name: "Platforms and walkways",
        text: "Elevated platforms, walkways, stairs, handrails and guard rails for safe access",
      },
      {
        name: "Enclosures",
        text: "Covers and enclosures around sand plant equipment to contain dust and spillage",
      },
      { name: "Custom structures", text: "Made to your drawing or plant layout" },
    ],
  },
  specs: {
    title: { lines: ["Built to your drawing, supplied "], accent: "site-ready." },
    rows: [
      { label: "Material", value: "MS structural sections" },
      { label: "Steel grade", value: "Mild steel" },
      { label: "Finish", value: "Spray painted" },
      { label: "Supply", value: "Site-ready, for assembly at your plant" },
      { label: "Connections", value: "As per design" },
      { label: "Design", value: "Built to your drawing" },
      { label: "Erection at site", value: "At the customer’s end" },
      { label: "Lead time", value: "25–30 days" },
    ],
  },
  whereUsed: {
    statement:
      "Sand mixing and reclamation plants, sand cooling and screening sections, conveyor transfer points and moulding lines: anywhere equipment needs a rigid base and operators need safe access.",
  },
  reasons: [
    "30+ years in foundry equipment manufacturing",
    "In-house fabrication and welding for heavy frames and machine bases",
    "Supplied painted or galvanized, ready for site assembly",
    "Structures, hoppers and conveyors from one supplier, built to fit together",
  ],
  faqs: [
    {
      question: "Can you build to my plant layout or drawing?",
      answer:
        "Yes. Send your drawing or layout and the equipment the structure has to carry, and we’ll quote.",
    },
    {
      question: "Do you also erect the structure at site?",
      answer: "No. We supply the structure site-ready; erection at site is at the customer’s end.",
    },
    {
      question: "Should I choose painted or galvanized steel?",
      answer:
        "Paint suits most indoor plant steelwork. Galvanizing protects against rust for longer outdoors or in damp areas. Tell us where the structure will stand and we’ll recommend one.",
    },
    {
      question: "How long does delivery take?",
      answer: "Typically 25 days from order confirmation, depending on size.",
    },
  ],
  quoteFields: [
    { name: "type", label: "Structure type", placeholder: "e.g. mixer platform with stair" },
    { name: "size", label: "Approx. size or weight", placeholder: "e.g. 6 × 4 m, 3 m high" },
    { name: "location", label: "Site location", placeholder: "City and state", wide: true },
  ],
  related: ["sand-hoppers-and-bins", "conveyor-belt-systems", "conveyor-rollers"],
};
