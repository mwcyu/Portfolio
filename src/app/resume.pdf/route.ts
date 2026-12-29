import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Built into the site as a static file. A route, not public/, so it reaches any host that runs the build output.
export const dynamic = "force-static";

export async function GET() {
  const pdf = await readFile(join(process.cwd(), "src/content/resume.pdf"));
  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="Marco Yu - Resume.pdf"',
    },
  });
}
