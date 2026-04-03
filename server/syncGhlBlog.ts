/**
 * GHL Blog Sync
 * Fetches all published posts from GoHighLevel via the Private Integration API
 * and upserts them into the local blog_posts database table.
 *
 * Called:
 *  - At server startup (initial seed)
 *  - Every hour via setInterval in server/index.ts
 *  - Manually via the admin tRPC procedure blog.sync
 */
import { getDb } from "./db";
import { blogPosts } from "../drizzle/schema";
import { sql } from "drizzle-orm";

const GHL_BASE = "https://services.leadconnectorhq.com";
const GHL_VERSION = "2021-07-28";

const GHL_BLOGS: Record<string, string> = {
  "My Biz Suite Articles": "YkLlunXz05adDAycsr20",
};

const LOCATION_ID = process.env.GHL_API_KEY ?? "VEQ3B9RY3HTaasejGB3m";

async function ghlFetch(path: string): Promise<unknown> {
  const pit = process.env.GHL_PIT;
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
    throw new Error(`GHL API error ${res.status}: ${text.slice(0, 300)}`);
  }
  return res.json();
}

async function fetchPostsFromBlog(
  blogId: string,
  blogName: string
): Promise<Array<typeof blogPosts.$inferInsert>> {
  const posts: Array<typeof blogPosts.$inferInsert> = [];
  let offset = 0;
  const limit = 10;

  while (true) {
    const data = (await ghlFetch(
      `/blogs/posts/all?locationId=${LOCATION_ID}&blogId=${blogId}&limit=${limit}&offset=${offset}&status=PUBLISHED`
    )) as { blogs?: unknown[]; count?: number };

    const batch = (data.blogs ?? []) as Array<Record<string, unknown>>;
    if (!batch.length) break;

    for (const p of batch) {
      const cats = ((p.categories as Array<Record<string, unknown>>) ?? []).map(
        (c) => ({ _id: String(c._id ?? ""), label: String(c.label ?? ""), urlSlug: String(c.urlSlug ?? "") })
      );
      posts.push({
        id: String(p._id ?? ""),
        title: String(p.title ?? ""),
        description: String(p.description ?? ""),
        urlSlug: String(p.urlSlug ?? ""),
        imageUrl: p.imageUrl ? String(p.imageUrl) : null,
        imageAltText: p.imageAltText ? String(p.imageAltText) : null,
        categories: JSON.stringify(cats),
        blogId,
        blogName,
        status: "PUBLISHED",
        publishedAt: new Date(String(p.publishedAt ?? new Date().toISOString())),
      });
    }

    if (batch.length < limit) break;
    offset += limit;
  }
  return posts;
}

export async function syncGhlBlogPosts(): Promise<{ synced: number; error?: string }> {
  try {
    const allPosts: Array<typeof blogPosts.$inferInsert> = [];

    for (const [blogName, blogId] of Object.entries(GHL_BLOGS)) {
      const posts = await fetchPostsFromBlog(blogId, blogName);
      allPosts.push(...posts);
    }

    if (!allPosts.length) {
      return { synced: 0, error: "No posts returned from GHL" };
    }

    // Upsert all posts — insert or update on duplicate primary key
    const db = await getDb();
    if (!db) throw new Error("Database not available");
    for (const post of allPosts) {
      await db.execute(sql`
        INSERT INTO blog_posts (id, title, description, urlSlug, imageUrl, imageAltText, categories, blogId, blogName, status, publishedAt, syncedAt)
        VALUES (
          ${post.id}, ${post.title}, ${post.description}, ${post.urlSlug},
          ${post.imageUrl ?? null}, ${post.imageAltText ?? null},
          ${post.categories}, ${post.blogId}, ${post.blogName},
          ${post.status}, ${post.publishedAt}, NOW()
        )
        ON DUPLICATE KEY UPDATE
          title = VALUES(title),
          description = VALUES(description),
          urlSlug = VALUES(urlSlug),
          imageUrl = VALUES(imageUrl),
          imageAltText = VALUES(imageAltText),
          categories = VALUES(categories),
          status = VALUES(status),
          publishedAt = VALUES(publishedAt),
          syncedAt = NOW()
      `);
    }

    console.log(`[GHL Blog Sync] Synced ${allPosts.length} posts`);
    return { synced: allPosts.length };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("[GHL Blog Sync] Error:", msg);
    return { synced: 0, error: msg };
  }
}
