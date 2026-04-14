import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Phone, CheckCircle2, ArrowRight, Mic, Clock, Shield,
  MessageSquare, Users, Zap, Star, PhoneCall, Bot,
  PhoneForwarded, FileText, Bell, Sparkles, ChevronRight, Calculator, TrendingUp, DollarSign
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";

const BOOKING_URL = "https://links.mybizsuite.com/widget/booking/ZAO9vhE9APGcpIUUDXYW";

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

const benefits = [
  {
    icon: Clock,
    title: "Always On — 24/7/365",
    desc: "Your Voice AI never clocks out. It answers calls after hours, on weekends, during holidays, and whenever your team is unavailable — so your business is always open.",
    gradient: "from-orange-500 to-orange-600",
  },
  {
    icon: PhoneCall,
    title: "Every Call Answered Instantly",
    desc: "No more voicemail purgatory. Every caller gets a live, intelligent response the moment they call — with a personalized greeting tailored to your business.",
    gradient: "from-purple-600 to-purple-700",
  },
  {
    icon: Users,
    title: "Make Every Caller Feel Valued",
    desc: "Whether answering FAQs, routing to the right department, or collecting lead information — your Voice AI delivers a professional, human-like experience every time.",
    gradient: "from-orange-500 to-purple-600",
  },
  {
    icon: Shield,
    title: "Block Spam Calls Automatically",
    desc: "Your Voice AI intelligently filters out spam and unwanted solicitation calls, so your team only deals with real customers and qualified leads.",
    gradient: "from-purple-600 to-orange-500",
  },
  {
    icon: MessageSquare,
    title: "Smart Follow-Up Actions",
    desc: "During every call, your AI can update contact records, trigger automated workflows, send a follow-up text with key information, or seamlessly transfer to a live agent.",
    gradient: "from-orange-500 to-orange-600",
  },
  {
    icon: Bot,
    title: "Unlimited AI Assistants",
    desc: "Create specialized assistants for any role — Sales, Customer Service, Booking, HR, FAQs, and more. Each one trained on your business data and brand voice.",
    gradient: "from-purple-600 to-purple-700",
  },
];

const capabilities = [
  { icon: PhoneForwarded, label: "Human Transfer", desc: "Seamlessly transfer callers to a live team member when needed" },
  { icon: FileText, label: "Call Transcription", desc: "Full transcripts emailed to you after every call" },
  { icon: Bell, label: "Workflow Triggers", desc: "Automatically trigger follow-up sequences based on caller needs" },
  { icon: MessageSquare, label: "SMS Follow-Up", desc: "Send personalized text messages during or after calls" },
  { icon: Zap, label: "CRM Integration", desc: "Automatically update contact records and capture lead data" },
  { icon: Star, label: "Custom Greetings", desc: "Branded, on-voice greetings that sound exactly like your business" },
];

const useCases = [
  {
    role: "Sales Department",
    desc: "Qualify inbound leads, answer product questions, and book sales calls — automatically.",
    icon: "💼",
  },
  {
    role: "Customer Service",
    desc: "Handle common support questions, check order status, and route complex issues to your team.",
    icon: "🎧",
  },
  {
    role: "Appointment Booking",
    desc: "Let callers book, reschedule, or confirm appointments without any human involvement.",
    icon: "📅",
  },
  {
    role: "After-Hours Receptionist",
    desc: "Never lose a lead to voicemail again. Your AI handles every call when your office is closed.",
    icon: "🌙",
  },
];

const VOICE_AI_MONTHLY_COST = 397;
const CONVERSION_RATE = 0.25;

