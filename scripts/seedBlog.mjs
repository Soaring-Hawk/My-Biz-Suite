/**
 * One-time seed script: fetches all GHL blog posts and inserts them into the DB.
 * Run with: node scripts/seedBlog.mjs
 */
import { createConnection } from "mysql2/promise";

const GHL_BASE = "https://services.leadconnectorhq.com";
const GHL_VERSION = "2021-07-28";
const PIT = process.env.GHL_PIT;
const LOC = process.env.GHL_API_KEY ?? "VEQ3B9RY3HTaasejGB3m";
const DB_URL = process.env.DATABASE_URL;

const GHL_BLOGS = {
  "My Biz Suite Articles": "YkLlunXz05adDAycsr20",
};

async function ghlFetch(path) {
  const res = await fetch(`${GHL_BASE}${path}`, {
    headers: { Authorization: `Bearer ${PIT}`, Version: GHL_VERSION, Accept: "application/json" },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`GHL API ${res.status}: ${text.slice(0, 200)}`);
  }
  return res.json();
}

async function fetchBlog(blogId, blogName) {
  const posts = [];
  let offset = 0;
  while (true) {
    const data = await ghlFetch(
      `/blogs/posts/all?locationId=${LOC}&blogId=${blogId}&limit=10&offset=${offset}&status=PUBLISHED`
    );
    const batch = data.blogs ?? [];
    if (!batch.length) break;
    for (const p of batch) {
      const cats = (p.categories ?? []).map(c => ({ _id: c._id, label: c.label, urlSlug: c.urlSlug }));
      posts.push({
        id: p._id,
        title: p.title ?? "",
        description: p.description ?? "",
        urlSlug: p.urlSlug ?? "",
        imageUrl: p.imageUrl ?? null,
        imageAltText: p.imageAltText ?? null,
        categories: JSON.stringify(cats),
        blogId,
        blogName,
        status: "PUBLISHED",
        publishedAt: new Date(p.publishedAt ?? Date.now()),
      });
    }
    if (batch.length < 10) break;
    offset += 10;
  }
  return posts;
}

async function main() {
  if (!PIT) { console.error("GHL_PIT not set"); process.exit(1); }
  if (!DB_URL) { console.error("DATABASE_URL not set"); process.exit(1); }

  const conn = await createConnection(DB_URL);
  let total = 0;

  for (const [blogName, blogId] of Object.entries(GHL_BLOGS)) {
    console.log(`Fetching from "${blogName}"...`);
    const posts = await fetchBlog(blogId, blogName);
    console.log(`  → ${posts.length} posts`);

    for (const p of posts) {
      await conn.execute(
        `INSERT INTO blog_posts (id, title, description, urlSlug, imageUrl, imageAltText, categories, blogId, blogName, status, publishedAt, syncedAt)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
         ON DUPLICATE KEY UPDATE
           title=VALUES(title), description=VALUES(description), urlSlug=VALUES(urlSlug),
           imageUrl=VALUES(imageUrl), imageAltText=VALUES(imageAltText), categories=VALUES(categories),
           status=VALUES(status), publishedAt=VALUES(publishedAt), syncedAt=NOW()`,
        [p.id, p.title, p.description, p.urlSlug, p.imageUrl, p.imageAltText,
         p.categories, p.blogId, p.blogName, p.status, p.publishedAt]
      );
      total++;
    }
  }

  await conn.end();
  console.log(`\nDone! Synced ${total} posts into blog_posts table.`);
}

main().catch(e => { console.error("Seed failed:", e.message); process.exit(1); });
