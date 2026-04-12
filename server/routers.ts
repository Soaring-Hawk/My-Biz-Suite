import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { getDb } from "./db";
import { blogPosts } from "../drizzle/schema";
import { desc, eq, like, or } from "drizzle-orm";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  blog: router({
    /** List all published posts from DB cache, optionally filtered by category slug */
    list: publicProcedure
      .input(z.object({ category: z.string().optional() }).optional())
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) return [];
        const rows = await db
          .select()
          .from(blogPosts)
          .where(eq(blogPosts.status, "PUBLISHED"))
          .orderBy(desc(blogPosts.publishedAt));
        const parsed = rows.map((r) => ({
          ...r,
          categories: (() => { try { return JSON.parse(r.categories); } catch { return []; } })(),
        }));
        if (input?.category) {
          return parsed.filter((p) =>
            p.categories.some((c: { urlSlug: string }) => c.urlSlug === input.category)
          );
        }
        return parsed;
      }),

    /** Return all unique categories from published posts */
    categories: publicProcedure
      .query(async () => {
        const db = await getDb();
        if (!db) return [];
        const rows = await db
          .select({ categories: blogPosts.categories })
          .from(blogPosts)
          .where(eq(blogPosts.status, "PUBLISHED"));
        const seen = new Map<string, string>();
        for (const row of rows) {
          let cats: Array<{ label?: string; name?: string; urlSlug: string }> = [];
          try { cats = JSON.parse(row.categories); } catch { /* skip */ }
          for (const c of cats) {
            const displayName = c.label ?? c.name ?? c.urlSlug;
            if (c.urlSlug && !seen.has(c.urlSlug)) seen.set(c.urlSlug, displayName);
          }
        }
        return Array.from(seen.entries()).map(([urlSlug, name]) => ({ urlSlug, name }));
      }),

    /** Get a single post by URL slug from DB cache */
    bySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) return null;
        const rows = await db
          .select()
          .from(blogPosts)
          .where(eq(blogPosts.urlSlug, input.slug))
          .limit(1);
        if (!rows.length) return null;
        const r = rows[0];
        return {
          ...r,
          categories: (() => { try { return JSON.parse(r.categories); } catch { return []; } })(),
        };
      }),
  }),
});

export type AppRouter = typeof appRouter;
