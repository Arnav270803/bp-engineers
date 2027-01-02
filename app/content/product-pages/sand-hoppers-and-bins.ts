// From the "Sand Hoppers & Bins" sheet of the sand handling product page workbook.
import { sandHandlingEquipment } from "./shared";
import type { ProductPage } from "./types";

export const sandHoppersAndBins: ProductPage = {
  slug: "sand-hoppers-and-bins",
  category: sandHandlingEquipment,
  number: "03",
  name: "Sand Hoppers & Bins",
  shortName: "Sand hoppers & bins",
  drawing: "sand-hoppers",
  meta: {
    title: "Sand Hoppers, Bins & Chutes for Foundries | B.P. Engineers, Punjab",
    description:
      "MS sand hoppers, feed bins and discharge chutes for foundry sand plants and moulding lines, made to your capacity and discharge angle. Request a quote.",
  },
  hero: {
    eyebrow: "45 days lead time",
    title: { lines: ["Sand hoppers,", "bins and chutes"], accent: "for foundries." },
    standfirst:
      "Hoppers and bins hold sand where the plant needs it: ahead of the mixer, in storage, and above the moulding machines.",
    caption: "Sand hopper with slide gate, elevation",
  },
  overview: {
    title: { lines: ["Steep walls and outlets sized "], accent: "for your sand." },
    lead: "B.P. Engineers fabricates MS storage hoppers, feed bins and discharge chutes to your capacity, available space and discharge angle, for a steady flow of sand through the plant.",
    body: [
      "Green sand is moist and sticky, so it does not flow like dry material. In a hopper with shallow walls or a small outlet it bridges or rat-holes, and moulding waits while someone clears it with a rod. Steep walls and outlets sized for your sand keep it flowing to the next machine.",
    ],
  },
  types: {
    title: { lines: ["Storage, feed, discharge, or made to "], accent: "your space." },
    items: [
      { name: "Storage hoppers", text: "Bulk storage for prepared, return or new sand in the sand plant" },
      {
        name: "Feed bins",
        text: "Hold sand above the moulding machines or ahead of the mixer and feed it at a steady rate",
      },
      {
        name: "Discharge chutes",
        text: "Guide sand from hoppers and conveyors into the next machine or belt",
      },
      { name: "Custom", text: "Made to your capacity, drawing or available space" },
    ],
  },
  specs: {
    title: { lines: ["Made to your capacity and "], accent: "discharge angle." },
    rows: [
      { label: "Material", value: "MS fabricated" },
      { label: "Plate thickness", value: "As per capacity" },
      { label: "Capacity", value: "Made to your required capacity" },
      { label: "Discharge", value: "Custom angles to suit your sand and layout" },
      { label: "Discharge gate", value: "Manual slide gate" },
      { label: "Flow aids", value: "On request" },
      { label: "Finish", value: "Painted" },
      { label: "Lead time", value: "45 days" },
    ],
  },
  whereUsed: {
    statement:
      "Sand plants (storage before and after the mixer), moulding lines (feed bins over the moulding machines), core shops, and storage for new sand and additives, in green sand and no-bake foundries.",
  },
  reasons: [
    "35+ years in foundry equipment manufacturing",
    "Wall angles and outlets designed around how foundry sand actually flows",
    "Made to fit your space, capacity and conveyor layout",
    "Hoppers, conveyors and support structures from one supplier",
  ],
  faqs: [
    {
      question: "Can you make a hopper to fit my available space?",
      answer:
        "Yes. Send the space dimensions, the capacity you need, and what feeds it and what it discharges into, and we’ll quote.",
    },
    {
      question: "Why does sand get stuck in hoppers, and can you fix it?",
      answer:
        "Moist green sand bridges across shallow walls and small outlets. Steeper walls, a larger outlet and, where needed, a vibrator keep it moving. We can modify or replace existing hoppers.",
    },
    {
      question: "Do you supply the support structure as well?",
      answer: "Yes. We make the support frames, platforms and walkways too: see Sand Plant Structures.",
    },
    {
      question: "How long does delivery take?",
      answer: "Typically 45 days from order confirmation, depending on size.",
    },
  ],
  quoteFields: [
    { name: "capacity", label: "Capacity", placeholder: "e.g. 5 tonnes of prepared sand" },
    { name: "discharge", label: "Discharge type", placeholder: "e.g. slide gate onto a belt" },
    { name: "space", label: "Available space (L × W × H)", placeholder: "e.g. 2 × 2 × 3 m", wide: true },
  ],
  related: ["conveyor-belt-systems", "sand-plant-structures", "conveyor-rollers"],
};
