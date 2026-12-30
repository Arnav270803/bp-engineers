// The product pages, in the order of the series. Each page's text is in its own
// file in this folder, taken from the product page workbooks. This file is also
// read by react-router.config.ts, so it imports nothing through "~/".
import { bushes } from "./bushes";
import { closingPins } from "./closing-pins";
import { conveyorBeltSystems } from "./conveyor-belt-systems";
import { conveyorRollers } from "./conveyor-rollers";
import { keepTogether } from "./keep-together";
import { matchplateMouldingPins } from "./matchplate-moulding-pins";
import { mouldingBoxes } from "./moulding-boxes";
import { palletCars } from "./pallet-cars";
import { sandHoppersAndBins } from "./sand-hoppers-and-bins";
import { sandPlantStructures } from "./sand-plant-structures";
import { castingEquipment, sandHandlingEquipment } from "./shared";
import type { ProductCategory, ProductPage, RelatedCard } from "./types";
import { vibratoryKnockoutMachine } from "./vibratory-knockout-machine";

export type { DrawingKind, Headline, HeroImage, ProductCategory, ProductPage, RelatedCard } from "./types";
export { castingEquipment, productPageText, sandHandlingEquipment } from "./shared";

// The page title and description are left as written.
const tidy = (page: ProductPage): ProductPage => ({ ...keepTogether(page), meta: page.meta });

/** The categories that have product pages, in the order the products page shows them. */
export const productPageCategories: ProductCategory[] = [castingEquipment, sandHandlingEquipment];

export const productPages: ProductPage[] = [
  mouldingBoxes,
  palletCars,
  bushes,
  matchplateMouldingPins,
  closingPins,
  conveyorBeltSystems,
  conveyorRollers,
  sandHoppersAndBins,
  sandPlantStructures,
  vibratoryKnockoutMachine,
].map(tidy);

export function productPageHref(page: ProductPage): string {
  return `/products/${page.category.slug}/${page.slug}`;
}

/** Every product page's address, for pre-rendering. */
export const productPagePaths = productPages.map(productPageHref);

export function findProductPage(
  category: string | undefined,
  slug: string | undefined,
): ProductPage | undefined {
  return productPages.find((page) => page.category.slug === category && page.slug === slug);
}

/** The pages of one category, in order. */
export function pagesInCategory(category: ProductCategory): ProductPage[] {
  return productPages.filter((page) => page.category.slug === category.slug);
}

/** A page's place in its category, as "01 / 05". */
export function seriesLabel(page: ProductPage): string {
  return `${page.number} / ${String(pagesInCategory(page.category).length).padStart(2, "0")}`;
}

/** The address of the product page with this slug. */
export function productPagePath(slug: string): string {
  const page = productPages.find((candidate) => candidate.slug === slug);
  if (!page) throw new Error(`There is no product page "${slug}".`);
  return productPageHref(page);
}

/**
 * The products a page lists as related, each with what its card shows. A
 * product of the same category is labelled with its place in the series, one
 * of the other category with that category's name.
 */
export function relatedProducts(page: ProductPage): RelatedCard[] {
  return page.related.map((slug) => {
    const other = productPages.find((candidate) => candidate.slug === slug);
    if (!other) throw new Error(`There is no product page "${slug}".`);
    return {
      key: other.slug,
      name: other.shortName,
      label: other.category.slug === page.category.slug ? seriesLabel(other) : other.category.label,
      excerpt: other.hero.standfirst,
      drawing: other.drawing,
      to: productPageHref(other),
    };
  });
}
