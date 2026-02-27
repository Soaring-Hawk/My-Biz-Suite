import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  Star,
  Shield,
  Zap,
  Users,
  MessageSquare,
  BarChart3,
  QrCode,
  Globe,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Clock,
  DollarSign,
  Building2,
  Heart,
  Wrench,
  RefreshCw,
  Eye,
  ThumbsUp,
  ThumbsDown,
  Minus,
} from "lucide-react";

const BOOKING_URL = "https://links.mybizsuite.com/widget/booking/ZAO9vhE9APGcpIUUDXYW";

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const coreFeatures = [
  {
    icon: BarChart3,
    title: "Real-Time Monitoring & Sentiment Analysis",
    description:
      "The AI continuously watches your Google and Facebook listings around the clock. The moment a review is posted, it instantly analyzes the text, tone, and even emojis to classify sentiment as positive, neutral, or negative — so the right response is always ready.",
    color: "orange",
  },
  {
    icon: MessageSquare,
    title: "Tone-Matched, Human-Like Responses",
    description:
      "A glowing 5-star review gets a warm, grateful reply that reinforces the specific product or service mentioned. A frustrated 1-star complaint receives a calm, professional, solution-focused response that de-escalates without sounding defensive. Every reply feels personal.",
    color: "purple",
  },
  {
    icon: Users,
    title: "Custom AI Personalities & Round-Robin",
    description:
      "Create specialized AI Agents — friendly, professional, empathetic — and place them on a Round-Robin rotation. Different personalities alternate automatically, ensuring your public profile sounds varied and organic rather than templated and robotic.",
    color: "orange",
  },
  {
    icon: RefreshCw,
    title: "Auto-Pilot & Suggestive Mode",
    description:
      "Choose how much control you want. Auto-Pilot mode responds to reviews instantly and autonomously. Suggestive mode drafts a response and holds it for your approval — ideal for healthcare, legal, or any industry requiring compliance oversight before publishing.",
    color: "purple",
  },
  {
    icon: QrCode,
    title: "Review Generation via QR Codes & SMS",
    description:
      "Don't just respond to reviews — generate more of them. Place custom QR codes on counters, receipts, or service vehicles for on-the-spot reviews. Automated SMS and email requests fire the moment a job is marked complete, driving a steady stream of new 5-star ratings.",
    color: "orange",
  },
  {
    icon: Globe,
    title: "Offline & Manual Review Upload",
    description:
      "Your reputation isn't limited to connected platforms. Upload offline feedback — paper forms, email testimonials, comment cards — so every piece of positive proof you've earned gets added to your public profile and website widgets.",
    color: "purple",
  },
];

const widgetFeatures = [
  {
    icon: Star,
    title: "Floating Badge Widget",
    description: "A minimal, always-visible badge that rotates your top reviews on any page of your website — building trust without interrupting the visitor experience.",
  },
  {
    icon: RefreshCw,
    title: "Slider Widget",
    description: "A smooth carousel that highlights individual customer stories with star ratings, reviewer names, and review text — perfect for landing pages and homepages.",
  },
  {
    icon: MessageSquare,
    title: "AI Review Summaries",
    description: "Condense hundreds of reviews into quick, scannable summaries. Choose Short (1-2 sentences), Detailed (3-4 sentences), or Action Points (bullet format) — all generated and updated automatically by AI.",
  },
];

const roiItems = [
  {
    icon: Clock,
    stat: "10–20 hrs/mo",
    label: "Time Saved",
    description: "The average business owner spends 10–20 hours a month monitoring and manually responding to reviews. Reviews AI handles all of it automatically.",
    color: "orange",
  },
  {
    icon: DollarSign,
    stat: "$400–$800/mo",
    label: "Labor Cost Savings",
    description: "Replacing manual review management with AI automation saves an estimated $400–$800 per month in staff time — often more than the cost of the entire platform.",
    color: "purple",
  },
  {
    icon: TrendingUp,
    stat: "Local Map Pack",
    label: "SEO Lift",
    description: "Google's algorithm rewards businesses that respond to reviews consistently with higher rankings in local search — driving organic traffic worth thousands of dollars.",
    color: "orange",
  },
];

