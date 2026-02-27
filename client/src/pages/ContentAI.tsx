import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  PenTool,
  Globe,
  Image,
  Mail,
  Share2,
  Mic2,
  CheckCircle2,
  ArrowRight,
  Zap,
  Target,
  TrendingUp,
  Layers,
  RefreshCw,
  BarChart3,
  MessageSquare,
} from "lucide-react";

const BOOKING_URL = "https://links.mybizsuite.com/widget/booking/ZAO9vhE9APGcpIUUDXYW";

// ─── Animation helpers ────────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const stats = [
  { value: "10x", label: "Faster Content Creation" },
  { value: "11", label: "Tone Styles Available" },
  { value: "6+", label: "Content Channels Covered" },
  { value: "∞", label: "Brand-Consistent Output" },
];

const benefits = [
  {
    icon: <PenTool size={22} className="text-orange-500" />,
    title: "Your 24/7 Copywriting Team",
    description:
      "Content AI acts as a full-time digital marketing and copywriting team that never sleeps. From a quick SMS to a long-form SEO blog, every piece of content is engaging, on-brand, and ready in minutes — not days.",
  },
  {
    icon: <Target size={22} className="text-purple-600" />,
    title: "Brand Voice That's Actually Yours",
    description:
      "Train the AI on your business's core purpose, unique selling proposition, target audience, and customer pain points. When Brand Voice is enabled, every email, ad, and social post automatically speaks in your voice — not a generic AI voice.",
  },
  {
    icon: <Globe size={22} className="text-green-500" />,
    title: "Rank Higher With Content Genius",
    description:
      "Content Genius analyzes top search results to build complete content roadmaps. It clusters keywords by search intent, maps pillar pages and supporting articles, and scores your content in real time as you write — so you always know you're building topical authority.",
  },
  {
    icon: <Image size={22} className="text-blue-500" />,
    title: "AI Images Without the Extra Subscription",
    description:
      "Generate stunning, high-fidelity images directly inside your social planner, email builder, or webpage editor. Photorealistic, 3D, watercolor, digital art — no Midjourney, no stock photo sites, no extra cost.",
  },
  {
    icon: <Share2 size={22} className="text-pink-500" />,
    title: "Social Posts That Actually Convert",
    description:
      "The Social Media Planner uses Guided Content Questions that adapt to each platform and content type. Whether you're writing a Facebook post or an Instagram Reel, the AI ensures your goal and CTA are baked in from the start.",
  },
  {
    icon: <Mail size={22} className="text-yellow-500" />,
    title: "Email AI That Writes Itself",
    description:
      "Point the AI at a URL or image of an email you love and it recreates a fully editable, brand-aligned version in your builder. Inside automations, Email Action AI drafts context-aware follow-ups on the fly — no manual copywriting required.",
  },
];

const inlineFeatures = [
  { icon: <Sparkles size={18} />, text: "Generate new content from a prompt" },
  { icon: <RefreshCw size={18} />, text: "Improve, simplify, or expand any text" },
  { icon: <CheckCircle2 size={18} />, text: "Fix spelling and grammar instantly" },
  { icon: <Mic2 size={18} />, text: "Adjust tone: professional, witty, bold, casual, and more" },
  { icon: <Layers size={18} />, text: "Make it longer or shorter with one click" },
  { icon: <MessageSquare size={18} />, text: "Chat with the editor to iterate in real time" },
];

const seoFeatures = [
  { icon: <BarChart3 size={20} className="text-orange-500" />, title: "Topical Maps", desc: "Visualize your entire content strategy — pillar pages, supporting articles, and keyword clusters — before you write a single word." },
  { icon: <TrendingUp size={20} className="text-purple-600" />, title: "Real-Time SEO Scoring", desc: "As you write, a live optimization score tracks word count, keyword density, and gaps compared to top-ranking competitors." },
  { icon: <PenTool size={20} className="text-green-500" />, title: "AI Blog Writer", desc: "Generate full outlines, introductions, or specific sections in minutes. Edit conversationally — just tell it what to change." },
  { icon: <Globe size={20} className="text-blue-500" />, title: "Competitor Gap Analysis", desc: "The AI surfaces missing terms and topics your competitors rank for, so you can close the gap and outrank them over time." },
];

