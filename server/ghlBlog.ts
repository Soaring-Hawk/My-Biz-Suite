/**
 * GHL Blog API helper
 * Fetches blog sites and posts from GoHighLevel via Private Integration Token.
 * All data is fetched server-side — the PIT is never exposed to the browser.
 */

import { ENV } from "./_core/env";

const GHL_BASE = "https://services.leadconnectorhq.com";
const GHL_VERSION = "2021-07-28";

// Known blog site IDs in this GHL account
export const GHL_BLOGS = {
  myBizSuite: "YkLlunXz05adDAycsr20",
  socialPostWizard: "XqCWZ0B1Z04LtbXPbXnC",
} as const;

export type GhlBlogPost = {
  _id: string;
  title: string;
  description: string;
  urlSlug: string;
  imageUrl: string;
  imageAltText: string;
  publishedAt: string;
  updatedAt: string;
  status: string;
  rawHtml?: string;
  categories: Array<{ _id: string; label: string; urlSlug: string }>;
  blogId: string;
  blogName: string;
};

async function ghlFetch(path: string): Promise<unknown> {
  const pit = ENV.ghlPit;
  if (!pit) throw new Error("GHL_PIT not configured");

  const res = await fetch(`${GHL_BASE}${path}`, {
    headers: {
      Authorization: `Bearer ${pit}`,
      Version: GHL_VERSION,
      Accept: "application/json",
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`GHL API error ${res.status}: ${text.slice(0, 200)}`);
  }
  return res.json();
}

/** Fetch all published posts from a single blog, paginating automatically */
async function fetchPostsFromBlog(
  blogId: string,
  blogName: string
): Promise<GhlBlogPost[]> {
  const locationId = ENV.ghlLocationId;
  const posts: GhlBlogPost[] = [];
  let offset = 0;
  const limit = 10;

  while (true) {
    const data = (await ghlFetch(
      `/blogs/posts/all?locationId=${locationId}&blogId=${blogId}&limit=${limit}&offset=${offset}&status=PUBLISHED`
    )) as { blogs?: unknown[] };

    const batch = (data.blogs ?? []) as Array<Record<string, unknown>>;
    if (!batch.length) break;

    for (const p of batch) {
      posts.push({
        _id: String(p._id ?? ""),
        title: String(p.title ?? ""),
        description: String(p.description ?? ""),
        urlSlug: String(p.urlSlug ?? ""),
        imageUrl: String(p.imageUrl ?? ""),
        imageAltText: String(p.imageAltText ?? ""),
        publishedAt: String(p.publishedAt ?? ""),
        updatedAt: String(p.updatedAt ?? ""),
        status: String(p.status ?? ""),
        rawHtml: p.rawHTML ? String(p.rawHTML) : undefined,
        categories: ((p.categories as Array<Record<string, unknown>>) ?? []).map(
          (c) => ({
            _id: String(c._id ?? ""),
            label: String(c.label ?? ""),
            urlSlug: String(c.urlSlug ?? ""),
          })
        ),
        blogId,
        blogName,
      });
    }

    if (batch.length < limit) break;
    offset += limit;
  }

  return posts;
}

/** Fetch all published posts from ALL blogs, sorted newest-first */
export async function fetchAllPosts(): Promise<GhlBlogPost[]> {
  const [myBizPosts, socialPosts] = await Promise.all([
    fetchPostsFromBlog(GHL_BLOGS.myBizSuite, "My Biz Suite Articles"),
    fetchPostsFromBlog(GHL_BLOGS.socialPostWizard, "Social Post Wizard"),
  ]);

  const all = [...myBizPosts, ...socialPosts];
  all.sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
  return all;
}

/** Fetch a single post by slug (searches across all blogs) */
export async function fetchPostBySlug(
  slug: string
): Promise<GhlBlogPost | null> {
  const all = await fetchAllPosts();
  return all.find((p) => p.urlSlug === slug) ?? null;
}

/** Fetch a single post's full HTML content by post ID */
export async function fetchPostContent(
  postId: string,
  blogId: string
): Promise<string> {
  const locationId = ENV.ghlLocationId;
  const data = (await ghlFetch(
    `/blogs/posts/${postId}?locationId=${locationId}&blogId=${blogId}`
  )) as Record<string, unknown>;

  return String(
    data.rawHTML ?? data.rawHtml ?? data.description ?? ""
  );
}
