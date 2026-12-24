import { metadataCopy, type PageName } from "@/content/metadata";
import { getLabSummaries, labPath } from "@/lib/lab";
import { isDraft } from "@/lib/metadata";
import { routePath } from "@/lib/routes";
import { getSiteUrl } from "@/lib/site-url";

export const dynamic = "force-static";

/** Summary of the site for AI assistants. It is made from the texts of the site. */
export function GET() {
  const siteUrl = getSiteUrl();
  const pages = (Object.keys(metadataCopy.en) as PageName[])
    .filter((page) => page !== "home" && !isDraft(page))
    .map((page) => {
      const { title, description } = metadataCopy.en[page];
      return `- [${title}](${siteUrl}${routePath("en", page)}): ${description}`;
    });
  const articles = getLabSummaries("en").map(
    ({ slug, title, summary }) => `- [${title}](${siteUrl}${labPath("en", slug)}): ${summary}`,
  );

  const text = [
    "# Amawa Ventures",
    `> ${metadataCopy.en.home.description}`,
    `Company based in Valencia (Spain) and Košice (Slovakia). The site is in English (${siteUrl}/en) and Spanish (${siteUrl}/es).`,
    "## Pages",
    pages.join("\n"),
    "## Amawa Lab",
    articles.join("\n"),
  ].join("\n\n");

  return new Response(`${text}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
