import fallbackData from "@/content/medium-fallback.json";
import overridesData from "@/content/blog-overrides.json";

const MEDIUM_FEED_URL = "https://medium.com/feed/@abdelruhman.abas";

export type MediumPost = {
  title: string;
  url: string;
  publishedAt: string;
  categories: string[];
  coverImage: string | null;
  excerpt: string;
  readTimeMinutes: number | null;
};

export type MediumPosts = {
  posts: MediumPost[];
  isFallback: boolean;
};

const fallbackPosts = fallbackData as MediumPost[];
const overrides = overridesData as { pinned?: string[] };

function unwrapCdata(value: string | null): string {
  if (!value) {
    return "";
  }

  const trimmed = value.trim();
  if (trimmed.startsWith("<![CDATA[") && trimmed.endsWith("]]>")) {
    return trimmed.slice(9, -3);
  }

  return trimmed;
}

function decodeEntities(value: string): string {
  return value
    .replace(/&#(\d+);/g, (_, code: string) =>
      String.fromCodePoint(Number(code))
    )
    .replace(/&#x([0-9a-f]+);/gi, (_, code: string) =>
      String.fromCodePoint(parseInt(code, 16))
    )
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function extractTag(xml: string, tag: string): string | null {
  const match = xml.match(
    new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, "i")
  );
  return match ? match[1] : null;
}

function stripHtml(html: string): string {
  return decodeEntities(html.replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function extractCover(html: string): string | null {
  const images = Array.from(
    html.matchAll(/<img[^>]+src="([^"]+)"/g),
    (match) => match[1]
  );
  return images.find((src) => !src.includes("medium.com/_/stat")) ?? null;
}

function makeExcerpt(html: string, maxLength = 180): string {
  const text = stripHtml(html);

  if (text.length <= maxLength) {
    return text;
  }

  const cut = text.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : maxLength).trimEnd()}…`;
}

function parseFeed(xml: string): MediumPost[] {
  const items = Array.from(xml.matchAll(/<item>([\s\S]*?)<\/item>/g), (match) =>
    match[1]
  );

  const posts = items.flatMap((item): MediumPost[] => {
    const title = decodeEntities(unwrapCdata(extractTag(item, "title"))).trim();
    const rawUrl = unwrapCdata(extractTag(item, "link")).trim();
    const rawDate = unwrapCdata(extractTag(item, "pubDate"));
    const date = new Date(rawDate);

    if (!title || !rawUrl || Number.isNaN(date.getTime())) {
      return [];
    }

    const content =
      unwrapCdata(extractTag(item, "content:encoded")) ||
      unwrapCdata(extractTag(item, "description"));

    const categories = Array.from(
      item.matchAll(/<category(?:\s[^>]*)?>([\s\S]*?)<\/category>/gi),
      (match) => decodeEntities(unwrapCdata(match[1])).trim()
    ).filter(Boolean);

    const plainText = stripHtml(content);
    const wordCount = plainText ? plainText.split(/\s+/).length : 0;

    return [
      {
        title,
        url: rawUrl.replace(/\?source=rss.*$/, ""),
        publishedAt: date.toISOString(),
        categories: Array.from(new Set(categories)),
        coverImage: extractCover(content),
        excerpt: makeExcerpt(content),
        readTimeMinutes: wordCount
          ? Math.max(1, Math.round(wordCount / 200))
          : null,
      },
    ];
  });

  return posts.sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

function applyPinned(posts: MediumPost[]): MediumPost[] {
  const pinned = overrides.pinned ?? [];

  if (pinned.length === 0) {
    return posts;
  }

  const pinnedPosts: MediumPost[] = [];

  for (const key of pinned) {
    const match = posts.find(
      (post) =>
        !pinnedPosts.includes(post) &&
        (post.url === key || post.url.startsWith(key) || post.title === key)
    );

    if (match) {
      pinnedPosts.push(match);
    }
  }

  return [
    ...pinnedPosts,
    ...posts.filter((post) => !pinnedPosts.includes(post)),
  ];
}

export async function getMediumPosts(): Promise<MediumPosts> {
  try {
    const response = await fetch(MEDIUM_FEED_URL, {
      headers: {
        Accept: "application/rss+xml, application/xml, text/xml",
      },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`Medium feed responded with ${response.status}`);
    }

    const posts = parseFeed(await response.text());

    if (posts.length === 0) {
      throw new Error("Medium feed returned no posts");
    }

    return { posts: applyPinned(posts), isFallback: false };
  } catch (error) {
    console.warn(
      "[medium] Could not load the Medium feed, using cached posts.",
      error
    );

    return { posts: applyPinned(fallbackPosts), isFallback: true };
  }
}
