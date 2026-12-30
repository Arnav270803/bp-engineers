// From the "Conveyor Belt Systems" sheet of the sand handling product page workbook.
import { sandHandlingEquipment } from "./shared";
import type { ProductPage } from "./types";

export const conveyorBeltSystems: ProductPage = {
  slug: "conveyor-belt-systems",
  category: sandHandlingEquipment,
  number: "01",
  name: "Conveyor Belt Systems",
  shortName: "Conveyor belt systems",
  drawing: "conveyor-belts",
  meta: {
    title: "Belt Conveyors for Foundry Sand Handling | B.P. Engineers, Punjab",
    description:
      "Flat and troughed belt conveyors for return and prepared sand: MS frames, rubber or PVC belts 300 to 1200 mm+ wide, built to your layout. Request a quote.",
  },
  hero: {
    eyebrow: "30–45 days lead time",
    title: { lines: ["Belt conveyors", "for foundry"], accent: "sand handling." },
    standfirst:
      "Belt conveyors keep sand moving around the foundry: return sand from knockout back to the sand plant, and prepared sand from the mixer to the moulding stations.",
    caption: "Belt conveyor, side elevation",
    images: [
      {
        src: "/images/products/sand-handling-equipment/conveyor-belt-systems.jpg",
        width: 1922,
        height: 600,
        alt: "Three belt conveyors stacked in one steel frame, with yellow side guards marked B.P. Engineers",
        caption: "Belt conveyors in a three-tier frame",
        layout: "fill",
      },
      {
        src: "/images/products/sand-handling-equipment/conveyor-belt-systems-white.jpg",
        width: 1600,
        height: 539,
        alt: "The three-tier belt conveyor frame from the side, on white",
        caption: "Three-tier frame, side view",
        layout: "sheet",
      },
    ],
  },
  overview: {
    title: { lines: ["Less spillage, less maintenance, and sand that "], accent: "keeps moving." },
    lead: "B.P. Engineers builds flat and troughed belt conveyors on MS structural frames, to your layout, belt width and the quantity of sand you move each hour.",
    body: [
      "Sand handling runs all shift, in dust, grit and heat. A conveyor that drifts off track, spills at the transfer points or stops on a seized roller holds up moulding, and spilled sand has to be cleared by hand. A rigid frame, aligned pulleys and rollers built for sandy conditions keep sand moving with less spillage and less maintenance.",
    ],
  },
  types: {
    title: { lines: ["Flat, troughed, or made to "], accent: "your layout." },
    items: [
      {
        name: "Flat belt conveyor",
        text: "Belt runs flat; suits short, level runs and transfers between machines",
      },
      {
        name: "Troughed belt conveyor",
        text: "Angled side rollers form the belt into a trough, so it carries more sand with less spillage; suits longer runs and inclines",
      },
      { name: "Custom conveyor", text: "Made to your layout, drawing or existing line" },
    ],
  },
  specs: {
    title: { lines: ["Built to your layout and "], accent: "sand quantity." },
    stats: [
      { value: "300–1200", unit: "mm+", label: "Belt width" },
      { value: "30–45", unit: "days", label: "Lead time" },
    ],
    rows: [
      { label: "Frame", value: "MS structural sections" },
      { label: "Belt", value: "Rubber or PVC; heat-resistant rubber for hot return sand" },
      { label: "Belt width", value: "300 mm to 1200 mm+" },
      { label: "Length", value: "As per your layout" },
      { label: "Drive", value: "Geared motor" },
      { label: "Capacity", value: "As per your sand quantity" },
      { label: "Rollers", value: "Our own MS or GI rollers" },
      { label: "Finish", value: "Painted" },
      { label: "Lead time", value: "30–45 days" },
    ],
  },
  whereUsed: {
    statement:
      "In the sand plant and around the moulding line: return sand from knockout to the sand plant, prepared sand from the mixer to the hoppers over the moulding machines, and new sand and additives into storage.",
    body: [
      "Used in green sand foundries making automotive, agricultural, railway, and pump and valve castings, and in jobbing foundries.",
    ],
  },
  reasons: [
    "30+ years in foundry equipment manufacturing",
    "Frames, rollers and hoppers made in-house, so one supplier covers the whole system",
    "Built to your layout, belt width and sand quantity",
    "Built for foundry conditions: sand, dust and long shifts",
  ],
  faqs: [
    {
      question: "Can you build a conveyor to fit my plant layout?",
      answer:
        "Yes. Send your layout drawing or site measurements and how much sand it has to move per hour, and we’ll quote.",
    },
    {
      question: "Should I choose a rubber or PVC belt?",
      answer:
        "Rubber suits heavier, abrasive and warm sand. PVC suits lighter, cooler duty at lower cost. Tell us what the conveyor carries and we’ll recommend one.",
    },
    {
      question: "Can the conveyor carry hot return sand?",
      answer: "Yes, with heat-resistant belting. Tell us the sand temperature at the loading point.",
    },
    {
      question: "Do you supply rollers and spares for existing conveyors?",
      answer: "Yes. We make conveyor rollers and can match the ones on your existing conveyor.",
    },
    {
      question: "Do you install the conveyor at site?",
      answer: "No. We build and supply the conveyor; installation at site is at the customer’s end.",
    },
    {
      question: "How long does delivery take?",
      answer: "Typically 30 days from order confirmation, depending on length and layout.",
    },
  ],
  quoteFields: [
    { name: "width", label: "Belt width", placeholder: "e.g. 600 mm" },
    { name: "length", label: "Conveyor length", placeholder: "e.g. 25 m" },
    {
      name: "load",
      label: "Material carried and tonnes per hour",
      placeholder: "e.g. return sand, 20 tonnes per hour",
      wide: true,
    },
  ],
  related: ["conveyor-rollers", "sand-hoppers-and-bins", "vibratory-knockout-machine", "pallet-cars"],
};
