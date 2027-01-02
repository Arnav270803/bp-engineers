// What search engines and AI assistants read besides a page's visible text:
// its canonical address, the tags that shape a shared link, and structured
// data (JSON-LD, schema.org) that states plainly who B.P. Engineers is and
// what each product is. Facts come from content files; nothing here is shown
// on the page.
import type { MetaDescriptor } from "react-router";
import { companyProfile } from "~/content/company-profile";
import {
  pagesInCategory,
  productPageCategories,
  productPageHref,
  productPages,
  type ProductPage,
} from "~/content/product-pages";
import { site } from "~/content/site";

type LdObject = Extract<MetaDescriptor, { "script:ld+json": unknown }>["script:ld+json"];

/** The full address of a page of this site. The home page has no trailing slash, as its canonical tag always had. */
export function absoluteUrl(path: string): string {
  return path === "/" ? site.canonicalUrl : `${site.canonicalUrl}${path}`;
}

/**
 * Text as a machine should read it: without the invisible characters that
 * keep "0.1 mm" or "45–60" on one line on the page (keep-together.ts).
 */
export function plain(text: string): string {
  return text.replace(/\u2060/g, "").replace(/\u00a0/g, " ");
}

export const organizationId = `${site.canonicalUrl}/#organization`;
const websiteId = `${site.canonicalUrl}/#website`;

/** A short reference to the company, for use inside other structured data. */
const organizationRef = {
  "@type": "Organization",
  "@id": organizationId,
  name: site.name,
  url: site.canonicalUrl,
};

interface PageSeo {
  title: string;
  description: string;
  /** The page's address on this site, as "/products". */
  path: string;
  /** "article" for an article; every other page is a "website". */
  type?: "website" | "article";
  /** Structured data for the page. */
  structuredData?: LdObject[];
  /** The picture of a shared link. Without one, the site's share card. */
  image?: ShareImage;
}

/** A picture on this site, with its size, as `site.shareImage`. */
export interface ShareImage {
  path: string;
  width: number;
  height: number;
  alt: string;
}

/** The pictures of a product page, as `site.shareImage`; the first is the one it shares. */
function productPageImages(page: ProductPage): ShareImage[] {
  return (page.hero.images ?? [])
    .filter((photo) => photo.film === undefined)
    .map((photo) => ({
      path: photo.src,
      width: photo.width,
      height: photo.height,
      alt: photo.alt,
    }));
}

/** The picture a product page shares: its first picture, if it has one. */
export function productPageImage(page: ProductPage): ShareImage | undefined {
  return productPageImages(page)[0];
}

/** The title, description, canonical address, link preview tags and structured data of a page. */
export function pageMeta({
  title,
  description,
  path,
  type = "website",
  structuredData = [],
  image: picture = site.shareImage,
}: PageSeo): MetaDescriptor[] {
  const url = absoluteUrl(path);
  const image = absoluteUrl(picture.path);
  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: type },
    { property: "og:site_name", content: site.name },
    { property: "og:locale", content: "en_IN" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { property: "og:image:width", content: String(picture.width) },
    { property: "og:image:height", content: String(picture.height) },
    { property: "og:image:alt", content: picture.alt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
    ...structuredData.map((data) => ({ "script:ld+json": data })),
  ];
}

/** The company in full: who it is, where, how to reach it, what it knows and what it makes. */
export function organizationData(): LdObject {
  const { postalAddress } = site;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: site.name,
    alternateName: "BP Engineers",
    url: site.canonicalUrl,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl(site.logo.path),
      width: site.logo.width,
      height: site.logo.height,
    },
    image: absoluteUrl(site.shareImage.path),
    slogan: site.tagline,
    description: `${companyProfile.summary} ${companyProfile.description}`,
    foundingDate: site.foundingYear,
    address: {
      "@type": "PostalAddress",
      streetAddress: postalAddress.street,
      addressLocality: postalAddress.locality,
      addressRegion: postalAddress.region,
      addressCountry: postalAddress.country,
    },
    email: site.email.label,
    telephone: site.phones.map((phone) => phone.label),
    contactPoint: site.phones.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone.label,
      contactType: "sales",
      areaServed: "IN",
    })),
    areaServed: { "@type": "Country", name: "India" },
    knowsAbout: companyProfile.expertise,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Foundry equipment",
      itemListElement: productPageCategories.map((category) => ({
        "@type": "OfferCatalog",
        name: category.label,
        itemListElement: pagesInCategory(category).map((page) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Product", name: page.name, url: absoluteUrl(productPageHref(page)) },
        })),
      })),
    },
  };
}

/** The site itself, published by the company. */
export function websiteData(): LdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    url: site.canonicalUrl,
    name: site.name,
    inLanguage: "en-IN",
    publisher: { "@id": organizationId },
  };
}

/** A trail of pages from the home page down to this one. */
export function breadcrumbData(trail: Array<{ name: string; path: string }>): LdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** A product page: the product with every specification, its questions and answers, and where it sits. */
export function productPageData(page: ProductPage): LdObject[] {
  const url = absoluteUrl(productPageHref(page));
  const photos = productPageImages(page);
  const product: LdObject = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: page.name,
    description: plain(
      [page.hero.standfirst, page.overview.lead, ...(page.overview.body ?? [])].filter(Boolean).join(" "),
    ),
    url,
    ...(photos.length > 0 && {
      image: photos.map((photo) => ({
        "@type": "ImageObject",
        url: absoluteUrl(photo.path),
        width: photo.width,
        height: photo.height,
        caption: photo.alt,
      })),
    }),
    category: `Foundry equipment > ${page.category.label}`,
    brand: { "@type": "Brand", name: site.name },
    manufacturer: organizationRef,
    countryOfOrigin: "IN",
    additionalProperty: page.specs.rows.map((row) => ({
      "@type": "PropertyValue",
      name: plain(row.label),
      value: plain(row.value),
    })),
    isRelatedTo: page.related.map((slug) => {
      const other = productPages.find((candidate) => candidate.slug === slug);
      return {
        "@type": "Product",
        name: other?.name ?? slug,
        url: other ? absoluteUrl(productPageHref(other)) : url,
      };
    }),
  };
  const faq: LdObject = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((item) => ({
      "@type": "Question",
      name: plain(item.question),
      acceptedAnswer: { "@type": "Answer", text: plain(item.answer) },
    })),
  };
  const breadcrumb = breadcrumbData([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: page.name, path: productPageHref(page) },
  ]);
  return [product, faq, breadcrumb];
}

/** The products page: every product with a page of its own, in order. */
export function productListData(): LdObject {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${site.name} foundry equipment`,
    itemListElement: productPages.map((page, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: page.name,
      url: absoluteUrl(productPageHref(page)),
    })),
  };
}

/** An article of the knowledge base, written and published by the company. */
export function articleData(article: { title: string; description: string; path: string }): LdObject {
  const url = absoluteUrl(article.path);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url,
    mainEntityOfPage: url,
    image: absoluteUrl(site.shareImage.path),
    inLanguage: "en-IN",
    author: organizationRef,
    publisher: organizationRef,
  };
}
