// From the "Conveyor Rollers" sheet of the sand handling product page workbook.
// The sheet's intro and description give 63 to 219 mm, its specifications 50 to
// 150 mm as standard with other diameters to drawing; the page follows the
// specifications throughout (ARCHITECTURE.md, "Open items").
import { sandHandlingEquipment } from "./shared";
import type { ProductPage } from "./types";

export const conveyorRollers: ProductPage = {
  slug: "conveyor-rollers",
  category: sandHandlingEquipment,
  number: "02",
  name: "Conveyor Rollers",
  shortName: "Conveyor rollers",
  drawing: "conveyor-rollers",
  meta: {
    title: "Conveyor Rollers: Idler, Return & Drive | B.P. Engineers, Punjab",
    description:
      "Idler, return and drive rollers in MS and GI tube, 50 to 150 mm diameter as standard and other sizes to drawing, heavy duty, with machined bearing housings. Request a quote.",
  },
  hero: {
    eyebrow: "10–15 days lead time",
    title: { lines: ["Conveyor rollers:", "idler, return"], accent: "and drive." },
    standfirst: "Conveyor rollers carry the belt, or the load itself, along every metre of a conveyor.",
    caption: "Conveyor roller, elevation",
    images: [
      {
        src: "/images/products/sand-handling-equipment/conveyor-rollers.jpg",
        width: 857,
        height: 800,
        alt: "Stacks of red-brown conveyor rollers with their shafts, loaded on a truck",
        caption: "Conveyor rollers, loaded on a truck",
        layout: "sheet",
      },
    ],
  },
  overview: {
    title: { lines: ["Machined housings keep the bearing "], accent: "square to the shaft." },
    lead: "B.P. Engineers makes idler, return and drive rollers in MS and GI tube, 50 mm to 150 mm in diameter as standard and other diameters to your drawing, with precision-machined bearing housings, in standard and heavy-duty grades. Made to your size, or to match the rollers already on your line.",
    body: [
      "Foundry sand and dust get into everything. A roller with a poorly machined bearing seat or an out-of-round tube soon seizes or wobbles, wearing the belt, pulling it off track and stopping the line. Machined housings keep the bearing square to the shaft, so the roller turns freely and lasts longer.",
    ],
  },
  types: {
    title: { lines: ["Carrying, return, drive, or matched to "], accent: "your line." },
    items: [
      { name: "Carrying (idler) rollers", text: "Support the loaded belt, on flat or troughed conveyors" },
      { name: "Return rollers", text: "Support the empty belt on its way back" },
      {
        name: "Drive (sprocket) rollers",
        text: "Chain-driven rollers with single or double sprockets, for powered roller conveyors",
      },
      { name: "Custom rollers", text: "Made to your drawing, sample or existing roller" },
    ],
  },
  specs: {
    title: { lines: ["Heavy duty, sealed and "], accent: "true-running." },
    stats: [
      { value: "50–150", unit: "mm", label: "Standard diameters" },
      { value: "10–15", unit: "days", label: "Lead time" },
      { value: "25", unit: "pieces", label: "Minimum order" },
    ],
    rows: [
      { label: "Tube material", value: "MS or GI" },
      { label: "Diameter range", value: "50 mm to 150 mm as standard; other diameters made to your drawing" },
      { label: "Length", value: "As per your conveyor or belt width" },
      { label: "Grade", value: "Heavy duty" },
      { label: "Bearing housing", value: "Precision machined" },
      { label: "Bearings", value: "Sealed ball bearings. Make: SKF / Nachi-Fujikoshi" },
      { label: "Shaft", value: "EN8" },
      { label: "Finish", value: "Painted" },
      { label: "Lead time", value: "10–15 days" },
      { label: "MOQ", value: "25 pieces" },
    ],
  },
  whereUsed: {
    statement:
      "Carrying and return rollers for belt conveyors in sand plants and moulding lines, sprocket rollers for chain-driven roller conveyors, and replacement rollers for conveyors already in service, in foundries and other bulk-handling plants.",
  },
  reasons: [
    "35+ years in foundry equipment manufacturing",
    "Machined bearing housings for true-running, low-maintenance rollers",
    "MS or GI tube to suit your load",
    "Made to your size, or matched to your existing rollers",
  ],
  faqs: [
    {
      question: "Can you match the rollers on my existing conveyor?",
      answer:
        "Yes. Send a sample roller or its diameter, length, shaft size and end fitting, and we’ll quote.",
    },
    {
      question: "Should I choose MS or GI rollers?",
      answer:
        "MS suits most indoor foundry duty. GI resists rust where rollers run outdoors or in damp areas. Tell us where the conveyor runs and we’ll recommend one.",
    },
    {
      question: "Do you make sprocket rollers for chain-driven conveyors?",
      answer: "Yes, with single or double sprockets to suit your chain.",
    },
    { question: "What is your minimum order quantity?", answer: "25 rollers." },
    { question: "How long does delivery take?", answer: "10–15 days." },
  ],
  quoteFields: [
    { name: "size", label: "Roller diameter and length", placeholder: "e.g. 89 mm × 600 mm" },
    { name: "shaft", label: "Shaft size", placeholder: "e.g. 20 mm" },
    { name: "quantity", label: "Quantity", placeholder: "e.g. 50 rollers" },
  ],
  related: ["conveyor-belt-systems", "pallet-cars", "sand-hoppers-and-bins"],
};
