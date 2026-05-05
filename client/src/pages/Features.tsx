import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  MessageSquare, Phone, Globe, Mail, Star, Bot, BarChart3, Smartphone,
  Zap, Users, CreditCard, Calendar, FileText, Image, Video, Search,
  Shield, Settings, ArrowRight, CheckCircle2, TrendingUp, Target, Layers
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const featureCategories = [
  {
    id: "communication",
    icon: MessageSquare,
    title: "Communication & Messaging",
    color: "from-orange-500 to-orange-600",
    bgColor: "bg-orange-50",
    iconColor: "text-orange-500",
    description: "Centralize every customer conversation into one powerful inbox.",
    features: [
      { name: "2-Way Text Messaging", desc: "Have real, two-way SMS conversations with customers directly from the platform." },
      { name: "Consolidated Social Chat", desc: "Manage Facebook Messenger, Instagram DMs, and Google Business Chat in one stream." },
      { name: "Smart Webchat Widget", desc: "Convert website visitors into leads with an intelligent, customizable chat widget." },
      { name: "Text Snippets", desc: "Save time with pre-written replies to your most frequently asked questions." },
      { name: "Ringless Voicemail Drops", desc: "Deliver personalized voicemails directly to customer inboxes without ringing." },
      { name: "Inbound & Outbound Calling", desc: "Make and receive calls directly from the platform with full call tracking." },
      { name: "Mobile App (iOS & Android)", desc: "Manage all conversations and leads from your smartphone, anywhere." },
    ],
  },
  {
    id: "reputation",
    icon: Star,
    title: "Reputation Management",
    color: "from-purple-600 to-purple-700",
    bgColor: "bg-purple-50",
    iconColor: "text-purple-600",
    description: "Build a 5-star reputation that attracts customers automatically.",
    features: [
      { name: "Automated Review Requests", desc: "Automatically ask satisfied customers to leave Google and Facebook reviews." },
      { name: "Review Response Management", desc: "Respond to all reviews from one dashboard to show customers you care." },
      { name: "Reviews AI for SEO", desc: "AI-powered review responses that boost your local search ranking." },
      { name: "Reputation Dashboard", desc: "Monitor your star rating, review volume, and sentiment in real time." },
      { name: "Review Funnel Builder", desc: "Guide happy customers to leave reviews while filtering negative feedback." },
      { name: "Multi-Location Management", desc: "Manage reviews for all your business locations from a single account." },
      { name: "Video Testimonials", desc: "Collect authentic customer video reviews via a shareable link — no app required. Embed them on your website with a branded widget.", isNew: true },
    ],
  },
  {
    id: "ai",
    icon: Bot,
    title: "AI-Powered Tools",
    color: "from-orange-500 to-purple-600",
    bgColor: "bg-gradient-to-br from-orange-50 to-purple-50",
    iconColor: "text-orange-500",
    description: "Deploy a 24/7 AI workforce that handles leads while you sleep.",
    features: [
      { name: "Voice AI Assistant", desc: "AI answers your phone, qualifies leads, and books appointments automatically." },
      { name: "Conversation AI Bot", desc: "Intelligent chatbot that handles inquiries and nurtures leads via text and web chat." },
      { name: "Workflow AI Builder", desc: "Describe your automation in plain English and AI builds the workflow for you." },
      { name: "Funnel AI", desc: "AI-generated sales funnels optimized for your industry and target audience." },
      { name: "Content AI Generator", desc: "Generate compelling marketing copy, social posts, and email content instantly." },
      { name: "Reviews AI", desc: "AI crafts personalized, SEO-optimized responses to every customer review." },
      { name: "AI Sales Bot", desc: "Conversational AI that qualifies leads and moves them through your sales pipeline." },
    ],
  },
  {
    id: "marketing",
    icon: TrendingUp,
    title: "Marketing & Campaigns",
    color: "from-purple-600 to-orange-500",
    bgColor: "bg-purple-50",
    iconColor: "text-purple-600",
    description: "Launch beautiful campaigns that convert leads into loyal customers.",
    features: [
      { name: "Drag-and-Drop Email Builder", desc: "Create stunning email campaigns with a professional, no-code editor." },
      { name: "Email Automation Sequences", desc: "Set up multi-step email nurture campaigns that run on autopilot." },
      { name: "Social Post Wizard", desc: "Plan, create, and schedule social media posts across all your channels." },
      { name: "Social Media Scheduler", desc: "Schedule weeks of content in advance and maintain a consistent presence." },
      { name: "Facebook & Instagram Ads", desc: "Launch and manage paid ad campaigns directly from the platform." },
      { name: "Landing Page Builder", desc: "Build high-converting landing pages with a drag-and-drop editor." },
      { name: "Funnel Builder", desc: "Create complete sales funnels with upsells, downsells, and order bumps." },
      { name: "A/B Testing", desc: "Test different versions of your pages and emails to maximize conversions." },
    ],
  },
  {
    id: "sales",
    icon: Target,
    title: "Sales & CRM",
    color: "from-orange-500 to-orange-600",
    bgColor: "bg-orange-50",
    iconColor: "text-orange-500",
    description: "Manage your entire sales pipeline from first contact to closed deal.",
    features: [
      { name: "Contact Management", desc: "Organize all your leads and customers with rich contact profiles and history." },
      { name: "Pipeline Management", desc: "Create unlimited sales pipelines and track every deal through each stage." },
      { name: "Lead Scoring", desc: "Automatically score and prioritize leads based on their engagement and behavior." },
      { name: "Appointment Booking", desc: "Let customers book appointments directly into your calendar, 24/7." },
      { name: "Text-2-Pay", desc: "Send payment links via text message for instant, frictionless checkout." },
      { name: "Tap-2-Pay", desc: "Accept in-person payments with a tap using NFC technology." },
      { name: "Invoice & Payments", desc: "Create and send professional invoices with online payment processing." },
      { name: "Affiliate Program Manager", desc: "Build and manage a referral network to grow your business through word of mouth." },
    ],
  },
  {
    id: "automation",
    icon: Zap,
    title: "Automation & Workflows",
    color: "from-purple-600 to-purple-700",
    bgColor: "bg-purple-50",
    iconColor: "text-purple-600",
    description: "Automate the repetitive tasks that eat up your time every day.",
    features: [
      { name: "Visual Workflow Builder", desc: "Build complex automations with a drag-and-drop visual editor — no coding required." },
      { name: "Trigger-Based Automation", desc: "Automatically trigger actions based on customer behavior, time, or events." },
      { name: "Lead Nurture Sequences", desc: "Set up multi-channel follow-up sequences that run for days, weeks, or months." },
      { name: "21-Day Nurture Campaign", desc: "Pre-built, proven nurture campaign that converts cold leads into paying customers." },
      { name: "A2P 10DLC Registration", desc: "Ensure your text messages are delivered with proper carrier registration." },
      { name: "Webhook Integrations", desc: "Connect My Biz Suite to thousands of other apps via webhooks and Zapier." },
      { name: "Custom Automation Templates", desc: "Start fast with industry-specific automation templates built by experts." },
    ],
  },
  {
    id: "analytics",
    icon: BarChart3,
    title: "Analytics & Reporting",
    color: "from-orange-500 to-purple-600",
    bgColor: "bg-gradient-to-br from-orange-50 to-purple-50",
    iconColor: "text-orange-500",
    description: "Make data-driven decisions with real-time insights and reporting.",
    features: [
      { name: "Real-Time Dashboard", desc: "See your most important metrics at a glance with a customizable dashboard." },
      { name: "Lead Source Tracking", desc: "Know exactly where every lead comes from to optimize your marketing spend." },
      { name: "Revenue Attribution", desc: "Track which campaigns and channels are generating the most revenue." },
      { name: "Conversation Analytics", desc: "Analyze response times, conversation outcomes, and team performance." },
      { name: "Review Analytics", desc: "Track your reputation score, review velocity, and sentiment over time." },
      { name: "Campaign Performance Reports", desc: "Detailed open rates, click rates, and conversion data for every campaign." },
    ],
  },
  {
    id: "support",
    icon: Shield,
    title: "Support & Onboarding",
    color: "from-purple-600 to-orange-500",
    bgColor: "bg-purple-50",
    iconColor: "text-purple-600",
    description: "You're never alone — our team is here to ensure your success.",
    features: [
      { name: "24/7 AI Assistants", desc: "Talk to our highly trained AI assistants any time — instant answers around the clock." },
      { name: "Knowledge Base", desc: "Access hundreds of tutorials, guides, and how-to articles." },
      { name: "Office Hours", desc: "Join weekly sessions with our team to get your questions answered." },
      { name: "Email Support", desc: "Reach our team by email and get a response during business hours." },
      { name: "Learn Your CRM™ Course", desc: "60+ lessons to help you master every feature of the platform." },
      { name: "Free Business Audit", desc: "Get a personalized audit of your current marketing and tech stack." },
      { name: "Tech Setup Call", desc: "Work with our team to configure your account correctly from day one." },
      { name: "Community Access", desc: "Connect with other My Biz Suite users to share tips and strategies." },
    ],
  },
];

