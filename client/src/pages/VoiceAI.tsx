import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Phone, CheckCircle2, ArrowRight, Mic, Clock, Shield,
  MessageSquare, Users, Zap, Star, PhoneCall, Bot,
  PhoneForwarded, FileText, Bell, Sparkles, ChevronRight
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

export default function VoiceAI() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ── Hero ── */}
      <section
        className="relative pt-32 pb-24 px-4 overflow-hidden"
        style={{ background: "linear-gradient(160deg, oklch(0.18 0.08 300) 0%, oklch(0.12 0.06 280) 50%, oklch(0.22 0.10 25) 100%)" }}
      >
        {/* Background glows */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-80 h-80 rounded-full opacity-20 blur-3xl" style={{ background: "radial-gradient(circle, oklch(0.65 0.22 42) 0%, transparent 70%)" }} />
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full opacity-15 blur-3xl" style={{ background: "radial-gradient(circle, oklch(0.50 0.22 300) 0%, transparent 70%)" }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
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

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-5 leading-tight">
                Your Business{" "}
                <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #F97316, #FB923C)" }}>
                  Never Misses
                </span>{" "}
                a Call Again
              </h1>

              <p className="text-xl text-white/70 mb-4 leading-relaxed">
                Meet your new 24/7 AI receptionist — a Voice AI Staff Member that answers every call instantly, professionally, and in your brand's voice.
              </p>
              <p className="text-white/60 mb-8 leading-relaxed">
                Imagine a customer calls at 6 PM when your team has gone home. Do they leave a voicemail and wait, or do they hang up and call your competitor? With Voice AI, that question disappears. Every call is answered. Every lead is captured. Every caller feels valued.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button
                  size="lg"
                  className="text-white font-bold px-8 py-4 rounded-xl text-base shadow-xl hover:shadow-2xl transition-all duration-200 hover:-translate-y-1"
                  style={{ background: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)" }}
                  asChild
                >
                  <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                    Try a Demo of an Ai Assistant <ArrowRight size={18} className="ml-2" />
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 font-bold px-8 py-4 rounded-xl text-base"
                  asChild
                >
                  <Link href="/contact">Talk to Our Team</Link>
                </Button>
              </div>

              {/* Trust signals */}
              <div className="flex flex-wrap gap-4">
                {["Answers calls 24/7", "Built around your brand", "No contracts"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-white/70 text-sm">
                    <CheckCircle2 size={15} className="text-orange-400 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: Visual card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl" style={{ background: "oklch(0.22 0.06 300 / 0.6)", backdropFilter: "blur(12px)" }}>
                {/* Fake phone UI */}
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg">
                      <Phone size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="text-white font-bold text-sm">Incoming Call</p>
                      <p className="text-white/50 text-xs">+1 (916) 963-9292 · My Biz Suite</p>
                    </div>
                    <div className="ml-auto">
                      <span className="text-xs bg-green-500/20 text-green-400 border border-green-500/30 px-2 py-1 rounded-full font-semibold">Answered</span>
                    </div>
                  </div>

                  <div className="space-y-3 mb-5">
                    {[
                      { side: "ai", msg: "Thank you for calling Broomfield Med Spa! I'm your virtual assistant. How can I help you today?" },
                      { side: "caller", msg: "Hi, I'd like to book a facial appointment for next Tuesday." },
                      { side: "ai", msg: "Absolutely! I have Tuesday at 2 PM or 4 PM available. Which works best for you?" },
                      { side: "caller", msg: "2 PM works great!" },
                      { side: "ai", msg: "Perfect! I've booked you for Tuesday at 2 PM. You'll receive a confirmation text shortly. Is there anything else I can help with?" },
                    ].map((m, i) => (
                      <div key={i} className={`flex ${m.side === "ai" ? "justify-start" : "justify-end"}`}>
                        <div className={`max-w-xs px-3 py-2 rounded-xl text-xs leading-relaxed ${m.side === "ai" ? "bg-orange-500/20 text-orange-200 border border-orange-500/20" : "bg-white/10 text-white/80"}`}>
                          {m.side === "ai" && <span className="block text-orange-400 font-bold text-xs mb-0.5">Voice AI</span>}
                          {m.msg}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 p-3 rounded-xl bg-green-500/10 border border-green-500/20">
                    <CheckCircle2 size={14} className="text-green-400 shrink-0" />
                    <p className="text-green-300 text-xs font-semibold">Appointment booked · CRM updated · Confirmation text sent</p>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                Live 24/7
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── EXPLAINER VIDEO ── */}
      <AnimatedSection className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block bg-orange-50 text-orange-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
              Why Voice AI?
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
              Every Call Answered.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-purple-600">Every Time.</span>
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              See how Voice AI answers calls, books appointments, and captures leads 24/7 — in your brand's voice, without a single human on the line.
            </p>
          </div>
          <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl bg-black">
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
        </div>
      </AnimatedSection>

      {/* ── LIVE DEMO — Primary CTA ── */}
      <section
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
            {[
              "Build Unlimited AI Assistants — Sales, Service, Booking, HR, FAQs, and more",
              "We build your first AI assistant using your website and business data",
              "Lead Management CRM to track every prospect and client",
              "Human Transfer Setup — seamlessly hand off calls to your team",
              "Call Transcription emailed to you after every call",
              "Custom Data Fields to capture the information that matters most",
              "Automations & Workflow Builder for intelligent follow-up sequences",
              "SMS and Email Templates for effortless lead nurturing",
              "Calendar Integration — book appointments directly from calls",
              "24/7 Support — talk to our highly trained AI assistants any time",
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-200"
              >
                <CheckCircle2 size={16} className="text-orange-400 shrink-0 mt-0.5" />
                <span className="text-white/80 text-sm leading-relaxed">{item}</span>
              </motion.div>
            ))}
          </div>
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
            <p className="text-gray-600 text-lg mb-10 leading-relaxed max-w-xl mx-auto">
              Every missed call is a missed customer. Voice AI ensures that never happens again — answering every call, capturing every lead, and keeping your business moving forward around the clock.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="text-white font-bold px-10 py-4 rounded-xl text-base shadow-xl hover:shadow-2xl transition-all duration-200 hover:-translate-y-1"
                style={{ background: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)" }}
                asChild
              >
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                  Learn More <ArrowRight size={18} className="ml-2" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-gray-300 text-gray-700 hover:bg-gray-50 font-bold px-10 py-4 rounded-xl text-base"
                asChild
              >
                <Link href="/contact">Talk to Our Team</Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
}
