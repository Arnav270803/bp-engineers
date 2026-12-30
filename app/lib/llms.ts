// The plain-text files for crawlers, written at build time from the same
// content as the pages, so they always agree with them:
//
// - /robots.txt allows every crawler, and names the AI crawlers so that their
//   permission is explicit.
// - /sitemap.xml lists every page.
// - /llms.txt is a short guide to the site for AI assistants (llmstxt.org).
// - /llms-full.txt holds every product page in full, as Markdown.
import { readFileSync, readdirSync } from "node:fs";
import { companyProfile } from "~/content/company-profile";
import {
  pagesInCategory,
  productPageCategories,
  productPageHref,
  productPagePaths,
  productPageText,
  type ProductPage,
} from "~/content/product-pages";
import { productCategories } from "~/content/products";
import { site } from "~/content/site";
import { absoluteUrl, plain } from "./seo";

// These files are written at build time, on the build machine, so the
// articles can be read from disk as written.
const articleFolder = "app/content/blog";

interface Article {
  path: string;
  title: string;
  description: string;
  body: string;
}

function articles(): Article[] {
  return readdirSync(articleFolder)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const source = readFileSync(`${articleFolder}/${file}`, "utf8");
      const field = (name: string) => source.match(new RegExp(`${name}:\\s*"([^"]*)"`))?.[1] ?? "";
      // The article's text is everything after the frontmatter export.
      // Components such as <InfoBox title="…"> become a bold heading.
      const body = source
        .replace(/^export const frontmatter = \{[\s\S]*?\n\};\n/, "")
        .replace(/<[A-Z]\w*\s+title="([^"]*)"\s*>/g, "**$1**")
        .replace(/<\/?[A-Z]\w*[^>]*>/g, "")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
      return {
        path: `/blog/${file.replace(/\.mdx$/, "")}`,
        title: field("metaTitle"),
        description: field("metaDescription"),
        body,
      };
    });
}

/** Every page of the site that has its own address. */
const sitePages = ["/", "/about", "/products", "/gallery", "/blog", "/contact", "/quote"];

export function allPagePaths(): string[] {
  return [...sitePages, ...articles().map((article) => article.path), ...productPagePaths];
}

/** The crawlers of AI assistants and search engines, named in robots.txt. */
const namedCrawlers = [
  "Googlebot",
  "Bingbot",
  "Google-Extended",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
  "Amazonbot",
  "Meta-ExternalAgent",
  "DuckAssistBot",
  "MistralAI-User",
  "cohere-ai",
  "CCBot",
];

export function robotsTxt(): string {
  return [
    `# ${site.domain}: every page may be crawled and used by search engines and AI assistants.`,
    "User-agent: *",
    "Allow: /",
    "",
    "# Named so that their permission is explicit.",
    ...namedCrawlers.map((name) => `User-agent: ${name}`),
    "Allow: /",
    "",
    `Sitemap: ${absoluteUrl("/sitemap.xml")}`,
    "",
  ].join("\n");
}

