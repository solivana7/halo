import type { Citation } from "@/lib/queriers/types";

// Gemini (Grounding with Google Search) returns every source as an opaque
// vertexaisearch.cloud.google.com/grounding-api-redirect/... link and puts the
// real site's domain in the citation title (e.g. "solivana.com"). Use the title
// as the host for those, so Gemini sources count like everyone else's.
const GROUNDING_REDIRECT_HOST = "vertexaisearch.cloud.google.com";
const DOMAIN_LIKE = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/;

export function hostOf(url: string): string | null {
  try {
    return new URL(url).hostname.replace(/^www\./, "").toLowerCase();
  } catch {
    return null;
  }
}

export function citationHost(c: Pick<Citation, "url" | "title">): string | null {
  const host = hostOf(c.url);
  if (host === GROUNDING_REDIRECT_HOST) {
    const title = (c.title ?? "").trim().toLowerCase().replace(/^www\./, "");
    return DOMAIN_LIKE.test(title) ? title : host;
  }
  return host;
}
