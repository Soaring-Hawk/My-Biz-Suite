import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BookOpen, Lightbulb, TrendingUp, Users, ArrowRight, Rss } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const BOOKING_URL = "https://links.mybizsuite.com/widget/booking/ZAO9vhE9APGcpIUUDXYW";

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const topics = [
  { icon: TrendingUp, label: "Growth Strategy", color: "from-orange-500 to-orange-600" },
  { icon: Lightbulb, label: "AI & Automation", color: "from-purple-600 to-purple-700" },
  { icon: Users, label: "Lead Generation", color: "from-orange-500 to-purple-600" },
  { icon: BookOpen, label: "Business Tips", color: "from-purple-600 to-orange-500" },
];

export default function Blog() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ── Hero ── */}
      <section
        className="relative pt-32 pb-20 px-4 overflow-hidden"
        style={{
          background:
            "linear-gradient(160deg, oklch(0.18 0.08 300) 0%, oklch(0.12 0.06 280) 50%, oklch(0.22 0.10 25) 100%)",
        }}
      >
        {/* Background glows */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
            style={{ background: "radial-gradient(circle, oklch(0.65 0.22 42) 0%, transparent 70%)" }}
          />
          <div
            className="absolute bottom-1/4 left-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl"
            style={{ background: "radial-gradient(circle, oklch(0.50 0.22 300) 0%, transparent 70%)" }}
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-400/40 bg-orange-500/10 text-orange-300 text-sm font-semibold mb-6">
              <Rss size={14} />
              The My Biz Suite Blog
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-5 leading-tight"
          >
            Grow Smarter.{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(90deg, #F97316, #FB923C)" }}
            >
              Scale Faster.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-white/70 mb-6 leading-relaxed max-w-2xl mx-auto"
          >
            Practical strategies, AI insights, and actionable advice to help business owners like you capture more leads, automate your operations, and build a business that runs — even when you're not there.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="text-white/50 mb-10 max-w-xl mx-auto"
          >
            No fluff. No jargon. Just real-world knowledge from the team behind My Biz Suite — built to help local businesses grow with the power of automation and AI.
          </motion.p>

          {/* Topic pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-wrap justify-center gap-3 mb-10"
          >
            {topics.map((t) => (
              <div
                key={t.label}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/80 text-sm font-semibold"
              >
                <div
                  className={`w-5 h-5 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center`}
                >
                  <t.icon size={11} className="text-white" />
                </div>
                {t.label}
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42 }}
          >
            <Button
              size="lg"
              className="text-white font-bold px-8 py-4 rounded-xl text-base shadow-xl hover:shadow-2xl transition-all duration-200 hover:-translate-y-1"
              style={{ background: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)" }}
              asChild
            >
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Book a Free Strategy Call <ArrowRight size={18} className="ml-2" />
              </a>
            </Button>
          </motion.div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
          <svg viewBox="0 0 1440 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 56L1440 56L1440 28C1200 56 960 0 720 14C480 28 240 56 0 28L0 56Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ── GHL Blog Embed Section ── */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">

          {/*
            ════════════════════════════════════════════════════════════
            GHL BLOG EMBED ZONE
            ════════════════════════════════════════════════════════════

            HOW TO EMBED YOUR GHL BLOG BLOCK:

            Option A — GHL Embed Code (iframe):
              Replace the placeholder div below with the iframe or
              script tag provided by GoHighLevel for your blog widget.

              Example:
              <iframe
                src="https://YOUR-GHL-SUBDOMAIN.com/blog-embed"
                width="100%"
                height="1200"
                frameBorder="0"
                scrolling="auto"
                title="My Biz Suite Blog"
              />

            Option B — GHL Script Embed:
              If GHL gives you a <script> tag, add it to the
              client/index.html <head> section, then place a
              <div id="ghl-blog-widget"></div> here instead.

            Option C — GHL Funnel Page Redirect:
              If you prefer to redirect visitors to your GHL blog
              page, replace this section with a redirect button or
              update the navbar Blog link to point to your GHL URL.

            ════════════════════════════════════════════════════════════
          */}

          <AnimatedSection>
            {/* ↓↓↓ REPLACE THIS ENTIRE DIV WITH YOUR GHL EMBED CODE ↓↓↓ */}
            <div
              className="w-full rounded-2xl border-2 border-dashed border-orange-300 bg-orange-50 flex flex-col items-center justify-center text-center p-16 min-h-[480px]"
              style={{ minHeight: "480px" }}
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg mb-5">
                <BookOpen size={28} className="text-white" />
              </div>
              <h3 className="text-2xl font-extrabold text-gray-900 mb-3">
                GHL Blog Embed Goes Here
              </h3>
              <p className="text-gray-500 max-w-md mb-2 leading-relaxed">
                Replace this placeholder with your GoHighLevel blog embed code (iframe, script tag, or widget snippet).
              </p>
              <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
                Open <code className="bg-gray-200 px-1.5 py-0.5 rounded text-xs font-mono text-gray-700">client/src/pages/Blog.tsx</code> and find the <strong>GHL BLOG EMBED ZONE</strong> comment block to add your embed.
              </p>
            </div>
            {/* ↑↑↑ END OF GHL EMBED PLACEHOLDER ↑↑↑ */}
          </AnimatedSection>
        </div>
      </section>

      {/* ── Bottom CTA strip ── */}
      <section
        className="py-16 px-4"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.18 0.08 300) 0%, oklch(0.22 0.10 25) 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Ready to Put These Strategies to Work?
            </h2>
            <p className="text-white/60 mb-8 text-lg leading-relaxed max-w-xl mx-auto">
              Reading is just the first step. Let's build a custom growth plan for your business — book a free strategy call with our team today.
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
