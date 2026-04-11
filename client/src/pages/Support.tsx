import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  BookOpen, MessageSquare, Bot, Wrench, Users, Phone,
  CheckCircle2, Sparkles, Crown, Globe, Clock, Zap,
  ChevronRight, Star, Calendar, Mic
} from "lucide-react";

const BOOKING_URL = "https://api.leadconnectorhq.com/widget/booking/YmHBCNFnKSBPMqPCCEBR";

const launchPadCategories = [
  { label: "Foundational Setup", desc: "Get your account, branding, and core settings configured from day one." },
  { label: "Marketing & Lead Generation", desc: "Build campaigns, landing pages, and lead capture systems that work while you sleep." },
  { label: "Sales & Conversions", desc: "Set up pipelines, automations, and follow-up sequences that close deals." },
  { label: "Website Monetization & E-Commerce", desc: "Launch your online store, payment links, and revenue-generating assets." },
];

const communityEvents = [
  { icon: Calendar, label: "Weekly Training (1 hr)", desc: "Patrick walks through the newest platform updates, tools, tips, and tricks — every week." },
  { icon: MessageSquare, label: "Live Q&A Portion", desc: "The second half of each weekly session is open FAQs — bring your questions." },
  { icon: Mic, label: "Ask Me Anything Events", desc: "Jump on and ask Patrick anything: marketing, lead gen, business growth, or platform how-tos." },
];

