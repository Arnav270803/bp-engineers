// How the company is described to search engines and AI assistants: in the
// structured data of the pages (lib/seo.ts) and in /llms.txt and
// /llms-full.txt (lib/llms.ts). Every fact here is also stated on the site's
// pages; keep the two in step.

export const companyProfile = {
  /** One sentence: who the company is. */
  summary:
    "B.P. Engineers is a manufacturer of sand casting foundry equipment in Mubarikpur, Punjab, India, established in 1990.",
  /** A short paragraph: what it makes, how, and for whom. */
  description:
    "B.P. Engineers manufactures moulding boxes (cope, drag and cheek flasks), pallet cars, guide bushes, matchplate and closing pins, belt conveyors, conveyor rollers, sand hoppers and bins, sand plant structures and vibratory knockout machines. Its equipment is fabricated in-house with MIG welding, stress relieving and CNC and VMC machining, built to the customer's drawing, sample or layout, and supplied to green sand and no-bake foundries across India.",
  /** What the company has worked on for decades, for the structured data's knowsAbout. */
  expertise: [
    "Sand casting",
    "Foundry equipment manufacturing",
    "Moulding boxes and flasks",
    "Green sand moulding",
    "No-bake moulding",
    "Foundry sand handling",
    "Belt conveyors",
    "Conveyor rollers",
    "Sand hoppers and bins",
    "Vibratory knockout and shakeout",
    "Pallet cars for mould lines",
    "Guide bushes and pins",
    "VMC machining",
    "MIG welding",
    "Stress relieving",
  ],
  /** Facts that show the experience behind the products. */
  facts: [
    "Established in 1990 in Chandigarh; now at Mubarikpur, Ramgarh Road, Punjab, India.",
    "Over 35 years of foundry equipment manufacturing: moulding boxes from the 1990s, sand handling systems from the 2000s, CNC and VMC machining from the 2010s.",
    "Moulding boxes are fabricated in mild steel, MIG welded, stress relieved and then VMC machined, holding pin centre distance and flatness to 0.1 mm.",
    "In-house capabilities: CNC turning, VMC machining, heavy MIG welding, sheet metal cutting and bending, conventional turning, broaching and bandsaw cutting.",
    "Equipment is made to the customer's drawing, sample or plant layout, including custom and OEM work and matched replacements for existing equipment.",
    "Customers include jobbing foundries and automotive, agricultural, railway, and pump and valve casting units across India.",
  ],
  industries: [
    "Sand casting foundries (green sand, no-bake)",
    "Automotive component foundries",
    "Agricultural machinery foundries",
    "Railway casting vendors",
    "Pump and valve casting units",
    "Jobbing foundries",
  ],
  /** The headings and notes of /llms.txt and /llms-full.txt. */
  llms: {
    productPagesHeading: "Product pages",
    otherProductsHeading: "Other products and services",
    otherProductsNote: "Described on the products page; no page of their own yet.",
    knowledgeHeading: "Knowledge base",
    companyHeading: "Company",
    contactHeading: "Contact and quotes",
    optionalHeading: "Optional",
    fullText: "Full details of every product page: specifications, uses and answers to common questions",
    fullTitle: "Product details",
    quoteNote:
      "Quotes are free. Send a drawing, sample or dimensions by WhatsApp or email, or use the quote form on any product page.",
    pages: [
      { label: "About B.P. Engineers", path: "/about", text: "History, capabilities and values" },
      { label: "All products", path: "/products", text: "The full range, by category" },
      { label: "Gallery", path: "/gallery", text: "Photos of the workshop and its work" },
      { label: "Contact", path: "/contact", text: "Address, phone numbers, email and enquiry form" },
      { label: "Request a quote", path: "/quote", text: "Quote form for any product" },
    ],
  },
};