function ROICalculator() {
  const [missedCalls, setMissedCalls] = useState<number | "">(30);
  const [lifetimeValue, setLifetimeValue] = useState<number | "">(1500);

  const mc = typeof missedCalls === "number" ? missedCalls : 0;
  const ltv = typeof lifetimeValue === "number" ? lifetimeValue : 0;

  const convertedCalls = Math.round(mc * CONVERSION_RATE);
  const revenueAtRiskMonthly = mc * ltv * CONVERSION_RATE;
  const revenueAtRiskAnnual = revenueAtRiskMonthly * 12;
  const netROIMonthly = revenueAtRiskMonthly - VOICE_AI_MONTHLY_COST;
  const callsToBreakEven = VOICE_AI_MONTHLY_COST / (ltv * CONVERSION_RATE);
  const hasData = mc > 0 && ltv > 0;

  const fmt = (n: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
      {/* Inputs */}
      <div className="grid sm:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block text-white/70 text-sm font-semibold mb-2">Missed calls per month</label>
          <input
            type="number"
            min={0}
            value={missedCalls}
            onChange={(e) => setMissedCalls(e.target.value === "" ? "" : Number(e.target.value))}
            placeholder="e.g. 30"
            className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-lg font-bold placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-orange-400/60 focus:border-orange-400/60"
          />
          <p className="text-white/40 text-xs mt-1.5">Calls that go to voicemail or ring out unanswered</p>
        </div>
        <div>
          <label className="block text-white/70 text-sm font-semibold mb-2">Lifetime value of one client ($)</label>
          <input
            type="number"
            min={0}
            value={lifetimeValue}
            onChange={(e) => setLifetimeValue(e.target.value === "" ? "" : Number(e.target.value))}
            placeholder="e.g. 1500"
            className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-lg font-bold placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-orange-400/60 focus:border-orange-400/60"
          />
          <p className="text-white/40 text-xs mt-1.5">Total revenue a typical client brings over their lifetime</p>
        </div>
      </div>

      {/* Assumption note */}
      <div className="flex items-start gap-2 bg-orange-500/10 border border-orange-400/20 rounded-xl px-4 py-3 mb-8">
        <TrendingUp size={15} className="text-orange-400 shrink-0 mt-0.5" />
        <p className="text-orange-200/80 text-xs leading-relaxed">
          <strong className="text-orange-300">We assume a 25% conversion rate</strong> — that's the conservative end. Most businesses convert higher. If your conversions are better, you'll save even more.
        </p>
      </div>

      {/* Results */}
      {hasData ? (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          {/* Big headline */}
          <div className="text-center mb-8 p-6 rounded-2xl" style={{ background: "linear-gradient(135deg, rgba(249,115,22,0.15) 0%, rgba(234,88,12,0.10) 100%)", border: "1px solid rgba(249,115,22,0.3)" }}>
            <p className="text-orange-300 text-sm font-bold uppercase tracking-wide mb-2">You're currently leaving on the table</p>
            <p className="text-5xl md:text-6xl font-black text-white mb-1">{fmt(revenueAtRiskMonthly)}</p>
            <p className="text-white/50 text-sm">every single month</p>
            {netROIMonthly > 0 && (
              <p className="mt-3 text-green-400 font-bold text-lg">
                Net gain with your Voice AI: <span className="text-green-300">{fmt(netROIMonthly)}/mo</span>
              </p>
            )}
          </div>

          {/* Breakdown */}
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { icon: Phone, label: "Missed calls / month", value: mc.toLocaleString(), color: "text-orange-400" },
              { icon: TrendingUp, label: "Calls that could convert (25%)", value: convertedCalls.toLocaleString(), color: "text-orange-400" },
              { icon: DollarSign, label: "Revenue at risk / month", value: fmt(revenueAtRiskMonthly), color: "text-orange-300" },
              { icon: DollarSign, label: "Revenue at risk / year", value: fmt(revenueAtRiskAnnual), color: "text-red-400" },
              { icon: Calculator, label: "Your Voice AI monthly cost", value: fmt(VOICE_AI_MONTHLY_COST), color: "text-purple-400" },
              { icon: CheckCircle2, label: "Pays for itself after", value: `${Math.ceil(callsToBreakEven)} answered call${Math.ceil(callsToBreakEven) === 1 ? "" : "s"}`, color: "text-green-400" },
            ].map(({ icon: Icon, label, value, color }) => (
              <div key={label} className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
                <Icon size={16} className={`${color} shrink-0`} />
                <div className="min-w-0">
                  <p className="text-white/50 text-xs">{label}</p>
                  <p className={`font-bold text-sm ${color}`}>{value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-8 text-center">
            <a
              href="https://links.mybizsuite.com/payment-link/69a24f5784b2d71d31579a67"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-black text-white text-lg shadow-xl transition-transform hover:scale-105"
              style={{ background: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)" }}
            >
              Get Your Voice AI for {fmt(VOICE_AI_MONTHLY_COST)}/mo <ArrowRight size={18} />
            </a>
            <p className="text-white/40 text-xs mt-3">No contracts. Cancel anytime.</p>
          </div>
        </motion.div>
      ) : (
        <div className="text-center py-8 text-white/30">
          <Calculator size={40} className="mx-auto mb-3 opacity-40" />
          <p className="text-sm">Enter your numbers above to see your results.</p>
        </div>
      )}
    </div>
  );
}

export default function VoiceAI() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ── Hero ── */}
      <section
        className="relative pt-40 pb-32 px-4 overflow-hidden"
        style={{ background: "linear-gradient(160deg, oklch(0.18 0.08 300) 0%, oklch(0.12 0.06 280) 50%, oklch(0.22 0.10 25) 100%)" }}
      >
        {/* Background glows */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-80 h-80 rounded-full opacity-20 blur-3xl" style={{ background: "radial-gradient(circle, oklch(0.65 0.22 42) 0%, transparent 70%)" }} />
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full opacity-15 blur-3xl" style={{ background: "radial-gradient(circle, oklch(0.50 0.22 300) 0%, transparent 70%)" }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Copy */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-400/40 bg-orange-500/10 text-orange-300 text-sm font-semibold mb-6">
                <Mic size={14} />
                AI Tools — Voice AI
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
                Your Business{" "}
                <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #F97316, #FB923C)" }}>
                  Never Misses
                </span>{" "}
                a Call Again
              </h1>

              <p className="text-xl text-white/70 mb-5 leading-relaxed">
                Meet your new 24/7 AI receptionist — a Voice AI Staff Member that answers every call instantly, professionally, and in your brand's voice.
              </p>
              <p className="text-white/60 mb-10 leading-relaxed">
                Imagine a customer calls at 6 PM when your team has gone home. Do they leave a voicemail and wait, or do they hang up and call your competitor? With Voice AI, that question disappears. Every call is answered. Every lead is captured. Every caller feels valued.
              </p>

              <div className="flex justify-center mb-10">
                <a
                  href="tel:+19169570997"
                  className="inline-flex flex-col items-center gap-3 px-10 py-5 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-200 hover:-translate-y-1"
                  style={{ background: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)" }}
                >
                  <span className="flex items-center gap-2 text-base font-bold text-white leading-none">
                    Try a Demo of an AI Assistant <ArrowRight size={18} />
                  </span>
                  <span className="flex items-center gap-1.5 text-xs font-normal text-white/75 leading-none">
                    <Phone size={11} />
                    Call Jenny — your AI demo receptionist
                  </span>
                </a>
              </div>

              {/* Trust signals */}
              <div className="flex flex-wrap gap-4 justify-center">
                {["Answers calls 24/7", "Built around your brand", "No contracts"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-white/70 text-sm">
                    <CheckCircle2 size={15} className="text-orange-400 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: Explainer Video + Why Voice AI teaser */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative flex flex-col gap-5"
            >
              {/* Why Voice AI teaser */}
              <div className="flex flex-col gap-3">
                <span className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full border border-orange-400/30 bg-orange-500/10 text-orange-300 text-xs font-bold uppercase tracking-wide">
                  Why Voice AI?
                </span>
                <p className="text-white/80 text-base leading-relaxed">
                  Do you know what a missed call actually costs your business? Watch the short video below to find out — and why having every call answered is one of the highest-ROI decisions you can make.
                </p>
              </div>

              {/* Explainer Video */}
              <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black">
                <video
                  className="w-full h-auto"
                  controls
                  playsInline
                  preload="metadata"
                >
                  <source
                    src="https://d2xsxph8kpxj0f.cloudfront.net/310519663082761896/bCQmYZAZoFJJDBdCQv7LiE/VoiceAIIntroduction_7fba4701.mp4"
                    type="video/mp4"
                  />
                  Your browser does not support the video tag.
                </video>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── LIVE DEMO — Primary CTA ── */}
      <section
        id="voice-ai-demo"
        className="py-20 px-4"
        style={{ background: "linear-gradient(160deg, oklch(0.18 0.08 300) 0%, oklch(0.12 0.06 280) 50%, oklch(0.22 0.10 25) 100%)" }}
      >
        {/* Background glows */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/3 w-96 h-96 rounded-full opacity-15 blur-3xl" style={{ background: "radial-gradient(circle, oklch(0.65 0.22 42) 0%, transparent 70%)" }} />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <AnimatedSection>
            {/* Section label */}
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-400/40 bg-orange-500/10 text-orange-300 text-sm font-semibold mb-5">
                <PhoneCall size={14} />
                Live Interactive Demo — Available Right Now
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
                Call Jenny and{" "}
                <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #F97316, #FB923C)" }}>
                  Experience It Yourself
                </span>
              </h2>
              <p className="text-white/70 text-xl max-w-2xl mx-auto leading-relaxed">
                Jenny is our AI assistant — and in just 5–10 minutes, she'll take you from curious to completely amazed at what AI can do for your business.
              </p>
            </div>

            {/* Two-phase cards */}
            <div className="grid md:grid-cols-2 gap-5 mb-10">
              {/* Phase 1 */}
              <div className="rounded-2xl p-7 border border-orange-400/30" style={{ background: "oklch(0.22 0.06 300 / 0.5)", backdropFilter: "blur(12px)" }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-black text-lg shadow-lg shrink-0">1</div>
                  <h3 className="text-white font-extrabold text-lg">The Interview</h3>
                </div>
                <p className="text-white/70 leading-relaxed">
                  When you call, Jenny will greet you and ask a few quick questions about your business — your name, what you do, and who your customers are. This takes just 2–3 minutes and is genuinely conversational.
                </p>
                <div className="mt-4 flex items-center gap-2 text-orange-300 text-sm font-semibold">
                  <Mic size={14} />
                  Speak naturally — Jenny listens and adapts
                </div>
              </div>

              {/* Phase 2 */}
              <div className="rounded-2xl p-7 border border-purple-400/30" style={{ background: "oklch(0.22 0.06 300 / 0.5)", backdropFilter: "blur(12px)" }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white font-black text-lg shadow-lg shrink-0">2</div>
                  <h3 className="text-white font-extrabold text-lg">Your Personalized Demo</h3>
                </div>
                <p className="text-white/70 leading-relaxed">
                  Still on the same call, Jenny will announce that she's switching roles — and now you're the customer. Experience exactly what <em>your</em> customers would hear when they call your business: Jenny, now trained on your business, answering questions and representing your brand perfectly.
                </p>
                <div className="mt-4 flex items-center gap-2 text-purple-300 text-sm font-semibold">
                  <Sparkles size={14} />
                  One call · Two phases · Zero setup needed
                </div>
              </div>
            </div>

            {/* What to expect strip */}
            <div className="rounded-2xl p-6 mb-10 border border-white/10" style={{ background: "oklch(0.20 0.05 290 / 0.5)" }}>
              <p className="text-white/50 text-xs font-bold uppercase tracking-widest mb-4">What to Expect</p>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { icon: Clock, label: "5–10 Minutes", desc: "The entire demo from start to finish" },
                  { icon: Bot, label: "Fully Customized", desc: "Built around your actual business in real time" },
                  { icon: Zap, label: "Instant Amazement", desc: "Most callers can't believe how fast it learns" },
                ].map(({ icon: Icon, label, desc }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-orange-500/20 border border-orange-400/30 flex items-center justify-center shrink-0">
                      <Icon size={15} className="text-orange-400" />
                    </div>
                    <div>
                      <p className="text-white font-bold text-sm">{label}</p>
                      <p className="text-white/50 text-xs">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* The big CTA */}
            <div className="text-center">
              <p className="text-white/60 text-sm mb-4 uppercase tracking-widest font-semibold">Ready? Call Jenny now.</p>
              <a
                href="tel:+19169570997"
                className="inline-flex items-center gap-4 px-10 py-5 rounded-2xl text-white font-black text-2xl shadow-2xl transition-all duration-200 hover:-translate-y-1 hover:shadow-orange-500/40"
                style={{ background: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)", boxShadow: "0 8px 40px oklch(0.65 0.22 42 / 0.45)" }}
              >
                <Phone size={28} />
                (916) 957-0997
              </a>
              <p className="text-white/50 text-sm mt-3 font-semibold">Ask for Jenny — your AI demo assistant</p>
              <p className="text-white/40 text-sm mt-1">
                Free · No commitment · Works on any phone · Available 24/7
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Pricing CTA — Two Paths ── */}
      <section className="py-20 px-4" style={{ background: "linear-gradient(135deg, oklch(0.13 0.05 280) 0%, oklch(0.10 0.04 260) 100%)" }}>
        <div className="max-w-5xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-orange-400/30 bg-orange-500/10 text-orange-300 text-xs font-bold uppercase tracking-wide mb-5">
              Included in Every Plan
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Voice AI Comes Standard —{" "}
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #F97316, #FB923C)" }}>
                Starting at $97/mo
              </span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto text-lg">
              Voice AI is already included in every plan — ready to go from day one. The question is how you want to optimize it for your business: do it yourself with our guided tools, or let our Growth Stack team handle everything for you.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-6">
            {/* DIY Path */}
            <AnimatedSection>
              <div className="relative rounded-2xl border border-white/10 bg-white/5 p-8 flex flex-col h-full hover:border-orange-400/40 hover:bg-white/8 transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #F97316, #EA580C)" }}>
                    <Zap size={20} className="text-white" />
                  </div>
                  <span className="text-orange-300 text-sm font-bold uppercase tracking-wide">Optimize It Yourself</span>
                </div>
                <h3 className="text-2xl font-black text-white mb-3">You're in Control — Starting at $97/mo</h3>
                <p className="text-white/60 mb-6 leading-relaxed flex-1">
                  Your Voice AI is ready the moment you sign up. Use our guided setup tools to train it on your business, customize its responses, and fine-tune its performance — no technical skills required.
                </p>
                <ul className="space-y-2 mb-8">
                  {["Voice AI included in all plans", "Guided optimization tools", "No contracts — cancel anytime", "Full platform access from day one"].map(item => (
                    <li key={item} className="flex items-center gap-2 text-white/70 text-sm">
                      <CheckCircle2 size={15} className="text-orange-400 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/pricing">
                  <Button
                    size="lg"
                    className="w-full text-white font-bold rounded-xl"
                    style={{ background: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)" }}
                  >
                    View Plans &amp; Pricing <ArrowRight size={16} className="ml-2" />
                  </Button>
                </Link>
              </div>
            </AnimatedSection>

            {/* DFY Path */}
            <AnimatedSection>
              <div className="relative rounded-2xl border border-purple-400/30 bg-purple-500/5 p-8 flex flex-col h-full hover:border-purple-400/50 hover:bg-purple-500/10 transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-purple-600">
                    <Sparkles size={20} className="text-white" />
                  </div>
                  <span className="text-purple-300 text-sm font-bold uppercase tracking-wide">Done For You</span>
                </div>
                <h3 className="text-2xl font-black text-white mb-3">We Optimize It For You — Growth Stack</h3>
                <p className="text-white/60 mb-6 leading-relaxed flex-1">
                  Let our team do the heavy lifting. The Growth Stack includes a full done-for-you optimization of your Voice AI — trained on your brand, your services, and your customers — so it performs at the highest level from day one.
                </p>
                <ul className="space-y-2 mb-8">
                  {["Custom optimization for your brand", "Professional onboarding &amp; setup", "Ongoing tuning &amp; refinement", "C-suite strategy from Patrick Smith"].map(item => (
                    <li key={item} className="flex items-center gap-2 text-white/70 text-sm">
                      <CheckCircle2 size={15} className="text-purple-400 shrink-0" />
                      <span dangerouslySetInnerHTML={{ __html: item }} />
                    </li>
                  ))}
                </ul>
                <Link href="/growth-stack">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full font-bold rounded-xl border-purple-400/50 text-purple-200 hover:bg-purple-500/20"
                  >
                    Explore the Growth Stack <ArrowRight size={16} className="ml-2" />
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── ROI Calculator Teaser Button ── */}
      <section className="py-10 px-4 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <AnimatedSection>
            <p className="text-gray-500 text-sm mb-4">Wondering if Voice AI is worth it for your business?</p>
            <a
              href="#roi-calculator"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-white shadow-lg transition-transform hover:scale-105"
              style={{ background: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)" }}
            >
              <Calculator size={18} />
              Calculate Your ROI — See What Missed Calls Are Costing You
              <ChevronRight size={16} />
            </a>
          </AnimatedSection>
        </div>
      </section>

      {/* ── How It Makes a Difference ── */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-14">
            <span className="inline-block bg-purple-50 text-purple-700 text-sm font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">Why Voice AI</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
              Here's How Voice AI Makes a Difference
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Every unanswered call is a missed opportunity. Voice AI eliminates that problem permanently — and does much more than just pick up the phone.
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((item, i) => (
              <AnimatedSection key={item.title}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="p-6 rounded-2xl border border-gray-200 bg-white hover:border-orange-200 hover:shadow-lg transition-all duration-300 group h-full"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center shadow-md mb-4 group-hover:scale-110 transition-transform duration-200`}>
                    <item.icon size={22} className="text-white" />
                  </div>
                  <h3 className="font-extrabold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Capabilities ── */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <span className="inline-block bg-orange-50 text-orange-600 text-sm font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">What It Does</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
              Built to Handle the Full Conversation
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Voice AI doesn't just answer — it acts. Every call becomes a complete, automated workflow that captures, qualifies, and converts.
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {capabilities.map((cap, i) => (
              <motion.div
                key={cap.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex items-start gap-4 p-5 rounded-xl bg-white border border-gray-200 hover:border-orange-200 hover:shadow-sm transition-all duration-200"
              >
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow shrink-0">
                  <cap.icon size={16} className="text-white" />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm mb-0.5">{cap.label}</p>
                  <p className="text-gray-500 text-xs leading-relaxed">{cap.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Use Cases ── */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <span className="inline-block bg-purple-50 text-purple-700 text-sm font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">Use Cases</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
              One Platform, Unlimited Roles
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Build as many Voice AI assistants as your business needs — each one trained for a specific role and purpose.
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 gap-5">
            {useCases.map((uc, i) => (
              <motion.div
                key={uc.role}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 p-6 rounded-2xl border-2 border-gray-100 hover:border-orange-200 bg-white hover:shadow-md transition-all duration-300"
              >
                <div className="text-3xl shrink-0">{uc.icon}</div>
                <div>
                  <h3 className="font-extrabold text-gray-900 mb-1">{uc.role}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{uc.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <AnimatedSection className="mt-8 text-center">
            <p className="text-gray-500 text-sm">
              <span className="font-semibold text-gray-700">And more:</span> HR Department · General Receptionist · FAQ Bot · Booking Division · Collections · Onboarding · and anything else you can imagine.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ── What's Included ── */}
      <section
        className="py-20 px-4"
        style={{ background: "linear-gradient(160deg, oklch(0.18 0.08 300) 0%, oklch(0.14 0.06 280) 100%)" }}
      >
        <div className="max-w-4xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <span className="inline-block border border-orange-400/40 bg-orange-500/10 text-orange-300 text-sm font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
              <Sparkles size={12} className="inline mr-1" />
              What's Included
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
              Everything You Need to Get Started
            </h2>
            <p className="text-white/60 max-w-xl mx-auto">
              Your Voice AI comes fully equipped with the tools to capture, manage, and convert every caller into a customer.
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 gap-3">
            {([
              { text: "Build Unlimited AI Assistants — Sales, Service, Booking, HR, FAQs, and more" },
              { text: "We optimize your first AI assistant using your website and business data", badge: "Growth Stack Only" },
              { text: "Lead Management CRM to track every prospect and client" },
              { text: "Human Transfer Setup — seamlessly hand off calls to your team" },
              { text: "Call Transcription emailed to you after every call" },
              { text: "Custom Data Fields to capture the information that matters most" },
              { text: "Automations & Workflow Builder for intelligent follow-up sequences" },
              { text: "SMS and Email Templates for effortless lead nurturing" },
              { text: "Calendar Integration — book appointments directly from calls" },
              { text: "24/7 Support — talk to our highly trained AI assistants any time" },
            ] as { text: string; badge?: string }[]).map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-200"
              >
                <CheckCircle2 size={16} className="text-orange-400 shrink-0 mt-0.5" />
                <span className="text-white/80 text-sm leading-relaxed flex-1">
                  {item.text}
                  {item.badge && (
                    <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-400/30">
                      {item.badge}
                    </span>
                  )}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ROI Calculator ── */}
      <section id="roi-calculator" className="py-20 px-4" style={{ background: "linear-gradient(160deg, oklch(0.11 0.04 260) 0%, oklch(0.15 0.07 290) 100%)" }}>
        <div className="max-w-3xl mx-auto">
          <AnimatedSection className="text-center mb-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-orange-400/30 bg-orange-500/10 text-orange-300 text-xs font-bold uppercase tracking-wide mb-5">
              <Calculator size={12} /> ROI Calculator
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
              What Are Missed Calls <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #F97316, #FB923C)" }}>Really Costing You?</span>
            </h2>
            <p className="text-white/60 max-w-xl mx-auto">
              Enter two numbers below and see the real dollar impact of unanswered calls — and how quickly your new Voice AI pays for itself.
            </p>
          </AnimatedSection>

          <ROICalculator />
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-50 border border-orange-200 text-orange-600 text-sm font-semibold mb-6">
              <Phone size={14} />
              Your 24/7 AI Receptionist Is Ready
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 leading-tight">
              Stop Losing Leads to{" "}
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #F97316, #EA580C)" }}>
                Voicemail
              </span>
            </h2>
            <p className="text-gray-600 text-lg mb-4 leading-relaxed max-w-xl mx-auto">
              Every missed call is a missed customer. Voice AI ensures that never happens again — answering every call, capturing every lead, and keeping your business moving forward around the clock.
            </p>
            <p className="text-sm text-purple-700 font-600 mb-8">
              Backed by the <a href="/support" className="underline underline-offset-2 hover:text-purple-900">Member Support Stack</a> — guided setup, AI-powered help, and live training so you're up and running fast.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-2">
              <Link href="/pricing" className="group flex items-center gap-2 text-orange-500 font-bold text-base hover:text-orange-600 transition-colors">
                <span className="w-8 h-8 rounded-full flex items-center justify-center bg-orange-100 group-hover:bg-orange-200 transition-colors">
                  <Zap size={15} className="text-orange-500" />
                </span>
                Start for $97/mo — Voice AI included in every plan
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <span className="hidden sm:block text-gray-300 text-lg">|</span>
              <Link href="/growth-stack" className="group flex items-center gap-2 text-purple-600 font-bold text-base hover:text-purple-700 transition-colors">
                <span className="w-8 h-8 rounded-full flex items-center justify-center bg-purple-100 group-hover:bg-purple-200 transition-colors">
                  <Sparkles size={15} className="text-purple-500" />
                </span>
                Want it built for you? Explore the Growth Stack
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
}