export default function Support() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-gray-950 via-purple-950 to-gray-900 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "radial-gradient(circle at 30% 50%, oklch(0.55 0.25 290) 0%, transparent 60%), radial-gradient(circle at 80% 20%, oklch(0.70 0.19 42) 0%, transparent 50%)" }} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-600 bg-orange-500/15 text-orange-400 border border-orange-500/25 mb-6">
              <CheckCircle2 size={13} /> Support & Resources
            </span>
            <h1 className="text-4xl md:text-5xl font-900 text-white mb-5 leading-tight">
              You're Never Alone<br />
              <span className="text-orange-400">in This Platform</span>
            </h1>
            <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
              From day-one setup guides to live weekly training with Patrick, every My Biz Suite member has the resources to succeed — no matter which plan you're on.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pre-Join: Website Chat */}
      <section className="py-16 bg-gray-50 border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shrink-0 shadow-lg shadow-orange-200">
              <MessageSquare size={28} className="text-white" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-700 uppercase tracking-widest text-orange-500 mb-1">Before You Join</p>
              <h2 className="text-2xl font-800 text-gray-900 mb-2">Chat with Our AI Assistants</h2>
              <p className="text-gray-600 leading-relaxed">
                Not a member yet? No problem. The live chat widget on this website connects you with our AI assistants 24/7. Ask anything about the platform, pricing, features, or whether My Biz Suite is right for your business — and get a real answer instantly.
              </p>
            </div>
            <div className="shrink-0">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-600 bg-green-100 text-green-700">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                Available Now
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* All Members */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-600 bg-purple-100 text-purple-700 mb-4">
              <CheckCircle2 size={13} /> Included in Every Plan
            </span>
            <h2 className="text-3xl md:text-4xl font-800 text-gray-900">Support for Every Member</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">From guided setup to AI-powered help, these resources are available to all Starter, Growth Stack, and Enterprise members.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">

            {/* Launch Pad */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center shadow-md shadow-purple-200">
                  <BookOpen size={22} className="text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-800 text-gray-900">Launch Pad</h3>
                  <p className="text-sm text-gray-500">Guided self-setup from day one</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Your personal onboarding hub — a structured, step-by-step guide that walks you through everything you need to get your CRM up and running. Organized into four clear tracks with courses and knowledge articles in each.
              </p>
              <div className="space-y-3">
                {launchPadCategories.map((cat) => (
                  <div key={cat.label} className="flex items-start gap-3">
                    <ChevronRight size={15} className="text-purple-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-700 text-gray-800">{cat.label}</p>
                      <p className="text-xs text-gray-500 leading-relaxed">{cat.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Ask AI */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 relative overflow-hidden"
            >
              <div className="absolute top-4 right-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-700 bg-orange-100 text-orange-600 border border-orange-200">
                  <Zap size={11} /> Coming Soon
                </span>
              </div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-md shadow-orange-200">
                  <Bot size={22} className="text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-800 text-gray-900">Ask AI</h3>
                  <p className="text-sm text-gray-500">24/7 AI assistant inside the platform</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                A brand-new tool from GoHighLevel — launching very soon. Ask AI is a 24/7 conversational assistant built directly into your dashboard. It can help you navigate the platform, troubleshoot issues, and answer general business questions — going beyond the platform just like ChatGPT or Gemini would.
              </p>
              <p className="text-xs text-gray-400 italic">This feature is rolling out to all users within the next few days and will be available automatically in your account.</p>
            </motion.div>

            {/* AI Studios */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-md shadow-blue-200">
                  <Sparkles size={22} className="text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-800 text-gray-900">AI Studios</h3>
                  <p className="text-sm text-gray-500">Build automations by just talking</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                AI Studios lets you build powerful automations simply by describing what you want in plain language. No technical knowledge required — just tell the system what you need and it builds it for you. From follow-up sequences to lead routing, AI Studios turns your ideas into working automations in minutes.
              </p>
            </motion.div>

            {/* Help Widget */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center shadow-md shadow-teal-200">
                  <Wrench size={22} className="text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-800 text-gray-900">Help Widget</h3>
                  <p className="text-sm text-gray-500">Knowledge base + AI chat, always on</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">
                Every member has access to an in-platform help widget with a searchable knowledge base and an AI chat assistant. Find answers to common questions, browse how-to articles, or chat with the AI for step-by-step guidance — all without leaving your dashboard.
              </p>
              <div className="flex items-center gap-2 p-3 rounded-xl bg-purple-50 border border-purple-100">
                <Crown size={15} className="text-purple-600 shrink-0" />
                <p className="text-xs text-purple-700 font-600">
                  Growth Stack members receive Patrick's direct contact number during onboarding for one-on-one guidance.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Community */}
      <section className="py-20 bg-gradient-to-br from-gray-950 via-purple-950 to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15"
          style={{ backgroundImage: "radial-gradient(circle at 70% 50%, oklch(0.55 0.25 290) 0%, transparent 60%)" }} />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-600 bg-purple-500/20 text-purple-300 border border-purple-500/30 mb-4">
              <Users size={13} /> Community Access
            </span>
            <h2 className="text-3xl md:text-4xl font-800 text-white mb-3">The My Biz Suite Community</h2>
            <p className="text-white/55 max-w-xl mx-auto">Live training, expert Q&As, and a network of business owners — all in one place. Free access for everyone; VIP access for paid members.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-10">

            {/* Free Community */}
            <div className="bg-white/8 backdrop-blur-sm rounded-2xl border border-white/12 p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                  <Globe size={20} className="text-white/70" />
                </div>
                <div>
                  <h3 className="text-lg font-800 text-white">Free Community</h3>
                  <p className="text-xs text-white/50">Open to anyone</p>
                </div>
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-5">
                Join the free section of the My Biz Suite community before you even become a member. Connect with other business owners, explore resources, and get a feel for the culture and content Patrick brings every week.
              </p>
              <a
                href="https://community.mybizsuite.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-600 transition-all duration-200"
              >
                Join the Free Community <ChevronRight size={15} />
              </a>
            </div>

            {/* VIP Community */}
            <div className="bg-gradient-to-br from-purple-600/30 to-purple-800/20 backdrop-blur-sm rounded-2xl border border-purple-500/30 p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-purple-500/30 flex items-center justify-center">
                  <Crown size={20} className="text-purple-300" />
                </div>
                <div>
                  <h3 className="text-lg font-800 text-white">VIP Community</h3>
                  <p className="text-xs text-purple-300">Paid members only</p>
                </div>
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-5">
                Paid members unlock the VIP section — a private space with deeper content, priority access to events, and a community of serious business owners who are actively growing with the platform.
              </p>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-white text-sm font-600 transition-all duration-200"
              >
                Become a Member <ChevronRight size={15} />
              </a>
            </div>
          </div>

          {/* Weekly Events */}
          <div className="bg-white/5 rounded-2xl border border-white/10 p-8">
            <h3 className="text-lg font-800 text-white mb-6 text-center">What Happens Inside the Community</h3>
            <div className="grid sm:grid-cols-3 gap-6">
              {communityEvents.map((event) => (
                <div key={event.label} className="flex flex-col items-center text-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center">
                    <event.icon size={18} className="text-orange-400" />
                  </div>
                  <div>
                    <p className="text-sm font-700 text-white mb-1">{event.label}</p>
                    <p className="text-xs text-white/50 leading-relaxed">{event.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center text-white/40 text-xs mt-8">
              Patrick brings 40+ years of business growth experience to every session — covering marketing, lead generation, sales, and everything in between.
            </p>
          </div>
        </div>
      </section>

      {/* Growth Stack Callout */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-purple-50 to-purple-100/50 rounded-2xl border border-purple-200 p-8 md:p-10 flex flex-col md:flex-row items-center gap-8">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center shrink-0 shadow-lg shadow-purple-200">
              <Phone size={24} className="text-white" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
                <Crown size={14} className="text-purple-600" />
                <span className="text-xs font-700 uppercase tracking-widest text-purple-600">Growth Stack Only</span>
              </div>
              <h3 className="text-xl font-800 text-gray-900 mb-2">Direct Access to Patrick</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Growth Stack members receive Patrick's direct contact number during their onboarding session. When you have a question that needs a real answer fast, Patrick can point you in exactly the right direction — no ticket queue, no waiting.
              </p>
            </div>
            <a
              href="/growth-stack"
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-700 hover:bg-purple-600 text-white text-sm font-700 transition-all duration-200 whitespace-nowrap"
            >
              Explore Growth Stack <ChevronRight size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-gray-50 border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Star size={28} className="text-orange-400 mx-auto mb-4" />
          <h2 className="text-2xl md:text-3xl font-800 text-gray-900 mb-3">Ready to Get Started?</h2>
          <p className="text-gray-500 mb-8 leading-relaxed">
            Every plan includes the Launch Pad, community access, and AI-powered support tools. Pick the plan that fits your goals and we'll help you get set up from day one.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/pricing"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-white font-700 text-sm shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5"
              style={{ background: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)" }}
            >
              View Plans & Pricing <ChevronRight size={15} />
            </a>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl border-2 border-gray-200 text-gray-700 font-700 text-sm hover:border-purple-300 hover:text-purple-700 transition-all duration-200"
            >
              Book a Free Consultation
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
