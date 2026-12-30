// Written to a file at build time (lib/llms.ts).
import { llmsFullTxt } from "~/lib/llms";

export function loader() {
  return new Response(llmsFullTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
