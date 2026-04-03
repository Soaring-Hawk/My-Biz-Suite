/**
 * GHL Blog API integration test
 * Validates that the Private Integration Token is valid and the blog API returns data.
 */
import { describe, it, expect } from "vitest";

const PIT = process.env.GHL_PIT ?? "";
const LOC = process.env.GHL_API_KEY ?? "VEQ3B9RY3HTaasejGB3m";
const GHL_BASE = "https://services.leadconnectorhq.com";

describe("GHL Blog API", () => {
  it("should have GHL_PIT configured", () => {
    expect(PIT).toBeTruthy();
    expect(PIT.startsWith("pit-")).toBe(true);
  });

  it("should return blog sites for the location", async () => {
    const res = await fetch(
      `${GHL_BASE}/blogs/site/all?locationId=${LOC}&skip=0&limit=10`,
      {
        headers: {
          Authorization: `Bearer ${PIT}`,
          Version: "2021-07-28",
          Accept: "application/json",
        },
      }
    );
    expect(res.ok).toBe(true);
    const data = (await res.json()) as { data?: unknown[] };
    expect(Array.isArray(data.data)).toBe(true);
    expect((data.data ?? []).length).toBeGreaterThan(0);
  });

  it("should return published posts from My Biz Suite Articles blog", async () => {
    const blogId = "YkLlunXz05adDAycsr20";
    const res = await fetch(
      `${GHL_BASE}/blogs/posts/all?locationId=${LOC}&blogId=${blogId}&limit=5&offset=0&status=PUBLISHED`,
      {
        headers: {
          Authorization: `Bearer ${PIT}`,
          Version: "2021-07-28",
          Accept: "application/json",
        },
      }
    );
    expect(res.ok).toBe(true);
    const data = (await res.json()) as { blogs?: unknown[] };
    expect(Array.isArray(data.blogs)).toBe(true);
    expect((data.blogs ?? []).length).toBeGreaterThan(0);
  });

  it("fetchAllPosts should return at least 20 posts", async () => {
    const { fetchAllPosts } = await import("./ghlBlog");
    const posts = await fetchAllPosts();
    expect(posts.length).toBeGreaterThanOrEqual(20);
    // Verify shape of first post
    const first = posts[0];
    expect(first).toHaveProperty("title");
    expect(first).toHaveProperty("urlSlug");
    expect(first).toHaveProperty("description");
    expect(first).toHaveProperty("publishedAt");
    expect(first).toHaveProperty("categories");
    expect(Array.isArray(first.categories)).toBe(true);
  });

  it("fetchPostBySlug should find a known post", async () => {
    const { fetchPostBySlug } = await import("./ghlBlog");
    const post = await fetchPostBySlug("small-business-growth-notebook-lm-2026");
    expect(post).not.toBeNull();
    expect(post?.title).toContain("Notebook LM");
  });
});
