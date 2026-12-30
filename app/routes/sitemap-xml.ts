// Written to a file at build time (lib/llms.ts).
import { sitemapXml } from "~/lib/llms";

export function loader() {
  return new Response(sitemapXml(new Date().toISOString().slice(0, 10)), {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
