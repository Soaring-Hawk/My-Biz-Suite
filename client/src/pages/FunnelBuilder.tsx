import { motion } from "framer-motion";
import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Zap,
  Globe,
  MessageSquare,
  Search,
  Layers,
  Link2,
  MousePointer,
  Sparkles,
  CheckCircle2,
  Monitor,
  PenTool,
  Image,
  LayoutTemplate,
  RefreshCw,
  Target,
} from "lucide-react";

const BOOKING_URL = "https://links.mybizsuite.com/widget/booking/ZAO9vhE9APGcpIUUDXYW";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

// ─── Creation Modes ──────────────────────────────────────────────────────────
const creationModes = [
  {
    icon: <MousePointer size={28} className="text-orange-500" />,
    title: "Guided Setup Mode",
    subtitle: "Perfect for Getting Started Fast",
    description:
      "Answer a few simple questions — your industry, your goal (lead capture, appointment booking, product sale), your audience, and the tone you want — and the AI produces a complete, professionally written, image-rich funnel draft in seconds. No blank canvas, no guesswork.",
    bullets: [
      "Select your niche and the AI fills in industry-relevant copy",
      "Choose your funnel goal and get a matching page structure",
      "Pick your brand tone — professional, friendly, authoritative, or bold",
      "Receive a fully editable draft with images and headlines ready to go",
    ],
    color: "from-orange-500/10 to-orange-500/5",
    border: "border-orange-500/20",
  },
  {
    icon: <PenTool size={28} className="text-purple-500" />,
    title: "Prompt-Driven Build Mode",
    subtitle: "Total Creative Freedom",
    description:
      "Describe exactly what you want in plain English and the AI builds it. Type something like \"build a 3-page funnel for a med spa with a before-and-after gallery and a consultation booking form\" and watch a complete, structured funnel appear — layout, copy, and all.",
    bullets: [
      "Describe your vision in plain language — no technical jargon needed",
      "Specify page count, sections, and content types in one prompt",
      "AI generates layout, copy, and placeholder images simultaneously",
      "Ideal for business owners who know exactly what they want",
    ],
    color: "from-purple-500/10 to-purple-500/5",
    border: "border-purple-500/20",
  },
  {
    icon: <Image size={28} className="text-blue-500" />,
    title: "Import & Clone Mode",
    subtitle: "Start From What Already Works",
    description:
      "Paste a public URL or upload a screenshot of a page you admire. The AI extracts the visual theme, layout structure, and design language to create a fully editable version hosted inside your platform — ready for your own content and branding.",
    bullets: [
      "Paste any public URL and the AI reverse-engineers the layout",
      "Upload a design screenshot to clone the visual style",
      "All generated pages are fully editable and hosted on your platform",
      "Great for matching competitor styles or replicating proven designs",
    ],
    color: "from-blue-500/10 to-blue-500/5",
    border: "border-blue-500/20",
  },
];

// ─── Editing Features ─────────────────────────────────────────────────────────
const editingFeatures = [
  {
    icon: <MessageSquare size={22} className="text-orange-500" />,
    title: "Chat to Edit — No Menu Hunting",
    description:
      "Instead of clicking through nested menus and settings panels, simply tell the AI what you want: \"rewrite this headline to be more urgent,\" \"change the button color to match my brand,\" or \"add a testimonial section below the pricing table.\" Changes happen instantly.",
  },
  {
    icon: <Monitor size={22} className="text-purple-500" />,
    title: "Side-by-Side Builder",
    description:
      "The AI chat panel stays open on the left while traditional design controls — spacing, fonts, colors, padding — remain on the right. Use both simultaneously: let the AI handle heavy content rewrites while you fine-tune visual details manually.",
  },
  {
    icon: <RefreshCw size={22} className="text-blue-500" />,
    title: "Smart Scope Awareness",
    description:
      "The AI knows whether to apply a change to a single section or globally across the entire page. Update one headline or refresh your entire typography and color scheme in one instruction — the AI applies changes at exactly the right scope.",
  },
];