export default function Features() {
  useEffect(() => {
    document.title = "Features | My Biz Suite — 70+ Business Automation Tools";

    let meta = document.querySelector<HTMLMetaElement>("meta[name='description']");
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "Explore 70+ tools in My Biz Suite: AI voice receptionist, reputation management, email marketing, CRM, workflow automation, and more — one platform.";

    let kw = document.querySelector<HTMLMetaElement>("meta[name='keywords']");
    if (!kw) {
      kw = document.createElement("meta");
      kw.name = "keywords";
      document.head.appendChild(kw);
    }
    kw.content =
      "business automation features, AI voice receptionist, CRM tools, reputation management, email marketing, workflow automation, My Biz Suite features";

    return () => {
      document.title = "My Biz Suite";
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-16 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "linear-gradient(oklch(1 0 0 / 0.3) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block bg-white/10 text-white/80 text-sm font-700 px-4 py-1.5 rounded-full mb-5 border border-white/20 uppercase tracking-wide">
              Platform Features
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-900 text-white mb-5">
              Over 70 Tools.{" "}
              <span className="text-gradient-orange">One Platform.</span>
            </h1>
            <p className="text-lg text-white/70 max-w-2xl mx-auto leading-relaxed mb-8">
              Everything your business needs to capture leads, build trust, automate operations, and drive revenue — all included in one subscription.
            </p>
            <Button
              asChild
              size="lg"
              className="text-white font-700 px-8 py-4 rounded-xl shadow-xl"
              style={{ background: "linear-gradient(135deg, oklch(0.70 0.19 42) 0%, oklch(0.55 0.19 42) 100%)" }}
            >
              <a href="https://links.mybizsuite.com/widget/booking/ZAO9vhE9APGcpIUUDXYW" target="_blank" rel="noopener noreferrer">
                Learn More <ArrowRight size={18} className="ml-2" />
              </a>
            </Button>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 60L1440 60L1440 15C1200 50 960 60 720 45C480 30 240 8 0 30L0 60Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Category Nav */}
      <section className="py-6 bg-white border-b border-gray-100 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {featureCategories.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="shrink-0 px-4 py-2 rounded-full text-sm font-700 border border-gray-200 bg-gray-50 text-gray-700 hover:border-purple-400 hover:bg-purple-600 hover:text-white active:bg-purple-700 transition-all duration-150 whitespace-nowrap shadow-sm hover:shadow-md"
              >
                {cat.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Categories */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {featureCategories.map((category, catIndex) => {
            const CatIcon = category.icon;
            return (
              <motion.div
                key={category.id}
                id={category.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6 }}
                className="scroll-mt-32"
              >
                {/* Category Header */}
                <div className="flex items-start gap-4 mb-8">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-md shrink-0`}>
                    <CatIcon size={22} className="text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-800 text-gray-900">{category.title}</h2>
                    <p className="text-gray-500 text-sm mt-1">{category.description}</p>
                  </div>
                </div>

                {/* Features Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {category.features.map((feature, fIndex) => (
                    <motion.div
                      key={feature.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: fIndex * 0.05 }}
                      className={`${
                        (feature as { name: string; desc: string; isNew?: boolean }).isNew
                          ? "bg-gradient-to-br from-purple-50 to-orange-50 border-2 border-purple-300 shadow-md"
                          : `${category.bgColor} border border-transparent hover:border-gray-200`
                      } rounded-xl p-4 transition-all duration-200 relative overflow-hidden`}
                    >
                      {(feature as { name: string; desc: string; isNew?: boolean }).isNew && (
                        <span className="absolute top-2 right-2 bg-gradient-to-r from-orange-500 to-purple-600 text-white text-[10px] font-800 px-2 py-0.5 rounded-full uppercase tracking-wide">
                          New
                        </span>
                      )}
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 size={16} className={`${
                          (feature as { name: string; desc: string; isNew?: boolean }).isNew ? "text-purple-600" : category.iconColor
                        } shrink-0 mt-0.5`} />
                        <div>
                          <h4 className={`font-700 text-sm mb-1 ${
                            (feature as { name: string; desc: string; isNew?: boolean }).isNew ? "text-purple-900" : "text-gray-900"
                          }`}>{feature.name}</h4>
                          <p className="text-gray-500 text-xs leading-relaxed">{feature.desc}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-900 text-gray-900 mb-4">
              Ready to Unlock All 70+ Features?
            </h2>
            <p className="text-gray-500 text-lg mb-3">
              Start with the Starter Plan at $97/mo or explore our Growth and Enterprise options.
            </p>
            <p className="text-sm text-purple-700 font-600 mb-8">
              Every plan includes the <a href="/support" className="underline underline-offset-2 hover:text-purple-900">Member Support Stack</a> — so you're never left to figure it out alone.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="text-white font-700 px-8 rounded-xl"
                style={{ background: "linear-gradient(135deg, oklch(0.70 0.19 42) 0%, oklch(0.55 0.19 42) 100%)" }}
              >
                <a href="https://links.mybizsuite.com/widget/booking/ZAO9vhE9APGcpIUUDXYW" target="_blank" rel="noopener noreferrer">
                  Learn More
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-purple-200 text-purple-700 hover:bg-purple-50 font-700 px-8 rounded-xl">
                <Link href="/pricing">View Pricing Plans</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
