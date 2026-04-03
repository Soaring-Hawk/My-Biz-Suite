/**
 * Blog system tests
 * Tests the DB-backed blog procedures and the GHL sync connectivity.
 */
import { describe, it, expect } from "vitest";

const PIT = process.env.GHL_PIT ?? "";
const LOC = process.env.GHL_API_KEY ?? "VEQ3B9RY3HTaasejGB3m";
const GHL_BASE = "https://services.leadconnectorhq.com";
const DB_URL = process.env.DATABASE_URL ?? "";

describe("GHL Blog API connectivity", () => {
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
});

describe("Blog DB cache", () => {
  it("should have DATABASE_URL configured", () => {
    expect(DB_URL).toBeTruthy();
  });

  it("should have blog_posts table with seeded data", async () => {
    const { createConnection } = await import("mysql2/promise");
    const conn = await createConnection(DB_URL);
    const [rows] = await conn.execute("SELECT COUNT(*) as cnt FROM blog_posts WHERE status = 'PUBLISHED'") as [Array<{ cnt: number }>, unknown];
    await conn.end();
    expect(rows[0].cnt).toBeGreaterThanOrEqual(20);
  });

  it("should return posts sorted by publishedAt desc", async () => {
    const { createConnection } = await import("mysql2/promise");
    const conn = await createConnection(DB_URL);
    const [rows] = await conn.execute(
      "SELECT id, title, urlSlug, publishedAt FROM blog_posts WHERE status = 'PUBLISHED' ORDER BY publishedAt DESC LIMIT 5"
    ) as [Array<{ id: string; title: string; urlSlug: string; publishedAt: Date }>, unknown];
    await conn.end();
    expect(rows.length).toBeGreaterThan(0);
    // Verify descending order
    for (let i = 1; i < rows.length; i++) {
      expect(rows[i - 1].publishedAt.getTime()).toBeGreaterThanOrEqual(rows[i].publishedAt.getTime());
    }
  });

  it("should find a specific post by slug", async () => {
    const { createConnection } = await import("mysql2/promise");
    const conn = await createConnection(DB_URL);
    const [rows] = await conn.execute(
      "SELECT id, title, urlSlug FROM blog_posts WHERE urlSlug = ?",
      ["small-business-growth-notebook-lm-2026"]
    ) as [Array<{ id: string; title: string; urlSlug: string }>, unknown];
    await conn.end();
    expect(rows.length).toBe(1);
    expect(rows[0].title).toContain("Notebook LM");
  });

  it("should have valid JSON in categories column", async () => {
    const { createConnection } = await import("mysql2/promise");
    const conn = await createConnection(DB_URL);
    const [rows] = await conn.execute(
      "SELECT categories FROM blog_posts LIMIT 5"
    ) as [Array<{ categories: string }>, unknown];
    await conn.end();
    for (const row of rows) {
      expect(() => JSON.parse(row.categories)).not.toThrow();
      expect(Array.isArray(JSON.parse(row.categories))).toBe(true);
    }
  });
});
