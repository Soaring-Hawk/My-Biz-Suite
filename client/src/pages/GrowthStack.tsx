import { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import {
  CheckCircle2, ChevronDown, ChevronUp, ChevronRight, ArrowRight, Zap, Star,
  Bot, TrendingUp, Search, MessageSquare, Phone, BarChart3,
  Shield, Users, Rocket, Target, Award, Brain, Sparkles,
  Calendar, Mail, Globe, RefreshCw, BookOpen
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";

/* ─── Accordion Part Component ─────────────────────────────────────────────── */
function AccordionPart({
  number,
  title,
  tagline,
  description,
  bullets,
  icon: Icon,
  color,
  gradient,
  defaultOpen = false,
}: {
  number: string;
  title: string;
  tagline: string;
  description: string;
  bullets: string[];
  icon: React.ElementType;
  color: string;
  gradient: string;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={`rounded-2xl border-2 overflow-hidden transition-all duration-300 ${open ? "border-orange-400 shadow-lg shadow-orange-100" : "border-gray-200 hover:border-orange-200"}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-orange-50/40 transition-colors duration-200"
      >
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-md shrink-0`}>
            <Icon size={22} className="text-white" />
          </div>
          <div>
            <p className={`text-xs font-bold uppercase tracking-widest mb-0.5 ${color}`}>Part {number}</p>
            <h3 className="text-lg font-extrabold text-gray-900">{title}</h3>
            <p className="text-sm text-gray-500 mt-0.5">{tagline}</p>
          </div>
        </div>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ml-4 transition-colors duration-200 ${open ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-500"}`}>
          {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </button>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="px-6 pb-6 bg-gradient-to-b from-orange-50/30 to-white border-t border-gray-100"
        >
          <p className="text-gray-700 leading-relaxed mt-4 mb-5">{description}</p>
          <ul className="space-y-3">
            {bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 size={17} className="text-orange-500 shrink-0 mt-0.5" />
                <span className="text-gray-700 text-sm">{b}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </div>
  );
}

/* ─── Step Section Wrapper ──────────────────────────────────────────────────── */
function StepSection({
  stepNumber,
  label,
  title,
  subtitle,
  children,
  accent = "orange",
}: {
  stepNumber: string;
  label: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
  accent?: "orange" | "purple";
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="py-20 px-4"
    >
      <div className="max-w-4xl mx-auto">
        {/* Step badge */}
        <div className="flex items-center gap-3 mb-6">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-white font-extrabold text-lg shadow-lg"
            style={{ background: accent === "orange" ? "linear-gradient(135deg, #F97316, #EA580C)" : "linear-gradient(135deg, #7C3AED, #6B21A8)" }}
          >
            {stepNumber}
          </div>
          <div>
            <p className={`text-xs font-bold uppercase tracking-widest ${accent === "orange" ? "text-orange-500" : "text-purple-600"}`}>{label}</p>
          </div>
        </div>

        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 leading-tight">{title}</h2>
        <p className="text-lg text-gray-600 mb-10 max-w-2xl">{subtitle}</p>

        {children}
      </div>
    </motion.section>
  );
}

/* ─── Main Page ─────────────────────────────────────────────────────────────── */
export default function GrowthStack() {
  useEffect(() => {
    document.title = "My Biz Growth Stack™ | Done-With-You AI Revenue System";

    let meta = document.querySelector<HTMLMetaElement>("meta[name='description']");
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "The My Biz Growth Stack is a done-with-you AI system that captures leads, builds your reputation, automates follow-up, and grows your revenue 24/7.";

    let kw = document.querySelector<HTMLMetaElement>("meta[name='keywords']");
    if (!kw) {
      kw = document.createElement("meta");
      kw.name = "keywords";
      document.head.appendChild(kw);
    }
    kw.content =
      "My Biz Growth Stack, done-with-you business system, AI revenue engine, lead capture automation, reputation management, business growth platform, GoHighLevel";

    return () => {
      document.title = "My Biz Suite";
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ── Hero ── */}
      <section
        className="relative pt-32 pb-20 px-4 text-center overflow-hidden"
        style={{ background: "linear-gradient(160deg, oklch(0.18 0.08 300) 0%, oklch(0.12 0.06 280) 50%, oklch(0.22 0.10 25) 100%)" }}
      >
        {/* Background glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl" style={{ background: "radial-gradient(circle, oklch(0.65 0.22 42) 0%, transparent 70%)" }} />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl" style={{ background: "radial-gradient(circle, oklch(0.50 0.22 300) 0%, transparent 70%)" }} />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-400/40 bg-orange-500/10 text-orange-300 text-sm font-semibold mb-6">
            <Sparkles size={14} />
            The Complete System for Automated Revenue
          </div>

          <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight">
            Meet the{" "}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #F97316, #FB923C)" }}>
              My Biz Growth Stack™
            </span>
          </h1>
          <p className="text-xl text-white/70 font-semibold mb-3">Your AI-Powered Revenue Engine</p>
          <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed mb-10">
            Beyond tools and software — this is a complete, done-with-you system that captures leads, builds your reputation, automates follow-up, and keeps your business growing 24/7. All powered by AI, all built around your brand.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="text-white font-bold px-10 py-4 rounded-xl text-base shadow-xl hover:shadow-2xl transition-all duration-200 hover:-translate-y-1"
              style={{ background: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)" }}
              asChild
            >
              <a href="https://links.mybizsuite.com/payment-link/69a24f5784b2d71d31579a67" target="_blank" rel="noopener noreferrer">
                Get Started Today <ArrowRight size={18} className="ml-2" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 font-bold px-10 py-4 rounded-xl text-base"
              asChild
            >
              <a href="https://links.mybizsuite.com/widget/booking/ZAO9vhE9APGcpIUUDXYW" target="_blank" rel="noopener noreferrer">Learn More</a>
            </Button>
          </div>

          {/* 3-step visual nav */}
          <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-0">
            {[
              { n: "01", label: "BrandReady™ Audit" },
              { n: "02", label: "Growth Stack™" },
              { n: "03", label: "Evergreen Care™" },
            ].map((step, i) => (
              <div key={step.n} className="flex items-center gap-2">
                <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/20 text-white text-sm font-semibold">
                  <span className="text-orange-400 font-black">{step.n}</span>
                  {step.label}
                </div>
                {i < 2 && (
                  <ArrowRight size={16} className="text-white/30 hidden sm:block mx-1" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STEP ONE: BrandReady™ Audit ── */}
      <StepSection
        stepNumber="01"
        label="Step One"
        title="BrandReady™ Audit"
        subtitle="Uncover hidden revenue gaps, align your AI tools to your brand voice, and build the foundation for a system that actually works."
        accent="orange"
      >
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div>
            <p className="text-gray-700 leading-relaxed mb-6">
              Most businesses don't fail because they lack customers — they fail because their tools aren't set up to work for them. Unanswered calls, disconnected systems, AI that sounds generic, and no clear brand voice all create silent revenue leaks that compound over time.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              The <strong>BrandReady™ Audit</strong> is where we start. We conduct a comprehensive review of your current tech stack, your AI tools, and your brand identity. Then we build a <strong>Custom Brand Dossier</strong> — a detailed profile of your business's tone, voice, values, and messaging — so every AI tool, every automated message, and every customer touchpoint sounds exactly like you.
            </p>
            <p className="text-gray-700 leading-relaxed">
              No more robotic, off-brand responses. No more guessing what's broken. We diagnose, document, and design the fastest path to revenue — before we build anything.
            </p>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-orange-200 bg-orange-50 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow">
                  <Brain size={18} className="text-white" />
                </div>
                <h4 className="font-extrabold text-gray-900">Custom Brand Dossier</h4>
              </div>
              <ul className="space-y-2.5">
                {[
                  "Deep-dive brand voice & tone analysis",
                  "Custom AI persona built around your business",
                  "Messaging framework for all customer touchpoints",
                  "Competitor positioning & differentiation map",
                  "Ideal customer profile documentation",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <CheckCircle2 size={15} className="text-orange-500 shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-purple-200 bg-purple-50 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-purple-700 flex items-center justify-center shadow">
                  <Search size={18} className="text-white" />
                </div>
                <h4 className="font-extrabold text-gray-900">AI & Tech Stack Audit</h4>
              </div>
              <ul className="space-y-2.5">
                {[
                  "Full inventory of existing AI tools & integrations",
                  "Gap analysis — what's missing, what's redundant",
                  "Revenue leak identification across all channels",
                  "Automation readiness score for your business",
                  "Prioritized roadmap: fastest wins first",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <CheckCircle2 size={15} className="text-purple-600 shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Button
            size="lg"
            className="text-white font-bold px-10 py-4 rounded-xl text-base shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-1"
            style={{ background: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)" }}
            asChild
          >
            <a href="https://links.mybizsuite.com/widget/booking/ZAO9vhE9APGcpIUUDXYW" target="_blank" rel="noopener noreferrer">
              Learn More <ArrowRight size={18} className="ml-2" />
            </a>
          </Button>
        </div>
      </StepSection>

      {/* Divider */}
      <div className="max-w-4xl mx-auto px-4">
        <div className="h-px bg-gradient-to-r from-transparent via-orange-200 to-transparent" />
      </div>

      {/* ── STEP TWO: The Growth Stack ── */}
      <StepSection
        stepNumber="02"
        label="Step Two"
        title="The My Biz Growth Stack™"
        subtitle="Four integrated pillars — each one a revenue engine on its own. Together, they form an unstoppable system that works while you sleep."
        accent="orange"
      >
        <div className="space-y-4">
          <AccordionPart
            number="1"
            title="Lead Capture & Conversion Engine"
            tagline="Capture every lead the moment they reach out — 24/7"
            description="Most businesses lose 40–60% of their leads simply because no one responds fast enough. The Lead Capture & Conversion Engine ensures that every person who reaches out — whether by phone, text, social media, or your website — gets an instant, personalized response. Your AI-powered webchat, two-way texting, and social media auto-responders work around the clock so you never miss an opportunity, even when your doors are closed."
            bullets={[
              "Capture leads and book appointments 24/7 — even after hours",
              "Instant responses to social media post inquiries and DMs",
              "Smart webchat widget that qualifies and converts website visitors",
              "Two-way SMS conversations managed from one unified inbox",
              "Consolidated inbox: Facebook, Instagram, Google, email, and text — all in one place",
              "Automated lead follow-up sequences that nurture until they're ready to buy",
            ]}
            icon={MessageSquare}
            color="text-orange-500"
            gradient="from-orange-500 to-orange-600"
            defaultOpen={true}
          />

          <AccordionPart
            number="2"
            title="Reputation Management & Local SEO"
            tagline="Turn happy customers into your most powerful marketing asset"
            description="Your online reputation is the first thing a potential customer checks before they ever call you. The Reputation Management pillar automates the entire review process — from requesting reviews at the perfect moment to responding to feedback with AI-crafted replies that reflect your brand voice. Combined with local SEO optimization, your business rises to the top of search results and stays there."
            bullets={[
              "Automated review request campaigns sent via SMS and email",
              "AI-generated review responses that sound authentically like you",
              "Google Business Profile optimization and management",
              "Real-time reputation dashboard — monitor all reviews in one place",
              "Negative review alerts with guided response workflows",
              "Local SEO boosts that push your business to the top of 'near me' searches",
              "Review showcase widgets for your website to build instant trust",
            ]}
            icon={Star}
            color="text-purple-600"
            gradient="from-purple-600 to-purple-700"
          />

          <AccordionPart
            number="3"
            title="AI-Powered Automation Suite"
            tagline="Your 24/7 digital workforce — handling leads, calls, and follow-up automatically"
            description="The AI-Powered Automation Suite is the engine room of your Growth Stack. Voice AI answers calls, qualifies leads, and books appointments without any human involvement. Conversation AI handles text and chat inquiries with natural, on-brand responses. Workflow AI builds the behind-the-scenes automations that run your business — from onboarding new clients to re-engaging cold leads — all without you lifting a finger."
            bullets={[
              "Voice AI Agent: answers calls, qualifies leads, and books appointments 24/7",
              "Never miss a call or a lead — even when you're closed or with another client",
              "Conversation AI: handles SMS, webchat, and social DMs with human-like responses",
              "Workflow AI Builder: drag-and-drop automation for any business process",
              "Funnel AI: builds high-converting landing pages and lead funnels automatically",
              "AI-powered appointment reminders that reduce no-shows by up to 70%",
              "Smart re-engagement campaigns that reactivate cold leads from your database",
            ]}
            icon={Bot}
            color="text-orange-500"
            gradient="from-orange-500 to-purple-600"
          />

          <AccordionPart
            number="4"
            title="Sales & Marketing Toolkit"
            tagline="Launch campaigns, close deals, and grow revenue — all from one platform"
            description="The Sales & Marketing Toolkit gives you everything you need to attract new customers, nurture existing ones, and close more deals — without needing a marketing team. From done-for-you social media posts to drag-and-drop email campaigns, Text-2-Pay checkout, and AI-generated content, this pillar turns your platform into a complete revenue machine that runs on autopilot."
            bullets={[
              "Social Post Wizard: done-for-you social media posts crafted in your brand voice",
              "Drag-and-drop email builder with pre-built campaign templates",
              "Text-2-Pay and Tap-2-Pay: collect payments instantly via SMS",
              "Content AI Generator: create blogs, emails, ads, and social posts in seconds",
              "Pipeline management: track every lead from first contact to closed deal",
              "Automated follow-up sequences for quotes, proposals, and abandoned inquiries",
              "Analytics dashboard: see exactly what's working and where to double down",
            ]}
            icon={TrendingUp}
            color="text-purple-600"
            gradient="from-purple-600 to-orange-500"
          />
        </div>

        {/* Why it works callout */}
        <div
          className="mt-12 rounded-2xl p-8 text-white text-center"
          style={{ background: "linear-gradient(135deg, oklch(0.22 0.10 300) 0%, oklch(0.18 0.08 300) 100%)" }}
        >
          <h3 className="text-2xl font-extrabold mb-3">Why the My Biz Growth Stack™ Works</h3>
          <p className="text-white/80 max-w-2xl mx-auto leading-relaxed mb-6">
            Most small businesses bleed leads, waste time, and lose trust through slow follow-up and inconsistent messaging. The Growth Stack fixes all of that — fast. You don't need more leads. You need a smarter system that works while you work… or sleep.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 text-sm">
            {[
              { icon: Zap, label: "Responds in seconds", sub: "Not hours or days" },
              { icon: RefreshCw, label: "Works 24/7/365", sub: "No days off, no sick days" },
              { icon: Target, label: "Built for your brand", sub: "Not a generic template" },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/10">
                <item.icon size={22} className="text-orange-400" />
                <p className="font-bold text-white">{item.label}</p>
                <p className="text-white/60 text-xs">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </StepSection>

      {/* Divider */}
      <div className="max-w-4xl mx-auto px-4">
        <div className="h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent" />
      </div>

      {/* ── STEP THREE: Evergreen Performance Care ── */}
      <StepSection
        stepNumber="03"
        label="Step Three"
        title="Evergreen Performance Care™"
        subtitle="Ongoing optimization, proactive support, and growth sprints that keep your results compounding month after month."
        accent="purple"
      >
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div>
            <p className="text-gray-700 leading-relaxed mb-6">
              Technology evolves fast — algorithms change, new AI features emerge, and what worked last quarter may need tuning today. <strong>Evergreen Performance Care™</strong> ensures your Growth Stack never falls behind and never stops performing.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Our team continuously monitors your system, makes real-time backend adjustments, and proactively identifies new opportunities to improve your results. You stay focused on running and growing your business — we handle the tech.
            </p>
            <p className="text-gray-700 leading-relaxed">
              This isn't just support — it's a growth partnership. Every month, we review your metrics, identify your biggest wins and gaps, and execute targeted improvements to keep your revenue engine running at peak performance.
            </p>
          </div>

          <div className="space-y-3">
            {[
              {
                icon: BarChart3,
                title: "Monthly Performance Reviews",
                desc: "Deep-dive into your metrics: leads captured, reviews earned, revenue generated, and automation performance.",
                color: "from-orange-500 to-orange-600",
              },
              {
                icon: RefreshCw,
                title: "Continuous System Optimization",
                desc: "Real-time backend adjustments to your automations, AI scripts, and workflows as your business evolves.",
                color: "from-purple-600 to-purple-700",
              },
              {
                icon: Rocket,
                title: "Growth Sprint Campaigns",
                desc: "Proactive campaigns — reactivation blasts, seasonal promotions, and review pushes — deployed on your behalf.",
                color: "from-orange-500 to-purple-600",
              },
              {
                icon: Shield,
                title: "Priority Support & Training",
                desc: "Direct access to our team for questions, updates, and new feature onboarding — no ticket queues, no runaround.",
                color: "from-purple-600 to-orange-500",
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4 p-4 rounded-xl border border-gray-200 bg-white hover:border-orange-200 hover:shadow-sm transition-all duration-200">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow shrink-0`}>
                  <item.icon size={18} className="text-white" />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm mb-1">{item.title}</p>
                  <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center">
          <Button
            size="lg"
            className="text-white font-bold px-10 py-4 rounded-xl text-base shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-1"
            style={{ background: "linear-gradient(135deg, oklch(0.38 0.19 300) 0%, oklch(0.28 0.17 300) 100%)" }}
            asChild
          >
            <a href="https://links.mybizsuite.com/payment-link/69a24f5784b2d71d31579a67" target="_blank" rel="noopener noreferrer">
              Get the Full Growth Stack <ArrowRight size={18} className="ml-2" />
            </a>
          </Button>
        </div>
      </StepSection>

      {/* ── FAQ ── */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-3">Frequently Asked Questions</h2>
            <p className="text-gray-600">Can't find what you're looking for? <Link href="/contact" className="text-orange-500 font-semibold hover:underline">We're here to help.</Link></p>
          </div>
          <div className="space-y-3">
            {[
              {
                q: "Who is the My Biz Growth Stack™ designed for?",
                a: "The Growth Stack is built for small and medium-sized businesses — service providers, consultants, coaches, agencies, medical practices, and local businesses — who want to grow their revenue without hiring more staff. If you're losing leads, struggling with follow-up, or relying on too many disconnected tools, this system was built for you.",
              },
              {
                q: "What makes the BrandReady™ Audit different from a regular onboarding?",
                a: "Most platforms just hand you a login and wish you luck. The BrandReady™ Audit is a done-with-you deep dive into your business — your brand voice, your existing tools, your gaps, and your goals. We build a Custom Brand Dossier so every AI tool, every automated message, and every customer touchpoint sounds authentically like your business, not a generic robot.",
              },
              {
                q: "Do I need to be tech-savvy to use this system?",
                a: "Not at all. That's the whole point. We handle the setup, configuration, and ongoing optimization. You get the results without needing to understand the technology behind them. Our team is with you every step of the way.",
              },
              {
                q: "How quickly will I see results?",
                a: "Most clients see measurable results within the first 30 days — more leads captured, more reviews coming in, and more appointments booked. The full compounding effect of the system typically becomes clear within 60–90 days as the automations warm up and your database grows.",
              },
              {
                q: "Can I keep using my existing tools?",
                a: "In many cases, yes. The AI & Tech Stack Audit will identify which of your existing tools can be integrated, which should be replaced, and where the gaps are. We work with what you have and fill in what's missing — no unnecessary rip-and-replace.",
              },
              {
                q: "Is there a long-term contract?",
                a: "No long-term contracts. We earn your business every month. That said, the Growth Stack is designed as a long-term system — the longer it runs, the more data it learns from and the better it performs. Most clients stay because the results keep improving.",
              },
            ].map((item, i) => (
              <FAQItem key={i} question={item.q} answer={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Member Support Stack ── */}
      <section className="py-16 lg:py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block bg-purple-100 text-purple-700 text-sm font-700 px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
              Member Support Stack
            </span>
            <h2 className="text-2xl sm:text-3xl font-900 text-gray-900 mb-3">
              The Platform Is Powerful. The Support Makes It Unstoppable.
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
              Growth Stack members don't just get a platform — they get a full <strong className="text-gray-800">Member Support Stack</strong> built to ensure your success at every stage. From day-one guided setup to Patrick's direct line, you're covered.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {[
              { icon: BookOpen, label: "Launch Pad", desc: "Structured onboarding across 4 tracks: setup, marketing, sales, and monetization." },
              { icon: Bot, label: "Ask AI (Coming Soon)", desc: "24/7 AI assistant inside your dashboard for platform help and general business questions." },
              { icon: Users, label: "VIP Community", desc: "Weekly live training, Ask Me Anything events, and a network of growth-focused business owners." },
              { icon: Phone, label: "Patrick's Direct Line", desc: "Growth Stack members receive Patrick's personal contact number during onboarding." },
            ].map(({ icon: Icon, label, desc }) => (
              <div key={label} className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm hover:border-purple-200 hover:shadow-md transition-all duration-200">
                <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center mb-3">
                  <Icon size={20} className="text-purple-600" />
                </div>
                <p className="text-sm font-700 text-gray-900 mb-1.5">{label}</p>
                <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <a href="/support" className="inline-flex items-center gap-2 text-purple-700 font-600 text-sm hover:text-purple-900 transition-colors">
              View the full Member Support Stack <ChevronRight size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section
        className="py-24 px-4 text-center"
        style={{ background: "linear-gradient(160deg, oklch(0.18 0.08 300) 0%, oklch(0.12 0.06 280) 50%, oklch(0.22 0.10 25) 100%)" }}
      >
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-400/40 bg-orange-500/10 text-orange-300 text-sm font-semibold mb-6">
            <Award size={14} />
            No Contracts · Free Onboarding · Member Support Stack Included
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
            Ready to Build Your{" "}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #F97316, #FB923C)" }}>
              Revenue Engine?
            </span>
          </h2>
          <p className="text-white/70 text-lg mb-10 leading-relaxed">
            Start with a free strategy call. We'll walk through your business, identify your biggest opportunities, and show you exactly how the My Biz Growth Stack™ can work for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="text-white font-bold px-10 py-4 rounded-xl text-base shadow-xl hover:shadow-2xl transition-all duration-200 hover:-translate-y-1"
              style={{ background: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)" }}
              asChild
            >
              <a href="https://links.mybizsuite.com/payment-link/69a24f5784b2d71d31579a67" target="_blank" rel="noopener noreferrer">
                Get Started Today <ArrowRight size={18} className="ml-2" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 font-bold px-10 py-4 rounded-xl text-base"
              asChild
            >
              <a href="https://links.mybizsuite.com/widget/booking/ZAO9vhE9APGcpIUUDXYW" target="_blank" rel="noopener noreferrer">Learn More</a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

/* ─── FAQ Item ──────────────────────────────────────────────────────────────── */
function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`rounded-xl border-2 overflow-hidden transition-all duration-200 ${open ? "border-orange-300" : "border-gray-200"}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-orange-50/40 transition-colors duration-200"
      >
        <span className="font-bold text-gray-900 text-sm pr-4">{question}</span>
        <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${open ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-500"}`}>
          {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </div>
      </button>
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.25 }}
          className="px-5 pb-5 bg-orange-50/30 border-t border-gray-100"
        >
          <p className="text-gray-700 text-sm leading-relaxed mt-4">{answer}</p>
        </motion.div>
      )}
    </div>
  );
}
