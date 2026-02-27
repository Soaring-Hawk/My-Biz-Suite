import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  MessageSquare, CheckCircle2, ArrowRight, Bot, Clock, Zap,
  Instagram, Facebook, Smartphone, Globe, Users, RefreshCw,
  Calendar, GitBranch, BarChart2, Sparkles, ChevronRight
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

const channels = [
  { icon: Smartphone, label: "SMS / Text", color: "from-green-500 to-green-600" },
  { icon: Facebook, label: "Facebook", color: "from-blue-600 to-blue-700" },
  { icon: Instagram, label: "Instagram", color: "from-pink-500 to-purple-600" },
  { icon: Globe, label: "Live Chat", color: "from-orange-500 to-orange-600" },
];

const benefits = [
  {
    icon: Users,
    title: "Multi-Bot Support",
    desc: "Deploy multiple specialized bots simultaneously — each trained for a specific purpose. One bot handles sales inquiries, another manages support, and another books appointments, all running in parallel.",
    gradient: "from-orange-500 to-orange-600",
  },
  {
    icon: MessageSquare,
    title: "Primary Inbound Bot",
    desc: "Designate one primary bot to manage all inbound messages that aren't initiated within automations. Every new conversation gets an immediate, intelligent response — no lead falls through the cracks.",
    gradient: "from-purple-600 to-purple-700",
  },
  {
    icon: GitBranch,
    title: "Automated Workflow Integration",
    desc: "Additional bots respond within your automated workflows, enabling context-specific interactions triggered by actions like form fills, purchases, or appointment requests.",
    gradient: "from-orange-500 to-purple-600",
  },
  {
    icon: Globe,
    title: "True Multi-Channel Support",
    desc: "Your AI converses across SMS, Facebook Messenger, Instagram DMs, and live website chat — all from one unified platform. Meet your customers wherever they already are.",
    gradient: "from-purple-600 to-orange-500",
  },
  {
    icon: RefreshCw,
    title: "Real-Time Testing & Refinement",
    desc: "Use the built-in chat window to test your bot, provide feedback, and make immediate adjustments during setup. You see exactly what your customers experience before it goes live.",
    gradient: "from-orange-500 to-orange-600",
  },
  {
    icon: Calendar,
    title: "Appointment Booking Actions",
    desc: "Automate your entire scheduling workflow — send booking links, transfer to a specialized booking bot, and trigger follow-up workflows automatically after every appointment is set.",
    gradient: "from-purple-600 to-purple-700",
  },
];

const useCases = [
  {
    emoji: "💬",
    title: "Lead Qualification",
    desc: "Automatically qualify inbound leads by asking the right questions, scoring responses, and routing hot prospects directly to your sales team.",
  },
  {
    emoji: "📅",
    title: "Appointment Scheduling",
    desc: "Let prospects book, reschedule, and confirm appointments through a natural conversation — no human involvement needed.",
  },
  {
    emoji: "🎧",
    title: "Customer Support",
    desc: "Handle FAQs, order status, troubleshooting, and common support requests instantly, 24/7 across every channel.",
  },
  {
    emoji: "🔁",
    title: "Re-Engagement Campaigns",
    desc: "Automatically reach out to dormant leads and past customers via SMS or social DM with personalized, conversational messages.",
  },
  {
    emoji: "📣",
    title: "Social Media Responses",
    desc: "Instantly reply to Facebook and Instagram DMs and comments with intelligent, on-brand responses that keep conversations moving.",
  },
  {
    emoji: "🤝",
    title: "Onboarding & Follow-Up",
    desc: "Guide new clients through onboarding steps, send reminders, collect information, and check in — all through automated conversation flows.",
  },
];

const whatsIncluded = [
  "Multi-bot architecture — deploy specialized bots for any role",
  "Primary inbound bot to handle all new conversations automatically",
  "Workflow-triggered bots for automated, context-aware responses",
  "SMS, Facebook, Instagram, and live chat channel support",
  "Real-time bot testing and feedback interface",
  "Appointment booking actions with calendar integration",
  "Lead Management CRM to track every prospect and client",
  "Custom automated reply workflows for any scenario",
  "Custom data fields to capture the information that matters",
  "Automations & Workflow Builder for intelligent follow-up sequences",
  "SMS and Email Templates for effortless lead nurturing",
  "24/7 Support — knowledge base, AI chat, office hours, and email",
];

// Simulated conversation for the hero visual
const demoMessages = [
  { side: "user", channel: "Instagram DM", msg: "Hey! I saw your post about the med spa. Do you do facials?" },
  { side: "ai", msg: "Hi! Yes, we offer a full range of facial treatments. Are you looking for something specific — anti-aging, hydration, or acne treatment?" },
  { side: "user", channel: "Instagram DM", msg: "Anti-aging! How much and when can I come in?" },
  { side: "ai", msg: "Our signature anti-aging facial is amazing! I can check availability for you right now. What days work best — weekdays or weekends?" },
  { side: "user", channel: "Instagram DM", msg: "Weekends work best for me" },
  { side: "ai", msg: "Perfect! I have Saturday at 10 AM or 2 PM available this week. Which would you prefer? I can book it for you right here! 🗓️" },
];

