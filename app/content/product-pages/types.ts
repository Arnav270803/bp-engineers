// The shape of a product page. Each page's text is in its own file in this
// folder, taken from the product page workbook.

/** The line drawing that stands for a product (components/product-page/ProductDrawing). */
export type DrawingKind =
  | "moulding-boxes"
  | "pallet-cars"
  | "bushes"
  | "matchplate-pins"
  | "closing-pins"
  | "conveyor-belts"
  | "conveyor-rollers"
  | "sand-hoppers"
  | "sand-plant-structures"
  | "knockout-machine";

/** A headline whose last words take the accent colour. Each entry of `lines` starts a new line. */
export interface Headline {
  lines: string[];
  accent: string;
}

export interface ProductCategory {
  slug: string;
  label: string;
  /** Put before a page's number in its drawing number, as "Drg. BP-S01". */
  drawingPrefix: string;
  /** The heading over a page's related products. */
  relatedTitle: Headline;
}

/** What the card of a related product shows. */
export interface RelatedCard {
  key: string;
  name: string;
  label: string;
  excerpt: string;
  drawing: DrawingKind;
  to: string;
}

/**
 * A picture of the product, in public/images/products/. A wide picture fills
 * the large figure; any other sits on the figure's dark sheet, where the
 * drawing would be, and is shown whole.
 */
export interface HeroImage {
  /** Its address, as "/images/products/<category>/<product>-<view>.jpg". */
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Under the figure while the picture is shown. */
  caption: string;
  layout: "fill" | "sheet";
  /** A silent film shown on the sheet in place of the picture, whose `src` is then its first frame. It plays while its slide is shown. */
  film?: string;
}

export interface ProductPage {
  slug: string;
  category: ProductCategory;
  /** Position in its category's series of product pages, as "01". */
  number: string;
  /** As sent with a quote request. */
  name: string;
  /** In lists and cards. */
  shortName: string;
  drawing: DrawingKind;
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    title: Headline;
    standfirst: string;
    /** Under the figure while the drawing is shown. */
    caption: string;
    /**
     * Pictures for the large figure, shown as a slideshow that ends with the
     * drawing. The first is also the picture of a shared link. Without any,
     * the figure is the drawing alone.
     */
    images?: HeroImage[];
  };
  overview: {
    title: Headline;
    lead?: string;
    body?: string[];
    points?: Array<{ label: string; text: string }>;
    process?: { caption: string; steps: Array<{ name: string; text: string }> };
  };
  types: {
    title: Headline;
    /** Left out when the product is only made to order, which the title says. */
    items?: Array<{ name: string; text: string }>;
  };
  specs: {
    title: Headline;
    stats?: Array<{ value: string; unit: string; label: string }>;
    rows: Array<{ label: string; value: string }>;
  };
  sizes?: {
    title: Headline;
    round: { heading: string; columns: [string, string, string]; rows: Array<[number, number, number]> };
    oval: { heading: string; note: string; sizes: Array<[number, number]> };
  };
  whereUsed?: {
    statement: string;
    body?: string[];
    lists?: Array<{ label: string; items: string[] }>;
  };
  reasons: string[];
  faqs: Array<{ question: string; answer: string }>;
  /** What the quote form asks for besides name, company and phone. A wide field takes a whole row. */
  quoteFields: Array<{ name: string; label: string; placeholder: string; wide?: boolean }>;
  /** Slugs of other product pages, in either category. */
  related: string[];
}