export function sitemapXml(lastModified: string): string {
  const entries = allPagePaths().map((path) => {
    const priority = path === "/" ? "1.0" : path.startsWith("/products") ? "0.9" : "0.7";
    return `  <url>\n    <loc>${absoluteUrl(path)}</loc>\n    <lastmod>${lastModified}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n");
}

/** The ways to reach the company, as Markdown list items. */
function contactLines(): string[] {
  return [
    `- Address: ${site.address.street}, ${site.address.region}`,
    `- Phone: ${site.phones.map((phone) => phone.label).join(", ")}`,
    `- WhatsApp: ${site.whatsapp.label} (${site.whatsapp.href})`,
    `- Email: ${site.email.label}`,
    `- Website: ${site.canonicalUrl}`,
  ];
}

/** A product's key specifications in one line. */
function specLine(page: ProductPage): string {
  return page.specs.rows.map((row) => `${row.label}: ${row.value}`).join("; ");
}

export function llmsTxt(): string {
  const text = companyProfile.llms;
  const lines: string[] = [
    `# ${site.name}`,
    "",
    `> ${companyProfile.summary} ${companyProfile.description}`,
    "",
    ...companyProfile.facts.map((fact) => `- ${fact}`),
    "",
    `Industries served: ${companyProfile.industries.join("; ")}.`,
    "",
  ];

  for (const category of productPageCategories) {
    lines.push(`## ${category.label}`, "");
    for (const page of pagesInCategory(category)) {
      lines.push(
        `- [${page.name}](${absoluteUrl(productPageHref(page))}): ${page.meta.description} Key specifications: ${specLine(page)}.`,
      );
    }
    lines.push("");
  }

  lines.push(`## ${text.otherProductsHeading}`, "", text.otherProductsNote, "");
  for (const category of productCategories) {
    for (const product of category.products.filter((item) => !item.page)) {
      lines.push(`- [${product.title}](${absoluteUrl("/products")}): ${category.label}. ${product.text}`);
    }
  }
  lines.push("");

  lines.push(`## ${text.knowledgeHeading}`, "");
  for (const article of articles()) {
    lines.push(`- [${article.title}](${absoluteUrl(article.path)}): ${article.description}`);
  }
  lines.push("");

  lines.push(`## ${text.companyHeading}`, "");
  for (const page of text.pages) lines.push(`- [${page.label}](${absoluteUrl(page.path)}): ${page.text}`);
  lines.push("");

  lines.push(`## ${text.contactHeading}`, "", ...contactLines(), "", text.quoteNote, "");

  lines.push(
    `## ${text.optionalHeading}`,
    "",
    `- [${text.fullTitle}](${absoluteUrl("/llms-full.txt")}): ${text.fullText}`,
    "",
  );

  return plain(lines.join("\n"));
}

/** One product page in full, as Markdown. */
function productMarkdown(page: ProductPage): string[] {
  const chapters = productPageText.chapters;
  const lines: string[] = [
    `## ${page.name}`,
    "",
    `- Page: ${absoluteUrl(productPageHref(page))}`,
    `- Category: ${page.category.label}`,
    `- Made by: ${site.name}, ${site.address.street}, ${site.address.region}`,
    "",
    page.hero.standfirst,
    "",
  ];
  if (page.overview.lead) lines.push(page.overview.lead, "");
  for (const paragraph of page.overview.body ?? []) lines.push(paragraph, "");
  for (const point of page.overview.points ?? []) lines.push(`- ${point.label}: ${point.text}`);
  if (page.overview.points) lines.push("");
  if (page.overview.process) {
    lines.push(`${page.overview.process.caption}:`, "");
    page.overview.process.steps.forEach((step, index) =>
      lines.push(`${index + 1}. ${step.name}: ${step.text}`),
    );
    lines.push("");
  }

  if (page.types.items) {
    lines.push(`### ${chapters.types}`, "");
    for (const item of page.types.items) lines.push(`- ${item.name}: ${item.text}`);
    lines.push("");
  }

  lines.push(`### ${chapters.specifications}`, "", "| Specification | Value |", "| --- | --- |");
  for (const row of page.specs.rows) lines.push(`| ${row.label} | ${row.value} |`);
  lines.push("");

  if (page.sizes) {
    const { round, oval } = page.sizes;
    lines.push(`### ${chapters.sizes}`, "", `${round.heading}:`, "");
    lines.push(`| ${round.columns.join(" | ")} |`, `| ${round.columns.map(() => "---").join(" | ")} |`);
    for (const row of round.rows) lines.push(`| ${row.join(" | ")} |`);
    lines.push(
      "",
      `${oval.heading} (${oval.note}): ${oval.sizes.map(([w, l]) => `${w} × ${l} mm`).join(", ")}`,
      "",
    );
  }

  if (page.whereUsed) {
    lines.push(`### ${chapters.whereUsed}`, "", page.whereUsed.statement, "");
    for (const paragraph of page.whereUsed.body ?? []) lines.push(paragraph, "");
    for (const list of page.whereUsed.lists ?? []) lines.push(`${list.label}: ${list.items.join("; ")}`, "");
  }

  lines.push(`### ${chapters.why}`, "");
  for (const reason of page.reasons) lines.push(`- ${reason}`);
  lines.push("", `### ${chapters.faq}`, "");
  for (const item of page.faqs) lines.push(`**${item.question}**`, "", item.answer, "");

  lines.push(
    `### ${chapters.quote}`,
    "",
    `Asked for with a quote: ${["Name", "Company", "Phone", ...page.quoteFields.map((field) => field.label)].join(", ")}. Drawings by WhatsApp (${site.whatsapp.label}) or email (${site.email.label}).`,
    "",
  );
  return lines;
}

export function llmsFullTxt(): string {
  const text = companyProfile.llms;
  const lines: string[] = [
    `# ${site.name}: ${text.fullTitle.toLowerCase()}`,
    "",
    `> ${companyProfile.summary} ${companyProfile.description}`,
    "",
    ...companyProfile.facts.map((fact) => `- ${fact}`),
    "",
    `### ${text.contactHeading}`,
    "",
    ...contactLines(),
    "",
    text.quoteNote,
    "",
  ];
  for (const category of productPageCategories) {
    lines.push(`# ${category.label}`, "");
    for (const page of pagesInCategory(category)) lines.push(...productMarkdown(page));
  }
  for (const article of articles()) {
    lines.push(`# ${article.title}`, "", `- Page: ${absoluteUrl(article.path)}`, "", article.body, "");
  }
  return plain(lines.join("\n"));
}