export default function ConversationAI() {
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
          <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full opacity-20 blur-3xl" style={{ background: "radial-gradient(circle, oklch(0.65 0.22 42) 0%, transparent 70%)" }} />
          <div className="absolute bottom-1/4 left-1/4 w-72 h-72 rounded-full opacity-15 blur-3xl" style={{ background: "radial-gradient(circle, oklch(0.50 0.22 300) 0%, transparent 70%)" }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left: Copy */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-400/40 bg-orange-500/10 text-orange-300 text-sm font-semibold mb-6">
                <MessageSquare size={14} />
                AI Tools — Conversation AI
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-5 leading-tight">
                Every Conversation.{" "}
                <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #F97316, #FB923C)" }}>
                  Every Channel.
                </span>{" "}
                Handled Automatically.
              </h1>

              <p className="text-xl text-white/70 mb-4 leading-relaxed">
                Your AI Staff converses with clients, prospects, and team members across SMS, Facebook, Instagram, and live chat — all at the same time, 24/7, without missing a single lead.
              </p>
              <p className="text-white/60 mb-8 leading-relaxed">
                Conversation AI is an advanced communication system that automates customer interactions using intelligent, AI-powered bots — smarter, more flexible, and more efficient than any human team could manage alone.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button
                  size="lg"
                  className="text-white font-bold px-8 py-4 rounded-xl text-base shadow-xl hover:shadow-2xl transition-all duration-200 hover:-translate-y-1"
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
                  className="border-white/30 text-white hover:bg-white/10 font-bold px-8 py-4 rounded-xl text-base"
                  asChild
                >
                  <Link href="/contact">Talk to Our Team</Link>
                </Button>
              </div>

              {/* Channel pills */}
              <div className="flex flex-wrap gap-3">
                {channels.map((ch) => (
                  <div
                    key={ch.label}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/80 text-sm font-semibold"
                  >
                    <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${ch.color} flex items-center justify-center`}>
                      <ch.icon size={11} className="text-white" />
                    </div>
                    {ch.label}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: Simulated multi-channel chat */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl" style={{ background: "oklch(0.22 0.06 300 / 0.6)", backdropFilter: "blur(12px)" }}>
                {/* Header */}
                <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow">
                    <Bot size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">Conversation AI</p>
                    <p className="text-white/50 text-xs">Active across 4 channels</p>
                  </div>
                  <div className="ml-auto flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-green-400 text-xs font-semibold">Live</span>
                  </div>
                </div>

                {/* Channel tabs */}
                <div className="flex gap-1 px-4 pt-3">
                  {channels.map((ch, i) => (
                    <div
                      key={ch.label}
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${i === 1 ? "bg-blue-500/20 text-blue-300 border border-blue-500/30" : "text-white/40"}`}
                    >
                      <ch.icon size={10} />
                      {ch.label}
                    </div>
                  ))}
                </div>

                {/* Messages */}
                <div className="p-4 space-y-2.5">
                  {demoMessages.map((m, i) => (
                    <div key={i} className={`flex ${m.side === "ai" ? "justify-start" : "justify-end"}`}>
                      <div className={`max-w-xs px-3 py-2 rounded-xl text-xs leading-relaxed ${m.side === "ai" ? "bg-orange-500/20 text-orange-200 border border-orange-500/20" : "bg-blue-500/20 text-blue-200 border border-blue-500/20"}`}>
                        {m.side === "ai" && <span className="block text-orange-400 font-bold text-xs mb-0.5">Conversation AI</span>}
                        {m.side === "user" && m.channel && <span className="block text-blue-400 font-bold text-xs mb-0.5">📱 {m.channel}</span>}
                        {m.msg}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer stat */}
                <div className="mx-4 mb-4 flex items-center gap-2 p-3 rounded-xl bg-green-500/10 border border-green-500/20">
                  <CheckCircle2 size={14} className="text-green-400 shrink-0" />
                  <p className="text-green-300 text-xs font-semibold">Appointment booked · CRM updated · Follow-up workflow triggered</p>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-purple-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                4 Channels Active
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Video Section ── */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection className="text-center mb-10">
            <span className="inline-block bg-orange-50 text-orange-600 text-sm font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">See It In Action</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
              Watch Conversation AI in Action
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              See how your AI Staff handles real conversations across multiple channels simultaneously — qualifying leads, booking appointments, and keeping every prospect engaged.
            </p>
          </AnimatedSection>

          {/* ── VIDEO EMBED AREA ── */}
          {/*
            TO EMBED YOUR VIDEO:
            Replace the placeholder div below with your video iframe.

            YouTube example:
            <iframe
              src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
              title="Conversation AI Demo"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />

            Vimeo example:
            <iframe
              src="https://player.vimeo.com/video/YOUR_VIDEO_ID"
              title="Conversation AI Demo"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          */}
          <AnimatedSection>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-gray-900" style={{ aspectRatio: "16/9" }}>
              {/* VIDEO EMBED PLACEHOLDER — Replace this div with your iframe */}
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-purple-950 to-gray-900">
                <div className="w-20 h-20 rounded-full bg-orange-500/20 border-2 border-orange-400/40 flex items-center justify-center mb-4">
                  <div className="w-0 h-0 border-t-[14px] border-t-transparent border-b-[14px] border-b-transparent border-l-[24px] border-l-orange-400 ml-2" />
                </div>
                <p className="text-white/70 font-semibold text-lg mb-2">Video Coming Soon</p>
                <p className="text-white/40 text-sm text-center max-w-xs">
                  Replace this placeholder with your Conversation AI demo video embed code.
                </p>
              </div>
              {/* END PLACEHOLDER */}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── How It Makes a Difference ── */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-14">
            <span className="inline-block bg-purple-50 text-purple-700 text-sm font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">Why Conversation AI</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
              Here's How Conversation AI Makes a Difference
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Today's customers communicate across a dozen different channels. Conversation AI meets them everywhere — instantly, intelligently, and in your brand's voice.
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((item, i) => (
              <motion.div
                key={item.title}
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
            ))}
          </div>
        </div>
      </section>

      {/* ── Channels Visual ── */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <span className="inline-block bg-orange-50 text-orange-600 text-sm font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">Omnichannel</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
              One AI. Every Channel Your Customers Use.
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Stop asking customers to contact you a certain way. Conversation AI meets them exactly where they already are — and responds instantly, every time.
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Smartphone, label: "SMS / Text Message", desc: "Reach customers directly on their phones with conversational text messages that feel personal, not automated.", color: "from-green-500 to-green-600", bg: "bg-green-50", border: "border-green-200" },
              { icon: Facebook, label: "Facebook Messenger", desc: "Respond to every Facebook DM and comment instantly — qualify leads and book appointments without lifting a finger.", color: "from-blue-600 to-blue-700", bg: "bg-blue-50", border: "border-blue-200" },
              { icon: Instagram, label: "Instagram DMs", desc: "Turn Instagram followers into booked clients by automatically responding to DMs and story replies with intelligent conversation.", color: "from-pink-500 to-purple-600", bg: "bg-pink-50", border: "border-pink-200" },
              { icon: Globe, label: "Website Live Chat", desc: "Engage every website visitor in real time with a live chat bot that qualifies, books, and converts — 24/7.", color: "from-orange-500 to-orange-600", bg: "bg-orange-50", border: "border-orange-200" },
            ].map((ch, i) => (
              <motion.div
                key={ch.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-6 rounded-2xl border-2 ${ch.border} ${ch.bg} hover:shadow-md transition-all duration-300`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${ch.color} flex items-center justify-center shadow-md mb-4`}>
                  <ch.icon size={22} className="text-white" />
                </div>
                <h3 className="font-extrabold text-gray-900 mb-2 text-sm">{ch.label}</h3>
                <p className="text-gray-600 text-xs leading-relaxed">{ch.desc}</p>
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
              Conversation AI Works Across Your Entire Business
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              From first contact to long-term retention, Conversation AI handles every stage of the customer journey automatically.
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {useCases.map((uc, i) => (
              <motion.div
                key={uc.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-4 p-6 rounded-2xl border-2 border-gray-100 hover:border-orange-200 bg-white hover:shadow-md transition-all duration-300"
              >
                <div className="text-3xl shrink-0">{uc.emoji}</div>
                <div>
                  <h3 className="font-extrabold text-gray-900 mb-1 text-sm">{uc.title}</h3>
                  <p className="text-gray-600 text-xs leading-relaxed">{uc.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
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
              Everything You Need to Automate Every Conversation
            </h2>
            <p className="text-white/60 max-w-xl mx-auto">
              Conversation AI comes fully equipped with the tools to engage, qualify, and convert every lead across every channel — automatically.
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 gap-3">
            {whatsIncluded.map((item, i) => (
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
              <MessageSquare size={14} />
              Your AI Staff Is Ready to Start Conversations
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 leading-tight">
              Stop Letting Leads{" "}
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #F97316, #EA580C)" }}>
                Go Cold
              </span>
            </h2>
            <p className="text-gray-600 text-lg mb-10 leading-relaxed max-w-xl mx-auto">
              Every unanswered message is a missed opportunity. Conversation AI ensures every lead gets an immediate, intelligent response — across every channel, around the clock.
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