const channels = [
  { icon: <Share2 size={24} />, label: "Social Media", desc: "Facebook, Instagram, LinkedIn posts and Reels with platform-specific guidance" },
  { icon: <Mail size={24} />, label: "Email Campaigns", desc: "Full email layouts, subject lines, and automated follow-up sequences" },
  { icon: <Globe size={24} />, label: "Websites & Funnels", desc: "Sales copy, headlines, CTAs, and page sections — all inline" },
  { icon: <PenTool size={24} />, label: "Blog & SEO", desc: "Long-form articles, outlines, and real-time SEO scoring" },
  { icon: <MessageSquare size={24} />, label: "SMS & Chat", desc: "Short, punchy messages that get responses and drive action" },
  { icon: <Image size={24} />, label: "AI Imagery", desc: "Custom visuals generated on demand — no stock photos needed" },
];

const included = [
  "Inline AI editor available across every content surface",
  "Brand Voice profile with USP, audience, and pain point training",
  "11+ tone styles (professional, witty, bold, casual, persuasive, and more)",
  "Content Genius SEO suite with topical maps and real-time scoring",
  "AI Blog Writer for outlines, introductions, and full sections",
  "Social Media Planner with Guided Content Questions per platform",
  "Email AI 2.0 — recreate any email from a URL or image",
  "Email Action AI for automated, context-aware follow-ups",
  "Built-in AI image generation (photorealistic, 3D, watercolor, digital art)",
  "Image variation generation for A/B testing",
  "Conversational editing — chat to iterate, translate, or restructure",
  "All content tools connected to your CRM, automations, and scheduler",
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function ContentAI() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative bg-gradient-to-br from-[#1a0533] via-[#2d0a5e] to-[#1a0533] pt-28 pb-20 overflow-hidden">
        {/* Background orbs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimatedSection className="text-center">
            <motion.div>
              <span className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-300 text-sm font-700 px-4 py-1.5 rounded-full mb-6 uppercase tracking-wide border border-orange-500/30">
                <Sparkles size={14} />
                Content AI
              </span>
            </motion.div>
            <motion.h1 className="text-4xl sm:text-5xl lg:text-6xl font-900 text-white mb-6 leading-tight">
              Your 24/7 AI{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-500">
                Marketing Team
              </span>
            </motion.h1>
            <motion.p className="text-lg sm:text-xl text-purple-200 max-w-3xl mx-auto mb-8 leading-relaxed">
              Stop staring at a blank page. Content AI is a built-in generative AI assistant that writes emails, social posts, blog articles, SMS messages, and ad copy — all in your brand's voice, across every channel, in minutes.
            </motion.p>
            <motion.div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-700 px-8 py-4 rounded-full text-base shadow-lg shadow-orange-500/30">
                  Learn More <ArrowRight size={18} className="ml-2" />
                </Button>
              </a>
            </motion.div>
          </AnimatedSection>

          {/* Stats bar */}
          <AnimatedSection className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <motion.div key={s.label} className="text-center bg-white/5 border border-white/10 rounded-2xl p-5">
                <div className="text-3xl font-900 text-orange-400 mb-1">{s.value}</div>
                <div className="text-sm text-purple-200">{s.label}</div>
              </motion.div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* ── Video Embed ── */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <motion.div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-900 text-gray-900 mb-3">See Content AI in Action</h2>
              <p className="text-gray-600">Watch how small business owners create a month of content in a single afternoon.</p>
            </motion.div>
            <motion.div>
              {/*
                VIDEO EMBED PLACEHOLDER
                ─────────────────────────────────────────────────────────────────
                Replace the <div> below with your <iframe> embed tag.

                YouTube example:
                  <iframe
                    src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
                    title="Content AI Demo"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />

                Vimeo example:
                  <iframe
                    src="https://player.vimeo.com/video/YOUR_VIDEO_ID"
                    title="Content AI Demo"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                ─────────────────────────────────────────────────────────────────
              */}
              <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-purple-900 to-orange-900" style={{ paddingBottom: "56.25%" }}>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white gap-3">
                  <div className="w-16 h-16 rounded-full bg-orange-500/30 border-2 border-orange-400 flex items-center justify-center">
                    <div className="w-0 h-0 border-t-[10px] border-b-[10px] border-l-[18px] border-t-transparent border-b-transparent border-l-orange-400 ml-1" />
                  </div>
                  <p className="text-sm text-orange-200 font-600">Video embed placeholder — replace with your iframe</p>
                </div>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── 6 Benefit Cards ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <motion.div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-900 text-gray-900 mb-4">
                Everything a Marketing Team Does —{" "}
                <span className="text-orange-500">Built Right In</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                Content AI isn't a separate tool you log into. It lives inside the same platform you use to manage leads, send emails, and book appointments.
              </p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((b) => (
                <motion.div key={b.title} className="bg-gray-50 border border-gray-100 rounded-2xl p-7 hover:shadow-lg hover:border-orange-200 transition-all duration-300 group">
                  <div className="w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    {b.icon}
                  </div>
                  <h3 className="text-lg font-800 text-gray-900 mb-2">{b.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{b.description}</p>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Inline Editing ── */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-orange-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div>
                <span className="inline-block bg-purple-100 text-purple-700 text-xs font-700 px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
                  Inline AI Editing
                </span>
                <h2 className="text-3xl sm:text-4xl font-900 text-gray-900 mb-5">
                  AI Assistance Wherever You're Working
                </h2>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Highlight any text — inside a blog post, email template, funnel page, or social post — and the AI sidebar appears instantly. No switching tabs, no copy-pasting, no workflow interruptions.
                </p>
                <ul className="space-y-3">
                  {inlineFeatures.map((f) => (
                    <li key={f.text} className="flex items-center gap-3 text-gray-700">
                      <span className="w-8 h-8 rounded-lg bg-orange-100 text-orange-500 flex items-center justify-center flex-shrink-0">
                        {f.icon}
                      </span>
                      <span className="text-sm font-600">{f.text}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Mockup: AI sidebar */}
              <motion.div className="relative">
                <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
                  {/* Editor area */}
                  <div className="bg-gray-50 px-5 py-4 border-b border-gray-100">
                    <div className="flex gap-1.5 mb-3">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-yellow-400" />
                      <div className="w-3 h-3 rounded-full bg-green-400" />
                    </div>
                    <p className="text-xs text-gray-400 font-600 uppercase tracking-wide">Blog Editor</p>
                  </div>
                  <div className="p-5 flex gap-4">
                    {/* Text area */}
                    <div className="flex-1">
                      <p className="text-sm text-gray-700 leading-relaxed mb-3">
                        Our med spa offers a full range of aesthetic treatments designed to help you look and feel your best...
                      </p>
                      <div className="bg-orange-100 border border-orange-300 rounded px-2 py-0.5 inline-block text-xs text-orange-700 font-600 mb-3">
                        ✦ Selected text
                      </div>
                    </div>
                    {/* AI Sidebar */}
                    <div className="w-44 bg-gradient-to-b from-purple-900 to-purple-800 rounded-xl p-3 text-white flex-shrink-0">
                      <p className="text-xs font-700 mb-3 text-orange-300">✦ Content AI</p>
                      {["Improve Writing", "Make it Persuasive", "Make it Shorter", "Fix Grammar", "Change Tone"].map((opt) => (
                        <div key={opt} className={`text-xs py-1.5 px-2 rounded-lg mb-1 cursor-pointer transition-colors ${opt === "Make it Persuasive" ? "bg-orange-500 text-white font-700" : "text-purple-200 hover:bg-white/10"}`}>
                          {opt}
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Result */}
                  <div className="px-5 pb-5">
                    <div className="bg-green-50 border border-green-200 rounded-xl p-3">
                      <p className="text-xs font-700 text-green-700 mb-1">✓ AI Suggestion</p>
                      <p className="text-xs text-gray-700 leading-relaxed">
                        Transform how you feel about yourself. Our med spa's expert team delivers personalized aesthetic treatments that reveal your most confident, radiant self — because you deserve to look as amazing as you feel.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Content Genius / SEO ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <motion.div className="text-center mb-14">
              <span className="inline-block bg-green-100 text-green-700 text-xs font-700 px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
                Content Genius
              </span>
              <h2 className="text-3xl sm:text-4xl font-900 text-gray-900 mb-4">
                Rank Higher. Write Smarter.
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                Content Genius is your built-in SEO strategist. It analyzes what's already ranking, builds your content roadmap, and scores your writing in real time — so every article you publish is built to win.
              </p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {seoFeatures.map((f) => (
                <motion.div key={f.title} className="flex gap-5 p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-md transition-all">
                  <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                    {f.icon}
                  </div>
                  <div>
                    <h3 className="font-800 text-gray-900 mb-1">{f.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Multi-Channel ── */}
      <section className="py-20 bg-gradient-to-br from-[#1a0533] via-[#2d0a5e] to-[#1a0533]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <motion.div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-900 text-white mb-4">
                One AI. Every Channel.
              </h2>
              <p className="text-purple-200 max-w-2xl mx-auto text-lg">
                Content AI works across every surface of your marketing — so your message stays consistent whether you're posting on Instagram, sending a campaign, or publishing a blog.
              </p>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {channels.map((c) => (
                <motion.div key={c.label} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all">
                  <div className="w-11 h-11 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center mb-4">
                    {c.icon}
                  </div>
                  <h3 className="font-800 text-white mb-2">{c.label}</h3>
                  <p className="text-sm text-purple-200 leading-relaxed">{c.desc}</p>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── AI Image Generation ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Image mockup */}
              <motion.div className="order-2 lg:order-1">
                <div className="bg-gradient-to-br from-purple-900 to-orange-900 rounded-2xl p-6 shadow-2xl">
                  <p className="text-xs font-700 text-orange-300 mb-4 uppercase tracking-wide">✦ AI Image Generator</p>
                  <div className="bg-white/10 rounded-xl p-3 mb-4">
                    <p className="text-xs text-purple-200 mb-2">Prompt:</p>
                    <p className="text-sm text-white font-600">"A warm, welcoming med spa reception area with soft lighting, modern décor, and a friendly atmosphere — photorealistic"</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {["Photorealistic", "3D Render", "Watercolor", "Digital Art"].map((style, i) => (
                      <div key={style} className={`rounded-xl aspect-square flex items-center justify-center text-xs font-700 ${i === 0 ? "bg-orange-500/40 border-2 border-orange-400 text-orange-200" : "bg-white/10 text-purple-300"}`}>
                        {i === 0 && <CheckCircle2 size={14} className="mr-1 text-orange-400" />}
                        {style}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex gap-2">
                    <div className="flex-1 bg-orange-500 rounded-lg py-2 text-center text-xs font-700 text-white">Generate 4 Variations</div>
                  </div>
                </div>
              </motion.div>

              <motion.div className="order-1 lg:order-2">
                <span className="inline-block bg-blue-100 text-blue-700 text-xs font-700 px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
                  AI Image Generation
                </span>
                <h2 className="text-3xl sm:text-4xl font-900 text-gray-900 mb-5">
                  Stunning Visuals — No Designer Required
                </h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Visual content drives engagement, but stock photos look generic and designers are expensive. Content AI generates custom, high-fidelity images directly inside your social planner, email builder, and webpage editor — in any style you can describe.
                </p>
                <ul className="space-y-3">
                  {[
                    "Photorealistic, 3D, watercolor, sketch, digital art, and film styles",
                    "Generate multiple variations at once for A/B testing",
                    "Images created inside the platform — no downloading, uploading, or switching apps",
                    "Eliminate stock photo subscriptions and freelance design costs",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-gray-700 text-sm">
                      <CheckCircle2 size={18} className="text-orange-500 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── What's Included ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <motion.div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-900 text-gray-900 mb-4">What's Included With Content AI</h2>
              <p className="text-gray-600 max-w-xl mx-auto">Every feature below is built into your My Biz Suite platform — no additional subscriptions, no integrations, no copy-pasting between tools.</p>
            </motion.div>
            <motion.div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {included.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-orange-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-sm leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── ROI / Tool Consolidation ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <motion.div className="text-center mb-12">
              <span className="inline-block bg-orange-100 text-orange-700 text-xs font-700 px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
                The Business Case
              </span>
              <h2 className="text-3xl sm:text-4xl font-900 text-gray-900 mb-4">
                Replace the Stack. Keep the Results.
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                Content AI eliminates the need for multiple standalone subscriptions — and because everything lives in one platform, your content, CRM, automations, and scheduling all work together seamlessly.
              </p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: <Zap size={28} className="text-orange-500" />, title: "Speed to Market", desc: "Generate an entire sales funnel — copy, emails, and imagery — in a single session. Launch campaigns in hours, not weeks." },
                { icon: <Layers size={28} className="text-purple-600" />, title: "Tool Consolidation", desc: "Replace standalone AI writers, SEO tools, and image generators. Everything you need is already inside your platform." },
                { icon: <Target size={28} className="text-green-500" />, title: "Always On-Brand", desc: "Brand Voice Integration ensures every piece of content — regardless of who writes it or when — sounds exactly like your business." },
              ].map((c) => (
                <motion.div key={c.title} className="text-center p-8 bg-gradient-to-b from-gray-50 to-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all">
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center mx-auto mb-5">
                    {c.icon}
                  </div>
                  <h3 className="text-xl font-800 text-gray-900 mb-3">{c.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{c.desc}</p>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-20 bg-gradient-to-br from-orange-500 to-orange-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <motion.div>
              <h2 className="text-3xl sm:text-4xl font-900 text-white mb-4">
                Stop Writing. Start Growing.
              </h2>
              <p className="text-orange-100 text-lg mb-8 max-w-2xl mx-auto">
                Content AI is waiting inside your My Biz Suite platform. Let it handle the writing while you focus on running your business.
              </p>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-white text-orange-600 hover:bg-orange-50 font-700 px-10 py-4 rounded-full text-base shadow-xl">
                  Learn More <ArrowRight size={18} className="ml-2" />
                </Button>
              </a>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
}
