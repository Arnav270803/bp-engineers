// From the "Vibratory Knockout Machine" sheet of the sand handling product page workbook.
import { sandHandlingEquipment } from "./shared";
import type { ProductPage } from "./types";

export const vibratoryKnockoutMachine: ProductPage = {
  slug: "vibratory-knockout-machine",
  category: sandHandlingEquipment,
  number: "05",
  name: "Vibratory Knockout Machine",
  shortName: "Vibratory knockout machine",
  drawing: "knockout-machine",
  meta: {
    title: "Vibratory Knockout / Shakeout Machines | B.P. Engineers, Punjab",
    description:
      "Vibratory knockout and shakeout machines that separate castings from moulds and sand, with a heavy fabricated deck and unbalanced-motor drive. Request a quote.",
  },
  hero: {
    eyebrow: "25–30 days lead time",
    title: { lines: ["Vibratory", "knockout &"], accent: "shakeout machines." },
    standfirst:
      "A vibratory knockout (shakeout) machine breaks the sand mould away from the casting after cooling.",
    caption: "Knockout deck on spring mounts, elevation",
    images: [
      {
        src: "/images/products/sand-handling-equipment/vibratory-knockout-machine.jpg",
        width: 1067,
        height: 800,
        alt: "An orange vibratory knockout machine on coil springs, with its vibro motor, on a workshop floor",
        caption: "Knockout machine on spring mounts",
        layout: "sheet",
      },
      {
        src: "/images/products/sand-handling-equipment/vibratory-knockout-machine-white.jpg",
        width: 1155,
        height: 800,
        alt: "The knockout machine on white: grid deck, vibro motor and coil springs on a black base frame",
        caption: "Grid deck, vibro motor and coil springs",
        layout: "sheet",
      },
      {
        src: "/images/products/sand-handling-equipment/vibratory-knockout-machine-workshop.jpg",
        width: 1067,
        height: 800,
        alt: "The knockout machine on a workshop floor, beside a CNC machine",
        caption: "Knockout machine in the workshop",
        layout: "sheet",
      },
    ],
  },
  overview: {
    title: { lines: ["Clears moulds quickly and "], accent: "recovers more sand." },
    lead: "The mould is placed on a heavy deck that vibrates, shaking the sand through the grid for return to the sand plant while castings and boxes stay on top. B.P. Engineers builds them to your box size and load.",
    body: [
      "Knocking out by hand is slow, hard work and damages castings and moulding boxes. A machine with the right deck size, load rating and vibration clears moulds quickly, recovers more sand, and takes the repeated shock without cracking its frame.",
    ],
  },
  types: {
    title: { lines: ["Grid deck, shakeout conveyor, or made to "], accent: "your box size." },
    items: [
      {
        name: "Knockout grid / deck",
        text: "Grid deck for knocking out moulds and boxes; sand falls through",
      },
      { name: "Shakeout conveyor", text: "Vibrating deck" },
      { name: "Custom", text: "Made to your box size, load and layout" },
    ],
  },
  specs: {
    title: { lines: ["Heavy fabricated, built to take "], accent: "repeated shock." },
    rows: [
      { label: "Deck size", value: "As per box size" },
      { label: "Load capacity", value: "Tailored to your requirement" },
      { label: "Drive", value: "Unbalanced (vibro) motors" },
      { label: "Isolation", value: "Coil springs" },
      { label: "Deck / grid material", value: "MS fabricated" },
      { label: "Construction", value: "Heavy fabricated, MIG welded, stress relieved" },
      { label: "Finish", value: "Painted" },
      { label: "Lead time", value: "25–30 days" },
    ],
  },
  whereUsed: {
    statement:
      "At the end of the moulding line in green sand foundries, between cooling and fettling, usually above a belt conveyor or hopper that carries the return sand back to the sand plant.",
  },
  reasons: [
    "35+ years in foundry equipment manufacturing",
    "Sized to the moulding boxes we know well, since we make them too",
    "Heavy fabricated frame built to take repeated shock",
    "Matched with our conveyors and hoppers for return sand",
  ],
  faqs: [
    {
      question: "What size knockout machine do I need?",
      answer:
        "It depends on your largest box size and the weight of the mould plus box. Send those and we’ll recommend one.",
    },
    {
      question: "Can it be fitted above a conveyor?",
      answer: "Yes. The sand falls through the grid onto a belt conveyor or into a hopper below.",
    },
    {
      question: "Will it damage my moulding boxes?",
      answer:
        "Correct vibration and spring mounts shake out the sand without the hammering of manual knockout.",
    },
    {
      question: "How long does delivery take?",
      answer: "Typically 25–30 days from order confirmation.",
    },
  ],
  quoteFields: [
    { name: "size", label: "Largest box size", placeholder: "e.g. 1200 × 1000 mm" },
    { name: "weight", label: "Mould + box weight", placeholder: "e.g. 1,500 kg" },
    { name: "rate", label: "Moulds per hour", placeholder: "e.g. 20", wide: true },
  ],
  related: ["conveyor-belt-systems", "sand-hoppers-and-bins", "moulding-boxes"],
};
