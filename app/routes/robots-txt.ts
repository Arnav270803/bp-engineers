// Written to a file at build time (lib/llms.ts).
import { robotsTxt } from "~/lib/llms";

export function loader() {
  return new Response(robotsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
