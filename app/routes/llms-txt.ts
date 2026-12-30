// Written to a file at build time (lib/llms.ts).
import { llmsTxt } from "~/lib/llms";

export function loader() {
  return new Response(llmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