const useCases = [
  {
    icon: Building2,
    industry: "Real Estate",
    headline: "Always-On Responsiveness",
    description:
      "Speed-to-lead is everything in real estate. While agents are in the field showing properties, Reviews AI maintains a 24/7 digital presence — responding to every review instantly and keeping the agency's reputation polished and professional.",
  },
  {
    icon: Heart,
    industry: "Medical & Dental Practices",
    headline: "Compliance-Ready Drafts",
    description:
      "Suggestive Mode generates perfectly toned, empathetic response drafts that staff can review and approve with a single click — ensuring every reply meets HIPAA compliance standards before it ever goes public.",
  },
  {
    icon: Wrench,
    industry: "Home Services (HVAC, Plumbing, Landscaping)",
    headline: "Automated Review Machine",
    description:
      "The moment a technician marks a job complete, an automated SMS review request fires to the customer. The result: a steady, high-volume stream of Google reviews that pushes your business to the top of the Local Map Pack.",
  },
];

const included = [
  "Real-time Google & Facebook review monitoring",
  "AI sentiment analysis (positive, neutral, negative)",
  "Tone-matched, human-like response generation",
  "Multiple AI personality agents",
  "Round-Robin agent rotation",
  "Auto-Pilot & Suggestive response modes",
  "QR code review generation",
  "Automated SMS & email review requests",
  "Offline/manual review upload",
  "Floating Badge website widget",
  "Slider carousel website widget",
  "AI-generated review summaries (3 formats)",
  "Video Testimonials — branded collector pages",
  "One-click video recording (no app required)",
  "Embeddable video testimonial widget",
];

