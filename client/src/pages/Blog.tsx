import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import {
  BookOpen, Lightbulb, TrendingUp, Users, ArrowRight, Rss,
  Calendar, Tag, ExternalLink, Search, Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc";

const BOOKING_URL = "https://links.mybizsuite.com/widget/booking/ZAO9vhE9APGcpIUUDXYW";
const SITE_URL = "https://mybizsuite.com";
const BLOG_BASE_URL = "https://blog.mybizsuite.com/post";

function AnimatedSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SEOMeta({ posts }: { posts: Array<{ title: string; urlSlug: string; description: string; publishedAt: Date | string; imageUrl: string | null }> }) {
  useEffect(() => {
    // Page title & meta description
    document.title = "Blog | My Biz Suite — AI & Automation Insights for Small Business";
    let desc = document.querySelector('meta[name="description"]');
    if (!desc) { desc = document.createElement("meta"); desc.setAttribute("name", "description"); document.head.appendChild(desc); }
    desc.setAttribute("content", "Practical AI, automation, and growth strategies for small business owners. Insights from the My Biz Suite team.");

    // Open Graph
    const og: Record<string, string> = {
      "og:title": "Blog | My Biz Suite",
      "og:description": "Practical AI, automation, and growth strategies for small business owners.",
      "og:url": `${SITE_URL}/blog`,
      "og:type": "website",
    };
    for (const [prop, content] of Object.entries(og)) {
      let el = document.querySelector(`meta[property="${prop}"]`);
      if (!el) { el = document.createElement("meta"); el.setAttribute("property", prop); document.head.appendChild(el); }
      el.setAttribute("content", content);
    }

    // JSON-LD ItemList schema for AEO
    const existing = document.getElementById("blog-jsonld");
    if (existing) existing.remove();
    const script = document.createElement("script");
    script.id = "blog-jsonld";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "My Biz Suite Blog",
      url: `${SITE_URL}/blog`,
      itemListElement: posts.slice(0, 10).map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${BLOG_BASE_URL}/${p.urlSlug}`,
        name: p.title,
      })),
    });
    document.head.appendChild(script);

    return () => {
      document.getElementById("blog-jsonld")?.remove();
    };
  }, [posts]);
  return null;
}

type BlogPostItem = {
  id: string; title: string; description: string; urlSlug: string;
  imageUrl: string | null; imageAltText: string | null; publishedAt: Date | string;
  categories: Array<{ _id: string; label: string; urlSlug: string }>;
  blogName: string;
};

function PostCard({ post, index }: { post: BlogPostItem; index: number }) {
  const postUrl = `${BLOG_BASE_URL}/${post.urlSlug}`;
  const date = new Date(post.publishedAt).toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric",
  });

  return (
    <AnimatedSection delay={index * 0.05} className="group">
      <a
        href={postUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full rounded-2xl overflow-hidden border border-gray-100 bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
        aria-label={`Read: ${post.title}`}
      >
        {/* Cover image */}
        <div className="relative overflow-hidden aspect-[16/9] bg-gray-100">
          {post.imageUrl ? (
            <img
              src={post.imageUrl}
              alt={post.imageAltText || post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-100 to-orange-100">
              <BookOpen size={40} className="text-purple-300" />
            </div>
          )}
          {/* Category badge overlay */}
          {post.categories[0] && (
            <div className="absolute top-3 left-3">
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-white/90 text-purple-700 shadow-sm">
                {post.categories[0].label}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col gap-3">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Calendar size={12} />
            <time dateTime={new Date(post.publishedAt).toISOString()}>{date}</time>
          </div>

          <h2 className="text-base font-bold text-gray-900 leading-snug line-clamp-2 group-hover:text-purple-700 transition-colors">
            {post.title}
          </h2>

          <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">
            {post.description}
          </p>

          <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-50">
            <div className="flex flex-wrap gap-1">
              {post.categories.slice(0, 2).map((c) => (
                <Badge key={c._id} variant="secondary" className="text-xs px-2 py-0.5 bg-purple-50 text-purple-600 border-0">
                  {c.label}
                </Badge>
              ))}
            </div>
            <span className="flex items-center gap-1 text-xs font-semibold text-orange-500 group-hover:text-orange-600">
              Read <ExternalLink size={11} />
            </span>
          </div>
        </div>
      </a>
    </AnimatedSection>
  );
}

// Category filters are built dynamically from DB — see trpc.blog.categories below

export default function Blog() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("");
  const [visibleCount, setVisibleCount] = useState(9);

  // Reset pagination when filters change
  useEffect(() => { setVisibleCount(9); }, [search, activeCategory]);

  const { data: posts = [], isLoading, error } = trpc.blog.list.useQuery(
    activeCategory ? { category: activeCategory } : undefined
  );

  // Dynamic category list built from actual published posts
  const { data: rawCategories = [] } = trpc.blog.categories.useQuery();
  const categoryFilters = [
    { label: "All", value: "" },
    ...rawCategories.map((c) => ({ label: c.name, value: c.urlSlug })),
  ];

  const filtered = posts.filter((p) =>
    search.trim() === "" ||
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.description.toLowerCase().includes(search.toLowerCase())
  );

  // Reset visible count when search or category changes
  const featured = filtered[0];
  const rest = filtered.slice(1);
  const visibleRest = rest.slice(0, visibleCount);
  const hasMore = visibleCount < rest.length;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      {posts.length > 0 && <SEOMeta posts={posts} />}

      {/* ── Hero ── */}
      <section
        className="relative pt-32 pb-24 px-4 overflow-hidden"
        style={{
          background:
            "linear-gradient(160deg, oklch(0.18 0.08 300) 0%, oklch(0.12 0.06 280) 50%, oklch(0.22 0.10 25) 100%)",
        }}
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
            style={{ background: "radial-gradient(circle, oklch(0.65 0.22 42) 0%, transparent 70%)" }} />
          <div className="absolute bottom-1/4 left-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl"
            style={{ background: "radial-gradient(circle, oklch(0.50 0.22 300) 0%, transparent 70%)" }} />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-400/40 bg-orange-500/10 text-orange-300 text-sm font-semibold mb-6">
              <Rss size={14} />
              The My Biz Suite Blog
            </div>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-5 leading-tight">
            Grow Smarter.{" "}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #F97316, #FB923C)" }}>
              Scale Faster.
            </span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-white/70 mb-8 leading-relaxed max-w-2xl mx-auto">
            Practical AI, automation, and growth strategies for small business owners — straight from the My Biz Suite team.
          </motion.p>

          {/* Search */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
            className="relative max-w-md mx-auto mb-8">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles…"
              className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:bg-white/15 focus:border-orange-400/60"
            />
          </motion.div>

          {/* Category filter: All button + dropdown */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.38 }}
            className="flex items-center justify-center gap-3">
            {/* All button */}
            <button
              onClick={() => setActiveCategory("")}
              className={`px-5 py-2 rounded-full text-sm font-700 transition-all duration-200 ${
                activeCategory === ""
                  ? "bg-orange-500 text-white shadow-md"
                  : "bg-white/10 text-white/70 border border-white/20 hover:bg-white/20"
              }`}
            >
              All
            </button>
            {/* Category dropdown */}
            <div className="relative">
              <select
                value={activeCategory}
                onChange={(e) => setActiveCategory(e.target.value)}
                className="appearance-none bg-white/10 border border-white/20 text-white text-sm font-600 rounded-full px-5 py-2 pr-9 cursor-pointer hover:bg-white/20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-400/60"
                style={{ colorScheme: "dark" }}
              >
                <option value="" className="bg-gray-900 text-white">Filter by Category</option>
                {rawCategories.map((c) => (
                  <option key={c.urlSlug} value={c.urlSlug} className="bg-gray-900 text-white">
                    {c.name}
                  </option>
                ))}
              </select>
              <svg className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
          <svg viewBox="0 0 1440 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 56L1440 56L1440 28C1200 56 960 0 720 14C480 28 240 56 0 28L0 56Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ── Posts ── */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">

          {isLoading && (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <Loader2 size={36} className="animate-spin text-purple-500" />
              <p className="text-gray-400 text-sm">Loading articles…</p>
            </div>
          )}

          {error && (
            <div className="text-center py-20">
              <p className="text-red-400 font-semibold">Could not load articles. Please try again shortly.</p>
            </div>
          )}

          {!isLoading && !error && filtered.length === 0 && (
            <div className="text-center py-20">
              <BookOpen size={40} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-400 text-lg font-semibold">No articles found</p>
              <p className="text-gray-400 text-sm mt-1">Try a different search term or category.</p>
            </div>
          )}

          {!isLoading && featured && (
            <>
              {/* Featured post — large card */}
              <AnimatedSection className="mb-10">
                <a
                  href={`${BLOG_BASE_URL}/${featured.urlSlug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-3xl overflow-hidden border border-gray-100 bg-white shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="relative overflow-hidden aspect-[4/3] md:aspect-auto bg-gray-100">
                      {featured.imageUrl ? (
                        <img
                          src={featured.imageUrl}
                          alt={featured.imageAltText || featured.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-100 to-orange-100 min-h-[280px]">
                          <BookOpen size={56} className="text-purple-300" />
                        </div>
                      )}
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-orange-500 text-white shadow">
                          Latest Post
                        </span>
                      </div>
                    </div>
                    <div className="p-8 md:p-10 flex flex-col justify-center">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {featured.categories.map((c: { _id: string; label: string; urlSlug: string }) => (
                          <Badge key={c._id} className="bg-purple-100 text-purple-700 border-0 text-xs">
                            <Tag size={10} className="mr-1" />{c.label}
                          </Badge>
                        ))}
                      </div>
                      <h2 className="text-2xl md:text-3xl font-black text-gray-900 leading-tight mb-4 group-hover:text-purple-700 transition-colors">
                        {featured.title}
                      </h2>
                      <p className="text-gray-500 leading-relaxed mb-6 line-clamp-4">
                        {featured.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <time className="text-xs text-gray-400 flex items-center gap-1.5">
                          <Calendar size={12} />
                          {new Date(featured.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                        </time>
                        <span className="flex items-center gap-1.5 text-sm font-bold text-orange-500 group-hover:text-orange-600">
                          Read Article <ExternalLink size={14} />
                        </span>
                      </div>
                    </div>
                  </div>
                </a>
              </AnimatedSection>

              {/* Rest of posts grid */}
              {visibleRest.length > 0 && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {visibleRest.map((post, i) => (
                    <PostCard key={post.id} post={post} index={i} />
                  ))}
                </div>
              )}

              {/* Load More */}
              {hasMore && (
                <div className="flex flex-col items-center gap-2 mt-10">
                  <Button
                    onClick={() => setVisibleCount((c) => c + 9)}
                    variant="outline"
                    size="lg"
                    className="px-10 py-3 rounded-xl font-bold border-2 border-purple-200 text-purple-700 hover:bg-purple-50 hover:border-purple-400 transition-all duration-200"
                  >
                    Load More Articles
                  </Button>
                  <p className="text-xs text-gray-400">
                    Showing {visibleRest.length + 1} of {filtered.length} articles
                  </p>
                </div>
              )}
            </>
          )}

          {/* All loaded indicator */}
          {!isLoading && !hasMore && filtered.length > 0 && (
            <p className="text-center text-xs text-gray-400 mt-10">
              All {filtered.length} article{filtered.length !== 1 ? "s" : ""} shown
            </p>
          )}
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section
        className="py-16 px-4"
        style={{ background: "linear-gradient(135deg, oklch(0.18 0.08 300) 0%, oklch(0.22 0.10 25) 100%)" }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Ready to Put These Strategies to Work?
            </h2>
            <p className="text-white/60 mb-8 text-lg leading-relaxed max-w-xl mx-auto">
              Reading is just the first step. Let's build a custom growth plan for your business — book a free strategy call today.
            </p>
            <Button
              size="lg"
              className="text-white font-bold px-10 py-4 rounded-xl text-base shadow-xl hover:shadow-2xl transition-all duration-200 hover:-translate-y-1"
              style={{ background: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)" }}
              asChild
            >
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Book a Strategy Call <ArrowRight size={18} className="ml-2" />
              </a>
            </Button>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
}
