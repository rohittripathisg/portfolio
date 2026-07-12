import { XMLParser } from "fast-xml-parser";
import { fallbackArticles, siteConfig, type Article } from "./data";

// Derives the Medium username from siteConfig.social.medium (e.g. "https://medium.com/@johndoe")
function getMediumUsername(): string | null {
  const match = siteConfig.social.medium?.match(/@([\w.-]+)/);
  return match ? match[1] : null;
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export async function getMediumArticles(): Promise<Article[]> {
  const username = getMediumUsername();
  if (!username) return fallbackArticles;

  try {
    const res = await fetch(`https://medium.com/feed/@${username}`, {
      next: { revalidate: 3600 }, // revalidate hourly
      headers: { "User-Agent": "Mozilla/5.0" },
    });

    if (!res.ok) return fallbackArticles;

    const xml = await res.text();
    const parser = new XMLParser({ ignoreAttributes: false });
    const parsed = parser.parse(xml);

    const items = parsed?.rss?.channel?.item;
    if (!items) return fallbackArticles;

    const list = Array.isArray(items) ? items : [items];

    const articles: Article[] = list.slice(0, 6).map((item: any) => {
      const rawDescription: string = item["content:encoded"] || item.description || "";
      const excerpt = stripHtml(rawDescription).slice(0, 160) + "…";

      return {
        title: item.title ?? "Untitled",
        excerpt,
        url: item.link ?? siteConfig.social.medium,
        date: item.pubDate
          ? new Date(item.pubDate).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })
          : "",
      };
    });

    return articles.length > 0 ? articles : fallbackArticles;
  } catch {
    return fallbackArticles;
  }
}