export default function ReviewsAI() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative bg-gradient-to-br from-[#1a0533] via-[#2d0a5e] to-[#1a0533] pt-32 pb-24 overflow-hidden">
        {/* Background orbs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/15 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: copy */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <span className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-300 text-sm font-semibold px-4 py-1.5 rounded-full mb-6 border border-orange-500/30">
                <Star size={14} className="fill-orange-400 text-orange-400" />
                AI Tools — Reviews AI
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
                Your Always-On{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-500">
                  AI Reputation
                </span>{" "}
                Specialist
              </h1>
              <p className="text-xl text-white/75 leading-relaxed mb-4">
                <strong className="text-white">88% of consumers</strong> say they'd choose a business that replies to all its reviews — yet most businesses ignore the majority of their feedback. Reviews AI monitors, analyzes, and responds to every review 24/7, without you lifting a finger.
              </p>
              <p className="text-white/60 leading-relaxed mb-8">
                From Google to Facebook, every review gets a thoughtful, tone-matched response the moment it's posted — protecting your reputation, boosting your local SEO, and turning happy customers into your most powerful marketing asset.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-xl text-lg shadow-lg shadow-orange-500/30 w-full sm:w-auto">
                    Learn More <ArrowRight size={20} className="ml-2" />
                  </Button>
                </a>
                <Link href="/growth-stack">
                  <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 px-8 py-4 rounded-xl text-lg w-full sm:w-auto">
                    See the Full Stack
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Right: Review dashboard mockup */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
              className="relative"
            >
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-2xl">
                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="text-white font-bold text-sm">Reviews Dashboard</p>
                    <p className="text-white/50 text-xs">Real-time monitoring active</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-green-400 text-xs font-medium">Live</span>
                  </div>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  {[
                    { label: "Avg Rating", value: "4.9★", change: "+0.3", color: "text-yellow-400" },
                    { label: "Response Rate", value: "100%", change: "+47%", color: "text-green-400" },
                    { label: "New Reviews", value: "28", change: "+12 this wk", color: "text-orange-400" },
                  ].map((s) => (
                    <div key={s.label} className="bg-white/5 rounded-xl p-3 text-center">
                      <p className={`text-lg font-black ${s.color}`}>{s.value}</p>
                      <p className="text-white/50 text-xs">{s.label}</p>
                      <p className="text-green-400 text-xs font-medium">{s.change}</p>
                    </div>
                  ))}
                </div>

                {/* Review items */}
                <div className="space-y-3">
                  {[
                    {
                      name: "Sarah M.",
                      stars: 5,
                      text: "Absolutely amazing service! Will definitely be back.",
                      sentiment: "positive",
                      replied: true,
                    },
                    {
                      name: "James T.",
                      stars: 2,
                      text: "Had some issues with the wait time.",
                      sentiment: "negative",
                      replied: true,
                    },
                    {
                      name: "Linda K.",
                      stars: 4,
                      text: "Great experience overall, very professional.",
                      sentiment: "positive",
                      replied: false,
                    },
                  ].map((review) => (
                    <div key={review.name} className="bg-white/5 rounded-xl p-3 border border-white/10">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-white text-xs font-semibold">{review.name}</span>
                            <div className="flex gap-0.5">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  size={10}
                                  className={i < review.stars ? "fill-yellow-400 text-yellow-400" : "text-white/20"}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-white/60 text-xs truncate">{review.text}</p>
                        </div>
                        <div className="flex flex-col items-end gap-1 shrink-0">
                          {/* Sentiment badge */}
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1 ${
                            review.sentiment === "positive"
                              ? "bg-green-500/20 text-green-400"
                              : review.sentiment === "negative"
                              ? "bg-red-500/20 text-red-400"
                              : "bg-gray-500/20 text-gray-400"
                          }`}>
                            {review.sentiment === "positive" ? <ThumbsUp size={9} /> : review.sentiment === "negative" ? <ThumbsDown size={9} /> : <Minus size={9} />}
                            {review.sentiment}
                          </span>
                          {review.replied ? (
                            <span className="text-xs text-green-400 flex items-center gap-1">
                              <CheckCircle2 size={10} /> AI replied
                            </span>
                          ) : (
                            <span className="text-xs text-orange-400 animate-pulse">Drafting...</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl px-4 py-3 flex items-center gap-3"
              >
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <Zap size={16} className="text-green-600" />
                </div>
                <div>
                  <p className="text-gray-900 text-xs font-bold">Auto-replied in 4s</p>
                  <p className="text-gray-500 text-xs">1-star review de-escalated</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── VIDEO EMBED ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
              See Reviews AI in Action
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Watch how Reviews AI monitors, analyzes, and responds to customer feedback automatically — protecting your reputation while you focus on running your business.
            </p>
          </AnimatedSection>

          <AnimatedSection>
            {/* ─────────────────────────────────────────────────────────────────
                VIDEO EMBED PLACEHOLDER
                Replace this div with your <iframe> embed tag.
                Example (YouTube):
                <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
                  <iframe
                    src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
                    title="Reviews AI Demo"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
            ───────────────────────────────────────────────────────────────── */}
            <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-orange-100 to-purple-100 flex flex-col items-center justify-center border-2 border-dashed border-orange-300">
              <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mb-4 shadow-lg">
                <Star size={28} className="text-white fill-white" />
              </div>
              <p className="text-gray-700 font-bold text-lg mb-1">Video Demo Goes Here</p>
              <p className="text-gray-500 text-sm text-center max-w-xs">
                Replace this placeholder with your Reviews AI demo video embed code
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── CORE FEATURES ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block bg-orange-50 text-orange-600 text-sm font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
              Core Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-4">
              Six Capabilities. One Reputation Engine.
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Reviews AI doesn't just respond to reviews — it monitors, generates, and displays them, turning your reputation into a 24/7 growth machine.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreFeatures.map((feature, i) => (
              <AnimatedSection key={feature.title}>
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow h-full"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                    feature.color === "orange" ? "bg-orange-100" : "bg-purple-100"
                  }`}>
                    <feature.icon size={22} className={feature.color === "orange" ? "text-orange-600" : "text-purple-600"} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── WEBSITE WIDGETS ── */}
      <section className="py-24 bg-gradient-to-br from-[#1a0533] via-[#2d0a5e] to-[#1a0533]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block bg-orange-500/20 text-orange-300 text-sm font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide border border-orange-500/30">
              Website Conversion Tools
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
              Turn Reviews Into{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-500">
                Website Conversions
              </span>
            </h2>
            <p className="text-lg text-white/65 max-w-2xl mx-auto">
              Embed your best reviews directly on your website with no-code widgets and AI-generated summaries — so every visitor sees your reputation the moment they land.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {widgetFeatures.map((w, i) => (
              <AnimatedSection key={w.title}>
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center hover:bg-white/15 transition-colors"
                >
                  <div className="w-14 h-14 bg-orange-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-orange-500/30">
                    <w.icon size={24} className="text-orange-400" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-3">{w.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{w.description}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── ROI SECTION ── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block bg-purple-50 text-purple-700 text-sm font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
              The ROI
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-4">
              Reviews AI Pays for Itself
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Three measurable ways Reviews AI generates a return from day one — in time saved, revenue protected, and organic traffic earned.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {roiItems.map((item, i) => (
              <AnimatedSection key={item.label}>
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow"
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 ${
                    item.color === "orange" ? "bg-orange-100" : "bg-purple-100"
                  }`}>
                    <item.icon size={24} className={item.color === "orange" ? "text-orange-600" : "text-purple-600"} />
                  </div>
                  <p className={`text-3xl font-black mb-1 ${item.color === "orange" ? "text-orange-500" : "text-purple-600"}`}>
                    {item.stat}
                  </p>
                  <p className="text-gray-900 font-bold text-lg mb-3">{item.label}</p>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── USE CASES ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block bg-orange-50 text-orange-600 text-sm font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
              Industry Use Cases
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-4">
              Built for Your Industry
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Reviews AI adapts to the unique needs of your business — whether you're managing patient relationships, closing real estate deals, or dispatching service crews.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {useCases.map((uc, i) => (
              <AnimatedSection key={uc.industry}>
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-gradient-to-br from-gray-50 to-white border border-gray-100 rounded-2xl p-8 hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                    <uc.icon size={22} className="text-purple-600" />
                  </div>
                  <span className="inline-block bg-orange-100 text-orange-700 text-xs font-bold px-3 py-1 rounded-full mb-3">
                    {uc.industry}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{uc.headline}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{uc.description}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT'S INCLUDED ── */}
      <section className="py-24 bg-gradient-to-br from-purple-50 to-orange-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
              Everything Included with Reviews AI
            </h2>
            <p className="text-lg text-gray-500 max-w-xl mx-auto">
              One system that replaces Podium, Birdeye, and 5–10 other fragmented tools — saving thousands in annual software fees.
            </p>
          </AnimatedSection>

          <AnimatedSection>
            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 md:p-12">
              <div className="grid sm:grid-cols-2 gap-4">
                {included.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-orange-500 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-8 border-t border-gray-100 text-center">
                <p className="text-gray-500 text-sm mb-6">
                  All of this is included as part of the My Biz Suite platform — no extra tools, no extra logins, no duct tape.
                </p>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-10 py-4 rounded-xl text-lg shadow-lg shadow-orange-500/25">
                    Learn More <ArrowRight size={20} className="ml-2" />
                  </Button>
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── VIDEO TESTIMONIALS ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-flex items-center gap-2 bg-orange-100 text-orange-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 border border-orange-200">
              <Star size={14} className="fill-orange-500 text-orange-500" />
              NEW FEATURE
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-4">
              Turn Happy Customers Into{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-purple-600">
                Your Best Marketing Asset
              </span>
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Text reviews are powerful. Video testimonials are unstoppable. Capture authentic customer stories in seconds — no camera crew, no editing software, no friction.
            </p>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            {/* Left: value copy */}
            <AnimatedSection>
              <h3 className="text-2xl sm:text-3xl font-black text-gray-900 mb-6">
                One Link. Instant Social Proof.
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Imagine sending a single link to a happy customer and receiving a polished, on-brand video testimonial within minutes — recorded directly on their phone, no app download required. That's exactly what Video Testimonials delivers.
              </p>
              <div className="space-y-5">
                {[
                  { icon: Zap, title: "Zero Friction for Your Customers", desc: "Customers click a link, record a short video on their phone or desktop, and submit — all in under 2 minutes. No app, no account, no hassle." },
                  { icon: Shield, title: "Fully Branded Collector Pages", desc: "Create custom-branded collection pages with your logo, colors, and a personal welcome message from you or a team member. Every touchpoint reflects your brand." },
                  { icon: MessageSquare, title: "Guided Questions for Better Stories", desc: "Add up to three guided questions to help customers tell a compelling story — from the problem they faced, to the solution you provided, to the results they achieved." },
                  { icon: Globe, title: "Send via SMS, Email, or WhatsApp", desc: "Deliver your video request through whatever channel your customers prefer. Automated follow-up ensures maximum response rates without any manual effort." },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon size={18} className="text-orange-500" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">{title}</h4>
                      <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            {/* Right: mockup */}
            <AnimatedSection>
              <div className="relative">
                <div className="bg-gradient-to-br from-[#1a0533] to-[#2d0a5e] rounded-3xl p-8 shadow-2xl">
                  {/* Browser chrome */}
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                    <div className="flex-1 bg-white/10 rounded-lg px-3 py-1 ml-2 text-white/50 text-xs">mybizsuite.com/collect/broomfield-med-spa</div>
                  </div>
                  {/* Collector UI */}
                  <div className="bg-white rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-purple-600 flex items-center justify-center">
                        <span className="text-white text-xs font-bold">BMS</span>
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 text-sm">Broomfield Med Spa</p>
                        <p className="text-gray-400 text-xs">We'd love to hear your story!</p>
                      </div>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4 mb-4">
                      <p className="text-gray-700 text-sm font-medium mb-3">Question 1 of 3</p>
                      <p className="text-gray-900 text-sm font-semibold">"What was your biggest concern before visiting us, and how did we help?"</p>
                    </div>
                    <div className="relative bg-gray-900 rounded-xl h-32 flex items-center justify-center mb-4">
                      <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/40">
                        <div className="w-4 h-4 rounded-full bg-white" />
                      </div>
                      <span className="absolute bottom-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full animate-pulse">● REC</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-xs">No app required · Records on any device</span>
                      <span className="text-orange-500 text-xs font-bold">0:47 / 2:30</span>
                    </div>
                  </div>
                </div>
                {/* Floating badge */}
                <div className="absolute -top-4 -right-4 bg-orange-500 text-white rounded-2xl px-4 py-2 shadow-xl shadow-orange-500/30">
                  <p className="text-xs font-bold">✓ Video Received!</p>
                  <p className="text-xs opacity-80">Ready to publish</p>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Embed & Display row */}
          <AnimatedSection>
            <div className="bg-gradient-to-br from-purple-50 to-orange-50 rounded-3xl p-8 md:p-12">
              <div className="text-center mb-10">
                <h3 className="text-2xl sm:text-3xl font-black text-gray-900 mb-3">Showcase Videos Everywhere Your Buyers Look</h3>
                <p className="text-gray-500 max-w-xl mx-auto">Once collected, your video testimonials are instantly available to embed on any page of your website — turning your happiest customers into your most persuasive salespeople.</p>
              </div>
              <div className="grid sm:grid-cols-3 gap-6">
                {[
                  { icon: Globe, title: "Website Video Widget", desc: "Embed a beautiful video carousel directly on your homepage, landing pages, or service pages. Filter by collector to show the most relevant testimonials for each offer." },
                  { icon: QrCode, title: "QR Code Collection", desc: "Print a QR code at your front desk, on receipts, or in follow-up cards. Customers scan, record, and submit — turning every in-person interaction into a potential testimonial." },
                  { icon: BarChart3, title: "Centralized Dashboard", desc: "View, manage, and download every video submission from one place. Approve what you want to publish, archive the rest, and always stay in control of your brand story." },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-purple-600 flex items-center justify-center mb-4">
                      <Icon size={20} className="text-white" />
                    </div>
                    <h4 className="font-bold text-gray-900 mb-2">{title}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-24 bg-gradient-to-br from-[#1a0533] via-[#2d0a5e] to-[#1a0533] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-orange-500/10 rounded-full blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <AnimatedSection>
            <div className="flex justify-center mb-6">
              <div className="flex -space-x-1">
                {[5, 5, 5, 5, 5].map((_, i) => (
                  <Star key={i} size={28} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6">
              Your Reputation Is Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-500">
                Most Valuable Asset
              </span>
            </h2>
            <p className="text-xl text-white/65 mb-10 max-w-2xl mx-auto leading-relaxed">
              Every unanswered review is a missed opportunity. Every ignored complaint is a potential customer lost. Let Reviews AI protect and grow your reputation — automatically, every single day.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-10 py-4 rounded-xl text-lg shadow-lg shadow-orange-500/30 w-full sm:w-auto">
                  Learn More <ArrowRight size={20} className="ml-2" />
                </Button>
              </a>
              <Link href="/growth-stack">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 px-10 py-4 rounded-xl text-lg w-full sm:w-auto">
                  See the Full Growth Stack
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
}
