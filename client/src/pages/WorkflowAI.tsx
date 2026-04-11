import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  Zap, CheckCircle2, ArrowRight, GitBranch, Clock, Shield,
  MessageSquare, Users, Star, Bot, Sparkles, ChevronRight,
  AlertTriangle, TrendingUp, PhoneCall, ThumbsUp, FileText,
  Settings, Search, Lightbulb, Play, BarChart3, Mail
} from "lucide-react";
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

export default function WorkflowAI() {
  const pains = [
    {
      icon: GitBranch,
      title: "The Blank Canvas Problem",
      desc: "You know you need to automate, but staring at a blank workflow builder full of If/Else branches and Wait steps feels like reading a foreign language. Most business owners give up before they start.",
      color: "text-orange-500",
      bg: "bg-orange-50",
    },
    {
      icon: AlertTriangle,
      title: "The Duct-Tape Tech Stack",
      desc: "You spend thousands stitching together separate tools, only for your automations to break silently at 2 AM. Every tool is a new subscription, a new login, and a new point of failure.",
      color: "text-red-500",
      bg: "bg-red-50",
    },
    {
      icon: TrendingUp,
      title: "Revenue Leaking Every Day",
      desc: "Every missed call or delayed follow-up costs you a $1,000+ client. Research shows responding within the first minute increases conversions by 391%. Manual follow-ups simply can't compete.",
      color: "text-purple-500",
      bg: "bg-purple-50",
    },
  ];

  const coreFeatures = [
    {
      icon: MessageSquare,
      title: "Conversational Workflow Builder",
      desc: "Type what you want in plain English — \"When someone fills out my form, send a welcome email, wait two days, then text them if they haven't replied\" — and the AI builds the entire multi-step automation instantly. No coding, no drag-and-drop complexity.",
    },
    {
      icon: Settings,
      title: "Point-and-Edit Precision",
      desc: "For complex workflows, visually select specific actions and type a natural instruction like \"Change all these to SMS messages.\" The AI updates only the selected steps instantly, leaving the rest of your workflow untouched.",
    },
    {
      icon: Search,
      title: "On-Demand Workflow Explainer",
      desc: "Inherited a complex automation you didn't build? Ask the AI to \"Describe this workflow\" and it breaks down the entire logic in plain English — step by step, condition by condition — so you always know exactly what's running.",
    },
    {
      icon: AlertTriangle,
      title: "Proactive Error Troubleshooting",
      desc: "The AI automatically flags broken integrations or missing fields before they cause problems. A single \"Resolve through AI\" button gives you step-by-step instructions to fix any issue — no guesswork, no support tickets.",
    },
    {
      icon: Lightbulb,
      title: "Contextual AI Guidance",
      desc: "Every trigger and action panel includes a built-in AI guide that explains what the step does, its constraints, and provides real-world use cases. It's like having an automation expert looking over your shoulder at all times.",
    },
  ];

  const brainFeatures = [
    {
      icon: Bot,
      title: "AI Decision Maker",
      desc: "Tell the AI in plain English: \"If a lead has high engagement, route them to the Hot Lead path.\" No complex coding or rule trees required — the AI builds the conditional logic for you.",
    },
    {
      icon: ThumbsUp,
      title: "AI Intent Detection",
      desc: "The system reads incoming replies and categorizes them as positive or negative. Positive replies automatically get a booking link; negative replies are flagged and routed for follow-up.",
    },
    {
      icon: FileText,
      title: "AI Summarize",
      desc: "Condenses massive client intake forms into quick, concise summaries and pins them directly to the contact record — so your team sees the most important information at a glance, every time.",
    },
    {
      icon: Sparkles,
      title: "AI Email & Content Generation",
      desc: "Drafts highly personalized emails on the fly based on dynamic contact data — name, industry, behavior, and history — so every message feels individually crafted, even at scale.",
    },
    {
      icon: GitBranch,
      title: "Custom Logic Builder",
      desc: "Need advanced conditional logic? Describe it in plain English and the AI writes the underlying code for you. Complex business rules become simple sentences.",
    },
  ];

  const useCases = [
    {
      icon: PhoneCall,
      title: "Never Miss a Lead Again",
      desc: "If you miss a call, the system instantly texts: \"Sorry we missed you! How can we help?\" The AI detects the reply intent and automatically books an appointment — even at midnight.",
      stat: "391% higher conversion",
      statLabel: "when responding in under 1 minute",
    },
    {
      icon: Users,
      title: "Intelligent Lead Routing",
      desc: "A lead submits a form. The AI enriches the data, scores their intent, texts the lead, and pings your sales rep — all in under 60 seconds. No manual handoffs, no dropped balls.",
      stat: "60 seconds",
      statLabel: "from form submit to sales rep notified",
    },
    {
      icon: Star,
      title: "Smart Reputation Management",
      desc: "A customer replies to a check-in text. If positive, the workflow automatically sends a Google Review link. If negative, it creates an internal support ticket. Your reputation grows on autopilot.",
      stat: "3× more reviews",
      statLabel: "with automated follow-up sequences",
    },
  ];

  const testimonials = [
    {
      quote: "Thank you Patrick. Honestly, I could not have done the amount of work that you helped me automate for my business. The other things you taught me above and beyond setting up the system were invaluable.",
      name: "Bradley N. Meyer",
      role: "My Biz Suite Client",
      stars: 5,
    },
    {
      quote: "I have experienced many benefits from using the all-inclusive My Biz Suite from Patrick Smith. My team operates more efficiently while automating and tracking various marketing campaigns.",
      name: "Michelle Calloway",
      role: "My Biz Suite Client",
      stars: 5,
    },
    {
      quote: "Patrick's My Biz Suite program is making it fast and easy to accomplish everything I need to get my new business running. I spent days looking for a system that could do what My Biz Suite does.",
      name: "Bradley Meyer",
      role: "Transactional Realty",
      stars: 5,
    },
  ];

  const faqs = [
    {
      q: "Do I need to be a programmer?",
      a: "Absolutely not. If you can type a sentence in plain English, you can build complex automations. The AI translates your plain-language instructions into fully functional workflow logic — no coding knowledge required.",
    },
    {
      q: "Will my automated messages sound robotic?",
      a: "No. AI Intent Detection and dynamic contact variables allow for hyper-personalized, context-aware responses at scale. Every message is tailored to the individual recipient based on their behavior and history.",
    },
    {
      q: "What if the AI builds something wrong?",
      a: "You are always the pilot. The AI builds the framework — saving you 90% of the time — but you can review, edit, and test every single step before publishing. Nothing goes live without your approval.",
    },
    {
      q: "Is my data secure?",
      a: "Yes. Sensitive information is never used to train public AI models, and robust audit logs track every workflow change so you always have a complete record of what ran, when, and why.",
    },
    {
      q: "How long does it take to set up my first workflow?",
      a: "Most business owners have their first automation running within the same day. Our onboarding team walks you through your first workflow build, and the AI handles the heavy lifting from there.",
    },
  ];

  const included = [
    "Plain-English Workflow Builder",
    "AI Intent Detection & Routing",
    "AI Summarize for CRM Records",
    "Proactive Error Detection & Fix",
    "Point-and-Edit Workflow Editing",
    "On-Demand Workflow Explainer",
    "AI Email & Content Generation",
    "Custom Logic Builder",
    "Contextual AI Guidance Panel",
    "Multi-Step Sequence Builder",
    "Trigger Library (50+ triggers)",
    "Action Library (100+ actions)",
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* HERO */}
      <section className="relative bg-gradient-to-br from-[#1a0533] via-[#2d0a5e] to-[#1a0533] pt-28 pb-20 overflow-hidden">
        {/* Background orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-300 text-sm font-semibold px-4 py-1.5 rounded-full mb-6 border border-orange-500/30">
                <Zap className="w-4 h-4" />
                AI Tools — Workflow AI
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
                Double Your Booked Calls —{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-300">
                  Without Hiring More Staff
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-purple-200 max-w-3xl mx-auto mb-8 leading-relaxed">
                Your 24/7 digital workforce, built in plain English. Describe what you want to automate, and Workflow AI builds the entire multi-step system in seconds — no coding, no complexity, no duct tape.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 text-base rounded-full shadow-lg shadow-orange-500/30">
                  Book Your Automation Strategy Call <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </a>
              <Link href="/growth-stack">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-4 text-base rounded-full">
                  See the Full Growth Stack
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto"
          >
            {[
              { stat: "391%", label: "Higher conversion in <1 min" },
              { stat: "90%", label: "Time saved building workflows" },
              { stat: "24/7", label: "Automated follow-up coverage" },
              { stat: "60s", label: "Lead-to-rep notification time" },
            ].map((s) => (
              <div key={s.label} className="text-center bg-white/5 border border-white/10 rounded-2xl p-5">
                <div className="text-2xl font-black text-orange-400 mb-1">{s.stat}</div>
                <div className="text-xs text-purple-300 leading-tight">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* EXPLAINER VIDEO */}
      <AnimatedSection className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block bg-purple-50 text-purple-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
              Why Workflow AI?
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
              End Busywork. Start{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-purple-600">Growing.</span>
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              See why small business owners are calling Workflow AI the most powerful tool they never knew they needed.
            </p>
          </div>
          <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl bg-black">
            <video
              className="w-full h-auto"
              controls
              playsInline
              preload="metadata"
              poster=""
            >
              <source
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663082761896/bCQmYZAZoFJJDBdCQv7LiE/WorkflowAIIntroduction_b6e08b23.mp4"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </AnimatedSection>

      {/* REAL-WORLD RESULTS */}
      <AnimatedSection className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block bg-orange-50 text-orange-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
              Real-World Results
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
              What Happens When You Stop Doing{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-purple-600">Everything Manually</span>
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Small and mid-sized businesses using Workflow AI report dramatic shifts in how their teams spend time — and how fast revenue grows.
            </p>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-14">
            {[
              { stat: "20+", label: "Hours saved per week", icon: Clock, color: "text-orange-500", bg: "bg-orange-50" },
              { stat: "3×", label: "Faster lead follow-up", icon: Zap, color: "text-purple-600", bg: "bg-purple-50" },
              { stat: "90%", label: "Reduction in manual tasks", icon: CheckCircle2, color: "text-green-600", bg: "bg-green-50" },
              { stat: "24/7", label: "Business runs without you", icon: BarChart3, color: "text-blue-600", bg: "bg-blue-50" },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
                <div className={`w-12 h-12 ${s.bg} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                  <s.icon className={`w-6 h-6 ${s.color}`} />
                </div>
                <div className="text-3xl font-black text-gray-900 mb-1">{s.stat}</div>
                <div className="text-sm text-gray-500 leading-tight">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Use Case Result Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                industry: "Home Services",
                icon: "🏠",
                before: "Manually calling back missed calls, losing jobs to faster competitors",
                after: "Every missed call triggers an instant text. Estimates booked automatically. Revenue up.",
                result: "40% more booked jobs",
              },
              {
                industry: "Med Spa & Wellness",
                icon: "💆",
                before: "Staff spending hours on appointment reminders and rescheduling no-shows",
                after: "Automated reminder sequences and rebooking flows handle it all — zero staff time",
                result: "65% fewer no-shows",
              },
              {
                industry: "Financial Services",
                icon: "📊",
                before: "Leads going cold because follow-up was inconsistent and manual",
                after: "Multi-touch nurture sequences run automatically from first contact to booked call",
                result: "2× more qualified appointments",
              },
            ].map((c) => (
              <div key={c.industry} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                <div className="text-3xl mb-4">{c.icon}</div>
                <div className="text-xs font-bold text-purple-600 uppercase tracking-widest mb-3">{c.industry}</div>
                <div className="mb-4">
                  <p className="text-xs text-gray-400 font-semibold uppercase mb-1">Before</p>
                  <p className="text-sm text-gray-600">{c.before}</p>
                </div>
                <div className="mb-5">
                  <p className="text-xs text-gray-400 font-semibold uppercase mb-1">After Workflow AI</p>
                  <p className="text-sm text-gray-700">{c.after}</p>
                </div>
                <div className="inline-block bg-gradient-to-r from-orange-500 to-purple-600 text-white text-xs font-bold px-4 py-2 rounded-full">
                  {c.result}
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* PAIN AGITATION */}
      <AnimatedSection className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block bg-red-50 text-red-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
              Sound Familiar?
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
              Why Most Businesses Are Stuck in{" "}
              <span className="text-red-500">Manual Mode</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              You know automation is the answer. But the tools feel overwhelming, the tech stack is fragile, and every delayed follow-up costs you real revenue.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {pains.map((p) => (
              <div key={p.title} className={`${p.bg} rounded-2xl p-8 border border-gray-100`}>
                <div className={`w-12 h-12 rounded-xl ${p.bg} flex items-center justify-center mb-5 border border-gray-200`}>
                  <p.icon className={`w-6 h-6 ${p.color}`} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{p.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* SOLUTION INTRO — Plain English Demo */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-purple-50 to-orange-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block bg-purple-100 text-purple-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
                The Solution
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-6 leading-tight">
                Your AI Business Operating System — Built in Plain English
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Workflow AI is an orchestration layer that decentralizes technical expertise. You act as the pilot; the AI acts as the architect, analyst, and quality-control team — all in one.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Simply describe what you want in plain English. The AI parses your intent and builds the entire multi-step automation sequence instantly — complete with triggers, wait steps, conditions, and actions.
              </p>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                <Button className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-full">
                  See It in Action <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </a>
            </div>

            {/* Plain English → Workflow mockup */}
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
              {/* Input bar */}
              <div className="bg-gray-50 border-b border-gray-100 p-5">
                <p className="text-xs text-gray-400 mb-2 font-medium uppercase tracking-wide">You type in plain English:</p>
                <div className="bg-white border border-orange-200 rounded-xl p-4 text-sm text-gray-700 italic leading-relaxed shadow-sm">
                  "When someone fills out my contact form, send a welcome email immediately, wait 2 days, then send a text if they haven't replied, and notify my sales rep in Slack."
                </div>
              </div>
              {/* Output workflow */}
              <div className="p-5">
                <p className="text-xs text-gray-400 mb-4 font-medium uppercase tracking-wide">Workflow AI builds instantly:</p>
                <div className="space-y-2">
                  {[
                    { icon: Zap, label: "Trigger: Form Submitted", color: "bg-orange-100 text-orange-600", badge: "Trigger" },
                    { icon: Mail, label: "Send Welcome Email", color: "bg-blue-100 text-blue-600", badge: "Action" },
                    { icon: Clock, label: "Wait 2 Days", color: "bg-gray-100 text-gray-600", badge: "Wait" },
                    { icon: GitBranch, label: "Check: Did they reply?", color: "bg-purple-100 text-purple-600", badge: "Condition" },
                    { icon: MessageSquare, label: "Send Follow-Up Text", color: "bg-green-100 text-green-600", badge: "Action" },
                    { icon: Users, label: "Notify Sales Rep in Slack", color: "bg-yellow-100 text-yellow-700", badge: "Action" },
                  ].map((step, i) => (
                    <div key={step.label} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
                      <div className={`w-8 h-8 rounded-lg ${step.color} flex items-center justify-center flex-shrink-0`}>
                        <step.icon className="w-4 h-4" />
                      </div>
                      <span className="text-sm text-gray-700 font-medium flex-1">{step.label}</span>
                      <span className="text-xs bg-white border border-gray-200 text-gray-500 px-2 py-0.5 rounded-full">{step.badge}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-2 text-green-600 text-sm font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  Workflow built in 4 seconds
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* CORE FEATURES */}
      <AnimatedSection className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block bg-orange-50 text-orange-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
              Core Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
              Five Ways Workflow AI{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-purple-600">
                Saves You Hours Every Week
              </span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Every feature is designed to eliminate the technical barriers between you and a fully automated business.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreFeatures.map((f, i) => (
              <div
                key={f.title}
                className={`bg-gray-50 border border-gray-100 rounded-2xl p-7 hover:shadow-lg hover:border-orange-200 transition-all duration-300 group ${i === 4 ? "md:col-span-2 lg:col-span-1" : ""}`}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-purple-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{f.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* THE BRAIN — Premium AI Actions */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-[#1a0533] via-[#2d0a5e] to-[#1a0533]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block bg-orange-500/20 text-orange-300 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 border border-orange-500/30 uppercase tracking-wide">
              The Intelligence Layer
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              Automations That{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-300">
                Think and Adapt
              </span>{" "}
              in Real Time
            </h2>
            <p className="text-purple-300 max-w-2xl mx-auto">
              Beyond basic triggers and actions — these AI capabilities make your workflows genuinely intelligent, responding to context rather than just conditions.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {brainFeatures.map((f) => (
              <div key={f.title} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all">
                <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center mb-4 border border-orange-500/30">
                  <f.icon className="w-5 h-5 text-orange-400" />
                </div>
                <h3 className="text-base font-bold text-white mb-2">{f.title}</h3>
                <p className="text-purple-300 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* USE CASES */}
      <AnimatedSection className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block bg-purple-50 text-purple-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
              Real-World Results
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
              Three Workflows That Pay for Themselves
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              These are the most common automations My Biz Suite clients build in their first week — and the results speak for themselves.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {useCases.map((u) => (
              <div key={u.title} className="bg-gradient-to-br from-purple-50 to-orange-50 rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-all">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-purple-600 flex items-center justify-center mb-5">
                  <u.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{u.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">{u.desc}</p>
                <div className="bg-white rounded-xl p-4 border border-gray-100">
                  <div className="text-2xl font-black text-orange-500">{u.stat}</div>
                  <div className="text-xs text-gray-500 mt-1">{u.statLabel}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* TESTIMONIALS */}
      <AnimatedSection className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block bg-yellow-50 text-yellow-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
              What Our Clients Say
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
              Real Businesses. Real Results.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-all">
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-6 italic">"{t.quote}"</p>
                <div>
                  <div className="font-bold text-gray-900 text-sm">{t.name}</div>
                  <div className="text-gray-400 text-xs">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-400 text-xs mt-6">* Testimonials are representative client results. Individual outcomes vary.</p>
        </div>
      </AnimatedSection>

      {/* WHAT'S INCLUDED */}
      <AnimatedSection className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block bg-green-50 text-green-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
              Everything Included
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
              Your Complete Workflow AI Toolkit
            </h2>
            <p className="text-gray-500">
              Every capability you need to automate your entire business — all in one platform.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl border border-gray-100 shadow-lg p-8">
            <div className="grid sm:grid-cols-2 gap-4">
              {included.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700 text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-gray-200 text-center">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-10 py-4 rounded-full shadow-lg shadow-orange-500/30">
                  Book Your Strategy Call <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* FAQ */}
      <AnimatedSection className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block bg-purple-50 text-purple-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
              Common Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
              Everything You Need to Know
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-white rounded-2xl border border-gray-100 p-7 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-3 flex items-start gap-3">
                  <ChevronRight className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                  {faq.q}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed pl-8">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* FINAL CTA */}
      <AnimatedSection className="py-24 bg-gradient-to-br from-[#1a0533] via-[#2d0a5e] to-[#1a0533]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-300 text-sm font-semibold px-4 py-2 rounded-full mb-6 border border-orange-500/30">
            <BarChart3 className="w-4 h-4" />
            Reclaim 20+ Hours Every Week
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
            Ready to Build Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-300">
              Automated Business Engine?
            </span>
          </h2>
          <p className="text-purple-200 text-lg mb-4 max-w-2xl mx-auto leading-relaxed">
            Join hundreds of small business owners who have replaced manual follow-ups, broken tech stacks, and missed leads with a single, intelligent automation platform.
          </p>
          <p className="text-purple-300/60 text-sm mb-8">
            Every member is backed by the <a href="/support" className="text-purple-200 underline underline-offset-2 hover:text-white">Member Support Stack</a> — guided setup, AI-powered help, and weekly live training with Patrick.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-10 py-4 text-base rounded-full shadow-xl shadow-orange-500/30">
                Book Your Strategy Call <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </a>
            <Link href="/ai-tools/voice-ai">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-4 text-base rounded-full">
                Explore Voice AI <ChevronRight className="ml-1 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </AnimatedSection>

      <Footer />
    </div>
  );
}
