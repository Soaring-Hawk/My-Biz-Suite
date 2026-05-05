import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import {
  MessageSquare, Star, Zap, BarChart3, ArrowRight, CheckCircle2,
  Phone, Globe, Bot, Mail, TrendingUp, Shield, Smartphone, Users,
  ChevronRight, Play, Sparkles, Target, Rocket, Award, BookOpen, ChevronDown, Calendar
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc";

const LOGO_URL = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663082761896/MdwAgqKbQdEbcBVJ.png";

/* ─── Animation Variants ──────────────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

function HomeFaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left bg-white hover:bg-gray-50 transition-colors"
      >
        <span className="font-700 text-gray-900 text-sm pr-4">{q}</span>
        <ChevronDown size={16} className={`text-gray-400 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="px-5 pb-4 bg-white">
          <p className="text-gray-500 text-sm leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

function HomeBlogPreview() {
  const { data } = trpc.blog.list.useQuery({});
  const posts = Array.isArray(data) ? data.slice(0, 3) : [];
  if (posts.length === 0) return null;
  return (
    <section className="py-16 lg:py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="inline-block bg-purple-50 text-purple-700 text-sm font-700 px-4 py-1.5 rounded-full mb-3 uppercase tracking-wide">From the Blog</span>
            <h2 className="text-3xl sm:text-4xl font-900 text-gray-900">Latest Insights</h2>
          </div>
          <Link href="/blog" className="hidden sm:flex items-center gap-1 text-purple-700 font-600 text-sm hover:underline">
            View All Articles <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post: any) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="group block bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300">
              {post.featuredImage && (
                <div className="aspect-video overflow-hidden bg-gray-100">
                  <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
              )}
              <div className="p-5">
                {post.categories?.[0] && (
                  <span className="text-xs font-700 text-orange-500 uppercase tracking-wide mb-2 block">{post.categories[0].label ?? post.categories[0].name}</span>
                )}
                <h3 className="font-800 text-gray-900 text-sm leading-snug mb-2 group-hover:text-purple-700 transition-colors line-clamp-2">{post.title}</h3>
                {post.excerpt && <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">{post.excerpt}</p>}
                <div className="flex items-center gap-1 mt-3 text-gray-400 text-xs">
                  <Calendar size={11} />
                  <span>{new Date(post.publishedAt ?? post.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8 sm:hidden">
          <Link href="/blog" className="text-purple-700 font-600 text-sm hover:underline">View All Articles →</Link>
        </div>
      </div>
    </section>
  );
}

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className={className}>
      {children}
    </motion.div>
  );
}

/* ─── Data ────────────────────────────────────────────────────────────────── */
const growthStackItems = [
  {
    number: "01",
    icon: Bot,
    title: "24/7 AI Voice Receptionist & Lead Capture",
    tagline: "Your business answers every call — automatically",
    description:
      "My Biz Suite's Voice AI Receptionist answers every call, qualifies every lead, and books appointments — 24 hours a day, 7 days a week. Add 2-Way Texting and Consolidated Social Chat, and no inquiry ever falls through the cracks again.",
    features: ["Voice AI Answers Calls 24/7", "Instant Responses to Social Media Post Inquiries", "Smart Webchat Widget", "2-Way Text Messaging"],
    color: "from-orange-500 to-orange-600",
    bgColor: "bg-orange-50",
    iconColor: "text-orange-500",
    borderColor: "border-orange-200",
  },
  {
    number: "02",
    icon: Star,
    title: "Reputation Management & SEO",
    tagline: "Build unshakeable trust online",
    description:
      "Your reputation is your most valuable asset. Automatically request reviews, respond to feedback, and let AI optimize your listings for local SEO — turning happy customers into your most powerful marketing tool.",
    features: ["Automated Review Requests", "Google & Facebook Reviews", "Reviews AI for SEO", "Reputation Dashboard"],
    color: "from-purple-600 to-purple-700",
    bgColor: "bg-purple-50",
    iconColor: "text-purple-600",
    borderColor: "border-purple-200",
  },
  {
    number: "03",
    icon: Bot,
    title: "AI-Powered Automation Suite",
    tagline: "Your 24/7 digital workforce",
    description:
      "Deploy Voice AI and Conversation AI assistants that handle inquiries, qualify leads, and book appointments around the clock. Workflow AI builds the automations that run your business while you focus on growth.",
    features: ["Never Miss a Call or Lead", "Conversation AI Bot", "Workflow AI Builder", "Funnel AI Access"],
    color: "from-orange-500 to-purple-600",
    bgColor: "bg-gradient-to-br from-orange-50 to-purple-50",
    iconColor: "text-orange-500",
    borderColor: "border-orange-200",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Sales & Marketing Toolkit",
    tagline: "Launch campaigns in minutes",
    description:
      "Everything you need to attract, nurture, and close customers. From drag-and-drop email campaigns to Text-2-Pay checkout, the Sales & Marketing Toolkit turns your platform into a complete revenue machine.",
    features: ["Drag-and-Drop Email Builder", "Social Post Wizard - Done For You Social Posts", "Text-2-Pay & Tap-2-Pay", "Content AI Generator"],
    color: "from-purple-600 to-orange-500",
    bgColor: "bg-purple-50",
    iconColor: "text-purple-600",
    borderColor: "border-purple-200",
  },
];

const howItWorksSteps = [
  {
    step: "01",
    icon: Rocket,
    title: "Connect",
    description:
      "Set up your My Biz Suite account in minutes. Connect your phone, email, social media channels, and existing tools. Our onboarding team guides you every step of the way.",
    color: "bg-orange-500",
  },
  {
    step: "02",
    icon: Zap,
    title: "Automate",
    description:
      "Activate your AI assistants, set up automated follow-up sequences, and configure your reputation engine. The platform starts working for you 24/7 from day one.",
    color: "bg-purple-600",
  },
  {
    step: "03",
    icon: TrendingUp,
    title: "Grow",
    description:
      "Watch your leads, reviews, and revenue climb. With real-time dashboards and AI-powered insights, you always know what's working and where to double down.",
    color: "bg-orange-500",
  },
];

const testimonials = [
  {
    name: "Bradley N. Meyer",
    role: "My Biz Suite Client",
    avatar: "BM",
    avatarBg: "bg-orange-100 text-orange-600",
    quote:
      "Thank you Patrick. Honestly, I could not have done the amount of work that you helped me automate for my business. The other things you taught me above and beyond setting up the system were invaluable.",
    stars: 5,
  },
  {
    name: "Michelle Calloway",
    role: "My Biz Suite Client",
    avatar: "MC",
    avatarBg: "bg-purple-100 text-purple-600",
    quote:
      "I have experienced many benefits from using the all-inclusive My Biz Suite from Patrick Smith. My team operates more efficiently while automating and tracking various marketing campaigns.",
    stars: 5,
  },
  {
    name: "Bradley Meyer",
    role: "Transactional Realty",
    avatar: "BM",
    avatarBg: "bg-orange-100 text-orange-600",
    quote:
      "Patrick's My Biz Suite program is making it fast and easy to accomplish everything I need to get my new business running. I spent days looking for a system that could do what My Biz Suite does.",
    stars: 5,
  },
  {
    name: "Jennifer Jourdain",
    role: "My Biz Suite Client",
    avatar: "JJ",
    avatarBg: "bg-purple-100 text-purple-600",
    quote:
      "I was amazed at how helpful and thorough Patrick was in bringing many advertising issues to my attention. He helped me set up many important areas in a short time.",
    stars: 5,
  },
  {
    name: "Precious Fuller",
    role: "My Biz Suite Client",
    avatar: "PF",
    avatarBg: "bg-orange-100 text-orange-600",
    quote:
      "This has been a perfect CRM for me! I have received great customer service and this CRM has everything I need plus more. I love its 24/7 assistance feature! My Biz Suite comes highly recommended...by me!",
    stars: 5,
  },
  {
    name: "Bridget Hahn",
    role: "My Biz Suite Client",
    avatar: "BH",
    avatarBg: "bg-purple-100 text-purple-600",
    quote:
      "Patrick, I wanted to send a big thank you for your help and your creative approach to this site. We're really grateful for your input in setting us up for future growth.",
    stars: 5,
  },
];

const clientLogos = [
  "Mobius Financial Advisors",
  "Tech With Heart Foundation",
  "Transactional Realty",
  "C L James Consulting",
  "Revealio",
  "My Plan 4 Retirement",
  "Clear Accent Speech Therapy",
  "Broomfield Med Spa",
  "Complements For Health",
  "ComplyDQ",
  "Living the Good Life",
  "EU-Tech Automotive",
  "Scalable Growth Solutions",
  "Advisors Edge",
];

const keyFeatures = [
  { icon: Bot, title: "Voice AI Assistant", desc: "AI answers calls, qualifies leads, and books appointments 24/7." },
  { icon: MessageSquare, title: "Conversation AI Bot", desc: "Instant, intelligent responses to every inquiry." },
  { icon: MessageSquare, title: "2-Way Text Messaging", desc: "Have real conversations with customers via SMS from one inbox." },
  { icon: Star, title: "Review Automation", desc: "Automatically request and manage Google & Facebook reviews." },
  { icon: Globe, title: "Smart Webchat Widget", desc: "Convert website visitors into leads with intelligent chat." },
  { icon: Mail, title: "Email Marketing", desc: "Beautiful drag-and-drop campaigns with AI-generated copy." },
  { icon: Smartphone, title: "Mobile App", desc: "Run your entire business from your pocket, anywhere." },
  { icon: BarChart3, title: "Analytics Dashboard", desc: "Real-time insights into leads, revenue, and performance." },
];

/* ─── Component ───────────────────────────────────────────────────────────── */
export default function Home() {
  useEffect(() => {
    // SEO: page title
    document.title = "My Biz Suite | AI Business Automation Platform";

    // SEO: meta description
    let meta = document.querySelector<HTMLMetaElement>("meta[name='description']");
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "My Biz Suite gives your business a 24/7 AI voice receptionist, automated follow-up, and reputation management — starting at $97/month.";

    // SEO: keywords
    let kw = document.querySelector<HTMLMetaElement>("meta[name='keywords']");
    if (!kw) {
      kw = document.createElement("meta");
      kw.name = "keywords";
      document.head.appendChild(kw);
    }
    kw.content =
      "AI voice receptionist, business automation, CRM, reputation management, lead capture, GoHighLevel, My Biz Suite, AI tools for small business";

    return () => {
      document.title = "My Biz Suite";
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-hero pt-20">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-20"
            style={{ background: "radial-gradient(circle, oklch(0.70 0.19 42) 0%, transparent 70%)" }} />
          <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full opacity-15"
            style={{ background: "radial-gradient(circle, oklch(0.55 0.18 300) 0%, transparent 70%)" }} />
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: "linear-gradient(oklch(1 0 0 / 0.3) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.3) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Copy */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" as const }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
                <Sparkles size={14} className="text-orange-400" />
                <span className="text-white/90 text-sm font-500">Your 24/7 AI Voice Receptionist — Plus Every Tool to Capture, Convert, and Scale.</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-900 text-white leading-[1.1] mb-6">
                Your 24/7 AI Voice Receptionist —{" "}
                <span className="text-gradient-orange">Capture, Convert &amp; Scale.</span>
              </h1>

              <p className="text-lg sm:text-xl text-white/75 leading-relaxed mb-8 max-w-xl">
                My Biz Suite answers every call, captures every lead, and runs your business around the clock — starting at $97/month. No contracts. No duct tape.
              </p>

              {/* Key proof points */}
              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                {["No contracts", "Guided onboarding", "24/7 support"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-white/80 text-sm">
                    <CheckCircle2 size={16} className="text-orange-400 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="text-white font-700 px-8 py-4 rounded-xl text-base shadow-xl hover:shadow-2xl transition-all duration-200 hover:-translate-y-1"
                  style={{ background: "linear-gradient(135deg, oklch(0.70 0.19 42) 0%, oklch(0.55 0.19 42) 100%)" }}
                >
                  <a href="https://links.mybizsuite.com/widget/booking/ZAO9vhE9APGcpIUUDXYW" target="_blank" rel="noopener noreferrer">
                    Book a Free Demo <ArrowRight size={18} className="ml-2" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white/30 text-white bg-white/10 hover:bg-white/20 font-600 px-8 py-4 rounded-xl text-base backdrop-blur-sm"
                >
                  <Link href="/pricing">
                    View Pricing
                  </Link>
                </Button>
              </div>

              {/* Trust microcopy + hero testimonial */}
              <div className="mt-5 space-y-3">
                <p className="text-white/50 text-sm">
                  Trusted by 70+ businesses nationwide · 4.9★ average rating · No contracts
                </p>
                <blockquote className="border-l-2 border-orange-400/60 pl-4">
                  <p className="text-white/70 text-sm italic leading-relaxed">
                    "I spent days looking for a system that could do what My Biz Suite does."
                  </p>
                  <cite className="text-white/45 text-xs not-italic mt-1 block">— Bradley Meyer, Transactional Realty</cite>
                </blockquote>
              </div>

              {/* Social proof mini */}
              <div className="flex items-center gap-4 mt-8">
                <div className="flex -space-x-2">
                  {["SM", "JO", "MG", "TH"].map((initials, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full border-2 border-purple-900 flex items-center justify-center text-xs font-700 text-white"
                      style={{ background: i % 2 === 0 ? "oklch(0.70 0.19 42)" : "oklch(0.55 0.18 300)" }}
                    >
                      {initials}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} className="fill-orange-400 text-orange-400" />
                    ))}
                  </div>
                  <p className="text-white/60 text-xs mt-0.5">Trusted by local businesses nationwide</p>
                </div>
              </div>
            </motion.div>

            {/* Right: Visual */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" as const }}
              className="relative hidden lg:block"
            >
              {/* Dashboard mockup */}
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6 shadow-2xl">
                  {/* Mock header */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-yellow-400" />
                      <div className="w-3 h-3 rounded-full bg-green-400" />
                    </div>
                    <div className="text-white/60 text-xs font-500">My Biz Suite Dashboard</div>
                  </div>
                  {/* Stats row */}
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {[
                      { label: "New Leads", value: "47", change: "+23%", color: "text-orange-400" },
                      { label: "Reviews", value: "4.9★", change: "+0.4", color: "text-yellow-400" },
                      { label: "Revenue", value: "$12.4k", change: "+18%", color: "text-green-400" },
                    ].map((stat) => (
                      <div key={stat.label} className="bg-white/10 rounded-xl p-3">
                        <div className={`text-lg font-800 ${stat.color}`}>{stat.value}</div>
                        <div className="text-white/50 text-xs">{stat.label}</div>
                        <div className="text-green-400 text-xs font-600">{stat.change}</div>
                      </div>
                    ))}
                  </div>
                  {/* Conversation list mock */}
                  <div className="space-y-2">
                    {[
                      { name: "John D.", msg: "Thanks for the quick reply!", time: "2m", unread: true },
                      { name: "Sarah K.", msg: "Can we schedule a call?", time: "15m", unread: true },
                      { name: "Mike R.", msg: "Invoice received, thanks!", time: "1h", unread: false },
                    ].map((conv) => (
                      <div key={conv.name} className="flex items-center gap-3 bg-white/8 rounded-lg p-3">
                        <div className="w-8 h-8 rounded-full bg-orange-500/30 flex items-center justify-center text-orange-300 text-xs font-700 shrink-0">
                          {conv.name[0]}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="text-white text-xs font-600">{conv.name}</span>
                            <span className="text-white/40 text-xs">{conv.time}</span>
                          </div>
                          <p className="text-white/50 text-xs truncate">{conv.msg}</p>
                        </div>
                        {conv.unread && <div className="w-2 h-2 rounded-full bg-orange-400 shrink-0" />}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating badges */}
                <motion.div
                  animate={{ y: [-6, 6, -6] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" as const }}
                  className="absolute -top-4 -right-4 bg-white rounded-xl shadow-xl p-3 flex items-center gap-2"
                >
                  <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center">
                    <Phone size={16} className="text-orange-500" />
                  </div>
                  <div>
                    <div className="text-xs font-700 text-gray-800">Missed Call!</div>
                    <div className="text-xs text-green-500 font-600">Text sent ✓</div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [6, -6, 6] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" as const }}
                  className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl p-3 flex items-center gap-2"
                >
                  <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
                    <Star size={16} className="text-purple-600" />
                  </div>
                  <div>
                    <div className="text-xs font-700 text-gray-800">New Review!</div>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => <Star key={i} size={10} className="fill-yellow-400 text-yellow-400" />)}
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 80L1440 80L1440 20C1200 70 960 80 720 60C480 40 240 10 0 40L0 80Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ── TRUST BAR ────────────────────────────────────────────────────── */}
      <section className="py-10 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-400 font-500 mb-6 uppercase tracking-widest">Trusted by businesses across the country</p>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
            {clientLogos.map((name) => (
              <div key={name} className="text-gray-300 font-700 text-sm tracking-wide hover:text-gray-500 transition-colors">
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GROWTH STACK ─────────────────────────────────────────────────── */}
      <section id="offer" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <motion.div variants={fadeUp}>
              <span className="inline-block bg-purple-50 text-purple-700 text-sm font-700 px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
                
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-900 text-gray-900 mb-4">
                Four Pillars. One Platform.{" "}
                <span className="text-gradient-brand">Unlimited Growth.</span>
              </h2>
              <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
                Everything your business needs to capture leads, build trust, automate operations, and drive revenue — working together seamlessly.
              </p>
            </motion.div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {growthStackItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`group relative rounded-2xl border ${item.borderColor} ${item.bgColor} p-7 lg:p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden`}
                >
                  {/* Number watermark */}
                  <div className="absolute top-4 right-6 text-7xl font-900 text-black/5 select-none leading-none">
                    {item.number}
                  </div>

                  <div className="relative">
                    {/* Icon */}
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} mb-4 shadow-md`}>
                      <Icon size={22} className="text-white" />
                    </div>

                    {/* Tagline */}
                    <p className={`text-xs font-700 uppercase tracking-widest mb-2 ${item.iconColor}`}>{item.tagline}</p>

                    {/* Title */}
                    <h3 className="text-xl font-800 text-gray-900 mb-3">{item.title}</h3>

                    {/* Description */}
                    <p className="text-gray-600 text-sm leading-relaxed mb-5">{item.description}</p>

                    {/* Features */}
                    <ul className="space-y-2">
                      {item.features.map((feature, i) => (
                        <li key={`${feature}-${i}`} className="flex items-center gap-2 text-sm text-gray-700">
                          <CheckCircle2 size={15} className={item.iconColor} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Button
              asChild
              size="lg"
              className="text-white font-700 px-10 py-4 rounded-xl text-base shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-1"
              style={{ background: "linear-gradient(135deg, oklch(0.38 0.19 300) 0%, oklch(0.28 0.17 300) 100%)" }}
            >
              <Link href="/growth-stack">
                Learn About the Full Growth Stack <ArrowRight size={18} className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────────── */}
      <section id="how-it-works" className="py-20 lg:py-28 bg-gradient-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <motion.div variants={fadeUp}>
              <span className="inline-block bg-orange-50 text-orange-600 text-sm font-700 px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
                How It Works
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-900 text-gray-900 mb-4">
                Up and Running in{" "}
                <span className="text-gradient-brand">Three Simple Steps</span>
              </h2>
              <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                From sign-up to fully automated revenue — most businesses are live within a single business day.
              </p>
            </motion.div>
          </AnimatedSection>

          <div className="relative">
            {/* Connector line */}
            <div className="hidden lg:block absolute top-16 left-1/2 -translate-x-1/2 w-2/3 h-0.5 bg-gradient-to-r from-orange-200 via-purple-300 to-orange-200" />

            <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
              {howItWorksSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.6, delay: index * 0.15 }}
                    className="text-center relative"
                  >
                    {/* Step circle */}
                    <div className="relative inline-flex mb-6">
                      <div className={`w-16 h-16 rounded-2xl ${step.color} flex items-center justify-center shadow-lg`}>
                        <Icon size={28} className="text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center text-xs font-800 text-gray-500">
                        {index + 1}
                      </div>
                    </div>

                    <h3 className="text-2xl font-800 text-gray-900 mb-3">{step.title}</h3>
                    <p className="text-gray-500 leading-relaxed text-sm">{step.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-14"
          >
            <p className="text-gray-500 mb-4 text-sm">Ready to see it in action?</p>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-purple-200 text-purple-700 hover:bg-purple-50 font-700 px-8 py-3 rounded-xl"
            >
              <a href="https://links.mybizsuite.com/widget/booking/ZAO9vhE9APGcpIUUDXYW" target="_blank" rel="noopener noreferrer">
                Learn More <ChevronRight size={16} className="ml-1" />
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ── SOCIAL PROOF ─────────────────────────────────────────────────── */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-14">
            <motion.div variants={fadeUp}>
              <span className="inline-block bg-purple-50 text-purple-700 text-sm font-700 px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
                Real Results
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-900 text-gray-900 mb-4">
                Businesses That{" "}
                <span className="text-gradient-brand">Chose to Grow</span>
              </h2>
              <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                Hear directly from business owners who replaced their fragmented software stack with My Biz Suite.
              </p>
            </motion.div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, index) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} size={14} className="fill-orange-400 text-orange-400" />
                  ))}
                </div>
                {/* Quote */}
                <p className="text-gray-700 text-sm leading-relaxed mb-5 italic">"{t.quote}"</p>
                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${t.avatarBg} flex items-center justify-center text-sm font-700`}>
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-700 text-gray-900">{t.name}</div>
                    <div className="text-xs text-gray-400">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-14 rounded-2xl p-8 lg:p-10 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center"
            style={{ background: "linear-gradient(135deg, oklch(0.20 0.12 300) 0%, oklch(0.14 0.08 300) 100%)" }}
          >
            {[
              { value: "70+", label: "Platform Tools" },
              { value: "$2M+", label: "Revenue Recovered" },
              { value: "4.9★", label: "Average Rating" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl lg:text-4xl font-900 text-gradient-orange mb-1">{stat.value}</div>
                <div className="text-white/60 text-sm font-500">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Google Reviews Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8 flex justify-center"
          >
            <a
              href="https://www.google.com/search?q=my+biz+suite"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white border border-gray-200 rounded-full px-5 py-2.5 shadow-sm hover:shadow-md transition-shadow duration-200 group"
            >
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-sm font-600 text-gray-800">4.9</span>
              <span className="text-sm text-gray-500">— Verified by</span>
              <span className="text-sm font-700 text-gray-700 group-hover:text-orange-500 transition-colors">Google Reviews</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURES OVERVIEW ────────────────────────────────────────────── */}
      <section className="py-20 lg:py-28 bg-gradient-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-14">
            <motion.div variants={fadeUp}>
              <span className="inline-block bg-orange-50 text-orange-600 text-sm font-700 px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
                Platform Features
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-900 text-gray-900 mb-4">
                Everything You Need,{" "}
                <span className="text-gradient-brand">Nothing You Don't</span>
              </h2>
              <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                Over 70 tools built specifically for small and medium businesses — all included in one subscription.
              </p>
            </motion.div>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {keyFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: index * 0.07 }}
                  className="bg-white rounded-xl border border-gray-100 p-5 hover:border-purple-200 hover:shadow-md transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-purple-50 group-hover:bg-purple-100 flex items-center justify-center mb-3 transition-colors">
                    <Icon size={20} className="text-purple-600" />
                  </div>
                  <h4 className="font-700 text-gray-900 text-sm mb-1.5">{feature.title}</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">{feature.desc}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-purple-200 text-purple-700 hover:bg-purple-50 font-700 px-8 rounded-xl"
            >
              <Link href="/features">
                View All 70+ Features <ArrowRight size={16} className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── MEMBER SUPPORT STACK ───────────────────────────────────────── */}
      <section className="py-16 lg:py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <div className="flex-1 text-center lg:text-left">
              <span className="inline-block bg-purple-50 text-purple-700 text-sm font-700 px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
                Member Support Stack
              </span>
              <h2 className="text-3xl sm:text-4xl font-900 text-gray-900 mb-4">
                You're Never Left to Figure It Out Alone
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-6 max-w-xl">
                Every My Biz Suite member gets a full <strong className="text-gray-800">Member Support Stack</strong> — a layered system of guided setup, AI-powered help, live community training, and direct access to Patrick — so you always have a clear path forward.
              </p>
              <Link href="/support">
                <Button size="lg" variant="outline" className="border-purple-200 text-purple-700 hover:bg-purple-50 font-700 px-8 rounded-xl">
                  Explore the Member Support Stack <ArrowRight size={16} className="ml-2" />
                </Button>
              </Link>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-4 w-full max-w-md">
              {[
                { icon: BookOpen, label: "Launch Pad", desc: "Step-by-step guided setup from day one" },
                { icon: Bot, label: "Ask AI", desc: "24/7 AI assistant inside your dashboard" },
                { icon: Users, label: "Community", desc: "Weekly live training with Patrick" },
                { icon: Phone, label: "Direct Access", desc: "Growth Stack members get Patrick's direct line" },
              ].map(({ icon: Icon, label, desc }) => (
                <div key={label} className="bg-gray-50 rounded-xl border border-gray-100 p-4 hover:border-purple-200 hover:shadow-sm transition-all duration-200">
                  <div className="w-9 h-9 rounded-lg bg-purple-100 flex items-center justify-center mb-3">
                    <Icon size={18} className="text-purple-600" />
                  </div>
                  <p className="text-sm font-700 text-gray-900 mb-1">{label}</p>
                  <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <section className="py-16 lg:py-20 bg-gradient-section">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is My Biz Suite?", "acceptedAnswer": { "@type": "Answer", "text": "My Biz Suite is an all-in-one business platform that includes a Voice AI receptionist, Conversation AI, reputation management, email marketing, sales funnels, and 70+ tools — all in one subscription starting at $97/month." } },
            { "@type": "Question", "name": "How much does My Biz Suite cost?", "acceptedAnswer": { "@type": "Answer", "text": "Plans start at $97/month for the Starter plan. The Growth Stack is $397/month and includes done-for-you AI setup. Enterprise is $1,497/month with a one-time setup fee. Annual plans save you 2 months." } },
            { "@type": "Question", "name": "Is there a contract?", "acceptedAnswer": { "@type": "Answer", "text": "No contracts, ever. All plans are month-to-month and you can cancel at any time." } },
            { "@type": "Question", "name": "What kind of support do I get?", "acceptedAnswer": { "@type": "Answer", "text": "Every member gets the full Member Support Stack: the Launch Pad guided setup, Ask AI (coming soon), AI Studios, a Help Widget with knowledge base and AI chat, and access to the community with weekly live training with Patrick. Growth Stack members also get Patrick's direct contact number." } },
          ]
        }) }} />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block bg-orange-50 text-orange-600 text-sm font-700 px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">Common Questions</span>
            <h2 className="text-3xl sm:text-4xl font-900 text-gray-900">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {[
              { q: "What is My Biz Suite?", a: "My Biz Suite is an all-in-one business platform that includes a Voice AI receptionist, Conversation AI, reputation management, email marketing, sales funnels, and 70+ tools — all in one subscription starting at $97/month." },
              { q: "How much does My Biz Suite cost?", a: "Plans start at $97/month for the Starter plan. The Growth Stack is $397/month and includes done-for-you AI setup. Enterprise is $1,497/month with a one-time setup fee. Annual plans save you 2 months." },
              { q: "Is there a contract?", a: "No contracts, ever. All plans are month-to-month and you can cancel at any time." },
              { q: "What kind of support do I get?", a: "Every member gets the full Member Support Stack: the Launch Pad guided setup, Ask AI (coming soon), AI Studios, a Help Widget with knowledge base and AI chat, and access to the community with weekly live training with Patrick. Growth Stack members also get Patrick's direct contact number during onboarding." },
            ].map(({ q, a }, i) => (
              <HomeFaqItem key={i} q={q} a={a} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/pricing#faq" className="text-purple-700 font-600 text-sm hover:underline">See all FAQs on the Pricing page →</Link>
          </div>
        </div>
      </section>

      {/* ── FROM THE BLOG ─────────────────────────────────────────────────── */}
      <HomeBlogPreview />

      {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-3xl overflow-hidden"
            style={{ background: "linear-gradient(135deg, oklch(0.20 0.12 300) 0%, oklch(0.14 0.08 300) 60%, oklch(0.10 0.04 264) 100%)" }}
          >
            {/* Decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 opacity-10"
              style={{ background: "radial-gradient(circle, oklch(0.70 0.19 42) 0%, transparent 70%)" }} />
            <div className="absolute bottom-0 left-0 w-64 h-64 opacity-10"
              style={{ background: "radial-gradient(circle, oklch(0.55 0.18 300) 0%, transparent 70%)" }} />

            <div className="relative px-8 py-16 lg:px-16 lg:py-20 text-center">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6">
                <Award size={14} className="text-orange-400" />
                <span className="text-white/80 text-sm font-500">40 Years of Marketing Experience Behind Every Plan</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-900 text-white mb-5 max-w-3xl mx-auto">
                Ready to Stop Losing Revenue to{" "}
                <span className="text-gradient-orange">Missed Opportunities?</span>
              </h2>

              <p className="text-white/65 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
                Replace your fragmented software stack with one powerful platform. No contracts. No complexity. Just results.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  asChild
                  size="lg"
                  className="text-white font-700 px-10 py-4 rounded-xl text-base shadow-xl hover:shadow-2xl transition-all duration-200 hover:-translate-y-1"
                  style={{ background: "linear-gradient(135deg, oklch(0.70 0.19 42) 0%, oklch(0.55 0.19 42) 100%)" }}
                >
                  <a href="https://links.mybizsuite.com/widget/booking/ZAO9vhE9APGcpIUUDXYW" target="_blank" rel="noopener noreferrer">
                    Learn More <ArrowRight size={18} className="ml-2" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white/30 text-white bg-white/10 hover:bg-white/20 font-600 px-10 py-4 rounded-xl text-base"
                >
                  <Link href="/pricing">
                    See Pricing Plans
                  </Link>
                </Button>
              </div>

              <p className="text-white/40 text-sm mt-6">
                Starter plan from $97/mo · No setup fees · Cancel anytime
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