// ─── Technical Advantages ────────────────────────────────────────────────────
const techAdvantages = [
  {
    icon: <Zap size={22} className="text-orange-500" />,
    title: "Parallel Generation Engine",
    description:
      "Layout, copy, SEO, and image placement are all generated simultaneously — not one after the other. This cuts build time by up to 80% compared to traditional page builders that load elements sequentially.",
  },
  {
    icon: <LayoutTemplate size={22} className="text-purple-500" />,
    title: "Automatic Design Consistency",
    description:
      "The AI enforces strict layout rules: consistent card margins, brand colors applied uniformly across all buttons, and proper section types (footers use text links for accessibility, not buttons). Your pages look professionally designed every time.",
  },
  {
    icon: <Search size={22} className="text-blue-500" />,
    title: "Built-In SEO Foundation",
    description:
      "Before you even hit publish, the AI auto-fills meta titles, descriptions, image alt text, and schema markup with keyword-rich suggestions tailored to your niche. Your pages are search-engine ready from day one.",
  },
  {
    icon: <Globe size={22} className="text-green-500" />,
    title: "Mobile-Responsive by Default",
    description:
      "Every funnel and website page generated by the AI is fully mobile-responsive out of the box. No separate mobile design pass required — your pages look and convert great on every device.",
  },
];

// ─── Connected Ecosystem ─────────────────────────────────────────────────────
const ecosystemPoints = [
  {
    icon: <Link2 size={22} className="text-orange-500" />,
    title: "Zero Lead Leaks",
    description:
      "Traditional static funnels fail because they operate in silos — a lead fills out a form and then waits. Every funnel built here is natively connected to a unified CRM, so every lead is captured, tagged, and tracked automatically.",
  },
  {
    icon: <Sparkles size={22} className="text-purple-500" />,
    title: "Instant AI Follow-Up",
    description:
      "The moment a lead opts into your funnel, automated workflows can trigger immediately. An AI voice agent can call the lead within seconds of form submission to qualify them and book an appointment directly onto your calendar — while they're still thinking about you.",
  },
  {
    icon: <Target size={22} className="text-blue-500" />,
    title: "Real-Time Pipeline Visibility",
    description:
      "Every conversion event, form fill, and page view is logged directly into the CRM contact record. You get a complete picture of your sales pipeline without needing third-party automation tools or manual data entry.",
  },
  {
    icon: <Layers size={22} className="text-green-500" />,
    title: "One Platform, No Duct Tape",
    description:
      "Stop paying for and managing separate tools for landing pages, email, CRM, booking, and follow-up. Your AI Funnel Builder is part of the same platform that handles everything else — so your entire sales process works together seamlessly.",
  },
];

// ─── What's Included ─────────────────────────────────────────────────────────
const included = [
  "Unlimited funnel and website page creation",
  "All three AI creation modes (Guided, Prompt, Import)",
  "Conversational chat editing interface",
  "Automatic mobile-responsive design",
  "Built-in SEO meta tags and schema markup",
  "AI-generated copy tailored to your niche and audience",
  "Industry-relevant image suggestions",
  "Native CRM integration — every lead captured automatically",
  "Instant workflow triggers on form submission",
  "Real-time conversion tracking and pipeline visibility",
  "Custom domain support",
  "A/B testing capability",
];

// ─── Use Cases ────────────────────────────────────────────────────────────────
const useCases = [
  { label: "Lead Generation Funnels", icon: "🎯" },
  { label: "Appointment Booking Pages", icon: "📅" },
  { label: "Product & Service Landing Pages", icon: "🛍️" },
  { label: "Event Registration Pages", icon: "🎟️" },
  { label: "Webinar Sign-Up Funnels", icon: "🎥" },
  { label: "Local Business Websites", icon: "🏢" },
  { label: "Professional Service Sites", icon: "⚖️" },
  { label: "E-Commerce Product Pages", icon: "🛒" },
];

