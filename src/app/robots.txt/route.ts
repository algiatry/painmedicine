import { renderRobots } from "@/lib/crawlers";

export const dynamic = "force-static";

// A route instead of app/robots.ts, which cannot emit comments.
export function GET() {
  return new Response(renderRobots(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