export default function FunnelBuilder() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        className="relative pt-24 pb-0 overflow-hidden"
        style={{
          background: "linear-gradient(135deg, oklch(0.15 0.05 280) 0%, oklch(0.10 0.04 280) 50%, oklch(0.08 0.06 30) 100%)",
        }}
      >
        {/* Background glow orbs */}
        <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: "oklch(0.70 0.19 42)" }} />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl pointer-events-none"
          style={{ background: "oklch(0.45 0.22 300)" }} />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="text-center max-w-4xl mx-auto"
          >
            {/* Badge */}
            <motion.div variants={fadeUp} className="mb-6">
              <span
                className="inline-flex items-center gap-2 text-sm font-700 px-5 py-2 rounded-full border"
                style={{
                  background: "oklch(0.70 0.19 42 / 0.15)",
                  borderColor: "oklch(0.70 0.19 42 / 0.4)",
                  color: "oklch(0.85 0.15 42)",
                }}
              >
                <Sparkles size={14} />
                AI Tools — Funnel &amp; Website Builder
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-900 text-white leading-tight mb-6"
            >
              Build High-Converting Funnels{" "}
              <span style={{ color: "oklch(0.70 0.19 42)" }}>
                in Seconds
              </span>
              <br />
              <span className="text-white/80">Not Days</span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              variants={fadeUp}
              className="text-lg sm:text-xl text-white/70 max-w-3xl mx-auto mb-8 leading-relaxed"
            >
              Stop staring at a blank canvas. Go from a simple text prompt to a live, professional sales funnel — complete with copy, images, and SEO — in under a minute. No coding, no design skills, no copywriter required.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                size="lg"
                className="text-white font-700 px-8 py-4 rounded-xl text-base shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-1"
                style={{ background: "linear-gradient(135deg, oklch(0.70 0.19 42) 0%, oklch(0.60 0.20 42) 100%)" }}
                asChild
              >
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                  See It in Action <ArrowRight size={18} className="ml-2" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 font-600 px-8 py-4 rounded-xl text-base"
                asChild
              >
                <Link href="/growth-stack">View the Full Platform</Link>
              </Button>
            </motion.div>

            {/* Key stats bar */}
            <motion.div
              variants={fadeUp}
              className="grid grid-cols-3 gap-4 max-w-2xl mx-auto pb-12"
            >
              {[
                { stat: "60 sec", label: "Average funnel build time" },
                { stat: "10x", label: "Faster than traditional builders" },
                { stat: "3 modes", label: "To match any workflow" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="text-center p-4 rounded-xl border border-white/10"
                  style={{ background: "oklch(1 0 0 / 0.05)" }}
                >
                  <div className="text-2xl font-900 mb-1" style={{ color: "oklch(0.70 0.19 42)" }}>
                    {item.stat}
                  </div>
                  <div className="text-xs text-white/60 leading-tight">{item.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Wave divider */}
        <div className="relative h-16 -mb-1">
          <svg viewBox="0 0 1440 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute bottom-0 w-full" preserveAspectRatio="none">
            <path d="M0 64L1440 64L1440 20C1200 60 960 0 720 20C480 40 240 0 0 20L0 64Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ── VIDEO EMBED ──────────────────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-10"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-block bg-orange-50 text-orange-700 text-sm font-700 px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
                See It in Action
              </span>
              <h2 className="text-3xl sm:text-4xl font-900 text-gray-900 mb-4">
                Watch the AI Build a Funnel Live
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                See exactly how fast and easy it is to go from a simple prompt to a fully designed, conversion-ready funnel page.
              </p>
            </motion.div>
          </motion.div>

          {/* ═══════════════════════════════════════════════════════════════
              VIDEO EMBED PLACEHOLDER
              Replace the div below with your <iframe> embed tag.
              Example (YouTube):
                <iframe
                  src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
                  title="AI Funnel Builder Demo"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              Example (Vimeo):
                <iframe
                  src="https://player.vimeo.com/video/YOUR_VIDEO_ID"
                  title="AI Funnel Builder Demo"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
          ══════════════════════════════════════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-orange-100"
            style={{ aspectRatio: "16/9" }}
          >
            <div
              className="w-full h-full flex flex-col items-center justify-center gap-4"
              style={{ background: "linear-gradient(135deg, oklch(0.97 0.01 280) 0%, oklch(0.95 0.02 42) 100%)" }}
            >
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center shadow-xl"
                style={{ background: "linear-gradient(135deg, oklch(0.70 0.19 42) 0%, oklch(0.60 0.20 42) 100%)" }}
              >
                <svg viewBox="0 0 24 24" fill="white" className="w-8 h-8 ml-1">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <p className="text-gray-500 font-600 text-sm">
                📹 Paste your video embed code here
              </p>
              <p className="text-gray-400 text-xs max-w-xs text-center">
                Open <code className="bg-gray-100 px-1 rounded">client/src/pages/FunnelBuilder.tsx</code> and replace this placeholder with your iframe
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── HOW IT WORKS — 3 CREATION MODES ─────────────────────────────── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-block bg-purple-50 text-purple-700 text-sm font-700 px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
                How It Works
              </span>
              <h2 className="text-3xl sm:text-4xl font-900 text-gray-900 mb-4">
                Three Ways to Build. One Powerful Result.
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                Whether you're a first-time funnel builder or a seasoned marketer, there's a creation mode that fits your workflow perfectly.
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {creationModes.map((mode, i) => (
              <motion.div
                key={mode.title}
                variants={fadeUp}
                className={`relative rounded-2xl border p-8 bg-gradient-to-br ${mode.color} ${mode.border}`}
              >
                <div className="absolute top-6 right-6 text-4xl font-900 text-gray-100 select-none">
                  0{i + 1}
                </div>
                <div className="mb-4">{mode.icon}</div>
                <h3 className="text-xl font-800 text-gray-900 mb-1">{mode.title}</h3>
                <p className="text-sm font-600 text-gray-500 mb-4">{mode.subtitle}</p>
                <p className="text-gray-700 text-sm leading-relaxed mb-5">{mode.description}</p>
                <ul className="space-y-2">
                  {mode.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle2 size={15} className="text-green-500 mt-0.5 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CONVERSATIONAL EDITING ───────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          >
            {/* Left: content */}
            <motion.div variants={fadeUp}>
              <span className="inline-block bg-orange-50 text-orange-700 text-sm font-700 px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
                Refine on the Fly
              </span>
              <h2 className="text-3xl sm:text-4xl font-900 text-gray-900 mb-6">
                Edit Your Funnel by{" "}
                <span style={{ color: "oklch(0.70 0.19 42)" }}>Just Talking to It</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Forget hunting through nested menus and settings panels. Once your funnel is generated, you refine it through a live chat interface — describe what you want changed and watch it happen in real time.
              </p>
              <div className="space-y-6">
                {editingFeatures.map((f) => (
                  <div key={f.title} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0">
                      {f.icon}
                    </div>
                    <div>
                      <h4 className="font-700 text-gray-900 mb-1">{f.title}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{f.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: chat mockup */}
            <motion.div variants={fadeUp}>
              <div className="rounded-2xl border border-gray-200 shadow-xl overflow-hidden bg-white">
                {/* Header */}
                <div className="px-5 py-3 border-b border-gray-100 flex items-center gap-3"
                  style={{ background: "linear-gradient(135deg, oklch(0.15 0.05 280) 0%, oklch(0.20 0.06 280) 100%)" }}>
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <span className="text-white/70 text-xs font-600">AI Funnel Editor</span>
                </div>
                {/* Chat messages */}
                <div className="p-5 space-y-4 bg-gray-50">
                  {[
                    { role: "user", text: "Rewrite the headline to be more urgent and benefit-focused" },
                    { role: "ai", text: "Done! I've updated the headline to: \"Stop Losing Leads — Get More Clients Starting Today.\" Want me to also update the sub-headline to match?" },
                    { role: "user", text: "Yes, and change all the buttons to orange to match my brand" },
                    { role: "ai", text: "Applied! All 4 buttons are now updated to your brand orange (#F97316). I've also updated the sub-headline. Your funnel is looking sharp — want me to optimize the SEO meta description next?" },
                  ].map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-xs px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                          msg.role === "user"
                            ? "text-white rounded-br-sm"
                            : "bg-white border border-gray-200 text-gray-700 rounded-bl-sm shadow-sm"
                        }`}
                        style={msg.role === "user" ? { background: "oklch(0.70 0.19 42)" } : {}}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {/* Typing indicator */}
                  <div className="flex justify-start">
                    <div className="bg-white border border-gray-200 px-4 py-3 rounded-2xl rounded-bl-sm shadow-sm flex gap-1 items-center">
                      <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── TECHNICAL ADVANTAGES ─────────────────────────────────────────── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-block bg-blue-50 text-blue-700 text-sm font-700 px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
                Built to Perform
              </span>
              <h2 className="text-3xl sm:text-4xl font-900 text-gray-900 mb-4">
                Professional Quality, Every Single Time
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                The AI doesn't just generate pages — it enforces design standards, builds in SEO from the start, and ensures your funnels look polished on every device.
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {techAdvantages.map((adv) => (
              <motion.div
                key={adv.title}
                variants={fadeUp}
                className="bg-white rounded-2xl border border-gray-100 p-7 shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <div className="w-11 h-11 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center mb-4">
                  {adv.icon}
                </div>
                <h3 className="text-lg font-800 text-gray-900 mb-2">{adv.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{adv.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CONNECTED ECOSYSTEM ──────────────────────────────────────────── */}
      <section className="py-20 text-white relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, oklch(0.18 0.06 280) 0%, oklch(0.12 0.05 280) 100%)" }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 right-10 w-80 h-80 rounded-full opacity-10 blur-3xl"
            style={{ background: "oklch(0.70 0.19 42)" }} />
          <div className="absolute bottom-10 left-10 w-64 h-64 rounded-full opacity-10 blur-3xl"
            style={{ background: "oklch(0.45 0.22 300)" }} />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.div variants={fadeUp}>
              <span
                className="inline-block text-sm font-700 px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide border"
                style={{
                  background: "oklch(0.70 0.19 42 / 0.15)",
                  borderColor: "oklch(0.70 0.19 42 / 0.4)",
                  color: "oklch(0.85 0.15 42)",
                }}
              >
                The Bigger Picture
              </span>
              <h2 className="text-3xl sm:text-4xl font-900 text-white mb-4">
                This Isn't Just a Page Builder.{" "}
                <span style={{ color: "oklch(0.70 0.19 42)" }}>It's a Sales Machine.</span>
              </h2>
              <p className="text-white/70 max-w-2xl mx-auto text-lg">
                Every funnel you build is natively connected to the rest of your platform — CRM, AI follow-up, booking, and tracking all work together automatically.
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {ecosystemPoints.map((pt) => (
              <motion.div
                key={pt.title}
                variants={fadeUp}
                className="rounded-2xl border border-white/10 p-7"
                style={{ background: "oklch(1 0 0 / 0.05)" }}
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 border border-white/10"
                  style={{ background: "oklch(1 0 0 / 0.08)" }}>
                  {pt.icon}
                </div>
                <h3 className="text-lg font-800 text-white mb-2">{pt.title}</h3>
                <p className="text-white/65 text-sm leading-relaxed">{pt.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── USE CASES ────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.div variants={fadeUp}>
              <h2 className="text-3xl sm:text-4xl font-900 text-gray-900 mb-4">
                Built for Every Type of Business
              </h2>
              <p className="text-gray-600 max-w-xl mx-auto">
                From local service businesses to professional practices, the AI Funnel Builder adapts to your industry and goals.
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {useCases.map((uc) => (
              <motion.div
                key={uc.label}
                variants={fadeUp}
                className="text-center p-5 rounded-2xl border border-gray-100 bg-gray-50 hover:border-orange-200 hover:bg-orange-50 transition-all duration-200 group"
              >
                <div className="text-3xl mb-3">{uc.icon}</div>
                <p className="text-sm font-700 text-gray-800 group-hover:text-orange-700 transition-colors">{uc.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── WHAT'S INCLUDED ──────────────────────────────────────────────── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-block bg-green-50 text-green-700 text-sm font-700 px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
                What's Included
              </span>
              <h2 className="text-3xl sm:text-4xl font-900 text-gray-900 mb-4">
                Everything You Need to Launch and Convert
              </h2>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {included.map((item) => (
              <motion.div
                key={item}
                variants={fadeUp}
                className="flex items-center gap-3 bg-white rounded-xl border border-gray-100 px-5 py-4 shadow-sm"
              >
                <CheckCircle2 size={18} className="text-green-500 shrink-0" />
                <span className="text-gray-800 font-600 text-sm">{item}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
      <section className="py-24 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, oklch(0.70 0.19 42) 0%, oklch(0.60 0.20 42) 50%, oklch(0.45 0.22 300) 100%)" }}>
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <div className="absolute top-0 left-0 w-full h-full"
            style={{ backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-900 text-white mb-6">
                Stop Staring at a Blank Canvas.
              </h2>
              <p className="text-white/85 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
                Your first high-converting funnel is 60 seconds away. Ditch the disconnected tools, the expensive freelancers, and the endless revisions. The AI builds it — you grow your business.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-white font-700 px-10 py-4 rounded-xl text-base shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-1"
                  style={{ color: "oklch(0.60 0.20 42)" }}
                  asChild
                >
                  <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                    Learn More <ArrowRight size={18} className="ml-2" />
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/40 text-white hover:bg-white/15 font-600 px-10 py-4 rounded-xl text-base"
                  asChild
                >
                  <Link href="/growth-stack">Explore the Full Platform</Link>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
