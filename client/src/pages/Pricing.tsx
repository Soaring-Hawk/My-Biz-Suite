import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  CheckCircle2, X, ArrowRight, Star, Zap, Shield, ChevronDown, ChevronUp,
  MessageSquare, Bot, TrendingUp, Award, Users, Phone, Wallet, ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const plans = [
  {
    name: "Starter",
    tagline: "Perfect for solo-preneurs",
    price: 97,
    annualPrice: 81,
    color: "border-gray-200",
    headerBg: "bg-gray-50",
    badge: null,
    ctaUrl: "https://links.mybizsuite.com/payment-link/69a24d7fe005be72c87f25be",
    annualCtaUrl: "https://links.mybizsuite.com/payment-link/69a24e983413b530ebfab14b",
    icon: MessageSquare,
    iconBg: "bg-orange-100",
    iconColor: "text-orange-500",
    ctaStyle: {
      background: "linear-gradient(135deg, oklch(0.70 0.19 42) 0%, oklch(0.55 0.19 42) 100%)",
    },
    description:
      "Everything you need to capture leads, manage conversations, and build your reputation — all in one place.",
    features: [
      "All 70+ My Biz Suite Platform Features",
      "2-Way Text Messaging",
      "Consolidated Social Chat",
      "Smart Webchat Widget",
      "Facebook & Google Reviews",
      "Text-2-Pay & Tap-2-Pay",
      "Mobile App (iOS & Android)",
      "Drag-and-Drop Email Builder",
      "Design Your Own System",
      "Learn Your CRM™ (60+ Lessons)",
      "My Biz Suite Community",
      "Free Business Audit",
      "24/7 AI Assistant Support",
      "2 Months Free with Annual Plan",
      "A Complete AI Staff",
    ],
    notIncluded: [
      "Tech Setup & Training Calls",
      "A2P 10DLC Registration",
      "Custom Automations",
    ],
  },
  {
    name: "Growth Stack",
    tagline: "For businesses ready to scale",
    price: 397,
    annualPrice: 331,
    color: "border-purple-400",
    headerBg: "bg-gradient-brand",
    badge: "Most Popular",
    ctaUrl: "https://links.mybizsuite.com/payment-link/69a24f5784b2d71d31579a67",
    annualCtaUrl: "https://links.mybizsuite.com/payment-link/69a24ffd3413b51459fab2c8",
    icon: Zap,
    iconBg: "bg-white/20",
    iconColor: "text-white",
    ctaStyle: {
      background: "linear-gradient(135deg, oklch(0.38 0.19 300) 0%, oklch(0.28 0.17 300) 100%)",
    },
    description:
      "Everything in Starter, plus AI assistants built and managed, done-for-you setup, and advanced automation tools to accelerate your growth.",
    features: [
      "Everything in Starter Plan",
      "1 Voice AI Assistant Built and Managed",
      "1 Conversation AI Assistant Built and Managed",
      "Funnel AI - Builds Websites and Funnels by chat",
      "Reviews AI for SEO & Reputation",
      "Workflow AI for Building Automations",
      "Content AI (Text & Image Creation)",
      "1-Hour Tech Setup Call",
      "1-Hour System Training Call",
      "A2P 10DLC Build for Text Messaging",
      "Privacy Policy Page",
      "Terms of Use Page",
      "Social Post Wizard",
      "2 Months Free with Annual Plan",
    ],
    notIncluded: [
      "Custom Automations & Pipelines",
      "Custom AI Bot Builds (3 Voice + 2 Chat)",
      "Monthly SEO Management",
      "21-Day Nurture Campaign",
    ],
  },
  {
    name: "Enterprise",
    tagline: "White-glove, done-for-you",
    price: 1497,
    annualPrice: 1248,
    setupFee: 4997,
    color: "border-orange-300",
    headerBg: "bg-gradient-orange",
    badge: "High-Touch",
    ctaUrl: "https://links.mybizsuite.com/widget/booking/ZAO9vhE9APGcpIUUDXYW",
    icon: Award,
    iconBg: "bg-white/20",
    iconColor: "text-white",
    ctaStyle: {
      background: "linear-gradient(135deg, oklch(0.70 0.19 42) 0%, oklch(0.55 0.19 42) 100%)",
    },
    description:
      "A fully custom, done-for-you solution with dedicated AI bots, custom campaigns, and monthly SEO management.",
    features: [
      "Everything in Growth Plan",
      "Custom Automations",
      "Custom Sales Pipelines",
      "Custom Email Campaigns",
      "Custom Social Media Post Creation",
      "Custom Review Automation",
      "Custom 21-Day Nurture Campaign",
      "3 Custom Voice AI Bots (Booking, Service, Sales)",
      "2 Custom Conversation AI Bots",
      "Monthly SEO for One Domain",
      "Dedicated Account Manager",
      "Priority Support",
      "Quarterly Strategy Reviews",
      "2 Months Free with Annual Plan",
    ],
    notIncluded: [],
  },
];

const faqs = [
  {
    q: "Is there a contract or long-term commitment?",
    a: "No contracts, ever. All plans are month-to-month and you can cancel at any time. We also offer an annual plan that saves you 2 months of subscription fees.",
  },
  {
    q: "What happens after I sign up?",
    a: "After signing up, you'll get immediate access to the platform. Starter plan users can dive in right away with our Learn Your CRM™ course. Growth and Enterprise plan users will be contacted to schedule their setup and training calls.",
  },
  {
    q: "Can I upgrade or downgrade my plan?",
    a: "Absolutely. You can upgrade to a higher plan at any time and the change takes effect immediately. Downgrades take effect at the start of your next billing cycle.",
  },
  {
    q: "What does the Enterprise setup fee cover?",
    a: "The $4,997 one-time setup fee for the Enterprise plan covers the complete build-out of your custom system: all automations, pipelines, AI bots, email campaigns, and the 21-day nurture sequence. It's a done-for-you implementation.",
  },
  {
    q: "Do you offer a free trial?",
    a: "We offer a free business audit to help you understand exactly how My Biz Suite can help your specific business. Contact us to get started.",
  },
  {
    q: "What kind of support is included?",
    a: "Every member gets the full Member Support Stack — a layered system designed so you're never left to figure things out alone. It includes: the Launch Pad (guided setup across 4 tracks: foundational setup, marketing & lead generation, sales & conversions, and website monetization); Ask AI (a 24/7 AI assistant inside your dashboard that can help with platform questions and general business topics — coming soon); AI Studios (build automations by simply describing what you need); a Help Widget with a knowledge base and AI chat; and access to our Community, where Patrick hosts weekly live training sessions and Ask Me Anything events covering marketing, lead generation, and business growth. Growth Stack members also receive Patrick's direct contact number during onboarding for one-on-one guidance.",
    link: { label: "Explore the Member Support Stack →", href: "/support" },
  },
  {
    q: "Is My Biz Suite built on GoHighLevel?",
    a: "Yes, My Biz Suite is a white-label version of GoHighLevel, enhanced with our team's 40 years of marketing experience, custom onboarding, and done-for-you services that you won't find anywhere else.",
  },
  {
    q: "Are there any fees beyond my monthly plan?",
    a: "Yes — communication services like text messaging, outbound calls, emails, and AI features are billed on a pay-as-you-go basis through your Business Wallet. You only pay for what you use. Optional add-ons (such as Unlimited AI Employee or Listings by Yext) are only charged when you explicitly agree to purchase them. Some plans include a monthly wallet credit. See our full fee schedule for exact per-use rates.",
    link: { label: "View Full Fee Schedule →", href: "/wallet-fees" },
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    document.title = "Pricing | My Biz Suite — Plans Starting at $97/month";

    let meta = document.querySelector<HTMLMetaElement>("meta[name='description']");
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "My Biz Suite pricing plans start at $97/month. No contracts, no hidden fees. Compare Starter, Growth Stack, and Enterprise plans for your business.";

    let kw = document.querySelector<HTMLMetaElement>("meta[name='keywords']");
    if (!kw) {
      kw = document.createElement("meta");
      kw.name = "keywords";
      document.head.appendChild(kw);
    }
    kw.content =
      "My Biz Suite pricing, business automation pricing, CRM pricing, AI tools pricing, small business software cost, $97 per month CRM";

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
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block bg-white/10 text-white/80 text-sm font-700 px-4 py-1.5 rounded-full mb-5 border border-white/20 uppercase tracking-wide">
              Simple, Transparent Pricing
            </span>
            <h1 className="text-4xl sm:text-5xl font-900 text-white mb-4">
              Choose Your{" "}
              <span className="text-gradient-orange">Growth Plan</span>
            </h1>
            <p className="text-lg text-white/70 max-w-xl mx-auto mb-8">
              No contracts. No hidden fees. Cancel anytime. All plans include the full My Biz Suite platform.
            </p>

            {/* Billing Toggle */}
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm border border-white/20 rounded-full p-1">
              <button
                onClick={() => setAnnual(false)}
                className={`px-5 py-2 rounded-full text-sm font-700 transition-all duration-200 ${
                  !annual
                    ? "bg-white text-purple-900 shadow-sm"
                    : "text-white/60 hover:text-white/90"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setAnnual(true)}
                className={`px-5 py-2 rounded-full text-sm font-700 transition-all duration-200 flex items-center gap-2 ${
                  annual
                    ? "bg-white text-purple-900 shadow-sm"
                    : "text-white/60 hover:text-white/90"
                }`}
              >
                Annual
                <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full font-700">Save 17%</span>
              </button>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 60L1440 60L1440 15C1200 50 960 60 720 45C480 30 240 8 0 30L0 60Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 lg:py-20 bg-white -mt-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-start">
            {plans.map((plan, index) => {
              const PlanIcon = plan.icon;
              const isPopular = plan.badge === "Most Popular";
              return (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                  className={`relative rounded-2xl border-2 ${plan.color} overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 ${isPopular ? "md:-mt-4 md:mb-4" : ""}`}
                >
                  {/* Popular badge */}
                  {plan.badge && (
                    <div className="absolute top-4 right-4 z-10">
                      <span className={`text-xs font-700 px-3 py-1 rounded-full ${isPopular ? "bg-white text-purple-700" : "bg-white text-orange-600"}`}>
                        {plan.badge}
                      </span>
                    </div>
                  )}

                  {/* Header */}
                  <div className={`${plan.headerBg} p-6 lg:p-7`}>
                    <div className={`w-10 h-10 rounded-xl ${plan.iconBg} flex items-center justify-center mb-3`}>
                      <PlanIcon size={20} className={plan.iconColor} />
                    </div>
                    <h3 className={`text-xl font-800 mb-0.5 ${isPopular || plan.name === "Enterprise" ? "text-white" : "text-gray-900"}`}>
                      {plan.name}
                    </h3>
                    <p className={`text-sm mb-4 ${isPopular || plan.name === "Enterprise" ? "text-white/70" : "text-gray-500"}`}>
                      {plan.tagline}
                    </p>

                    {/* Price */}
                    <div className="flex items-end gap-2">
                      <div className="flex items-end gap-1">
                        <span className={`text-4xl font-900 ${isPopular || plan.name === "Enterprise" ? "text-white" : "text-gray-900"}`}>
                          ${annual ? plan.annualPrice : plan.price}
                        </span>
                        <span className={`text-sm mb-1.5 ${isPopular || plan.name === "Enterprise" ? "text-white/60" : "text-gray-400"}`}>
                          /month
                        </span>
                      </div>
                      {annual && (
                        <span className="mb-1.5 inline-block bg-green-500 text-white text-xs font-700 px-2 py-0.5 rounded-full">
                          Save ${(plan.price - plan.annualPrice) * 12}/yr
                        </span>
                      )}
                    </div>
                    {annual && (
                      <p className={`text-xs mt-1 ${isPopular || plan.name === "Enterprise" ? "text-white/60" : "text-gray-400"}`}>
                        Billed annually · 2 months free
                      </p>
                    )}
                    {plan.setupFee && (
                      <p className={`text-xs mt-1 font-600 ${plan.name === "Enterprise" ? "text-white/70" : "text-orange-600"}`}>
                        + ${plan.setupFee.toLocaleString()} one-time setup fee
                      </p>
                    )}
                  </div>

                  {/* Body */}
                  <div className="bg-white p-6 lg:p-7">
                    <p className="text-gray-500 text-sm leading-relaxed mb-5">{plan.description}</p>

                    <Button
                      asChild
                      className="w-full text-white font-700 py-3 rounded-xl mb-6 shadow-md hover:shadow-lg transition-shadow"
                      style={plan.ctaStyle}
                    >
                      <a href={annual && plan.annualCtaUrl ? plan.annualCtaUrl : plan.ctaUrl} target="_blank" rel="noopener noreferrer">
                        {plan.name === "Enterprise" ? "Learn More" : "Get Started"} <ArrowRight size={16} className="ml-2" />
                      </a>
                    </Button>

                    {/* Features */}
                    <ul className="space-y-2.5">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-sm text-gray-700">
                          <CheckCircle2 size={15} className="text-green-500 shrink-0 mt-0.5" />
                          {feature}
                        </li>
                      ))}
                      {plan.notIncluded.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-sm text-gray-400">
                          <X size={15} className="text-gray-300 shrink-0 mt-0.5" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Trust signals */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-6 mt-10 text-sm text-gray-400"
          >
            {["No contracts", "Cancel anytime", "2 months free annually", "24/7 support", "Free business audit"].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-green-500" />
                {item}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* What's Included Banner */}
      <section className="py-16 bg-gradient-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-900 text-gray-900 mb-3">
              Every Plan Includes the Full Platform
            </h2>
            <p className="text-gray-500">No feature gating on the core tools — just more done-for-you services as you scale.</p>
            <p className="text-sm text-purple-700 font-600 mt-2">
              Every plan includes the full <a href="/support" className="underline underline-offset-2 hover:text-purple-900">Member Support Stack</a> — guided setup, AI-powered help, live community training, and more.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: MessageSquare, title: "All Communication Tools", desc: "Text, email, social chat, webchat, and calling." },
              { icon: Star, title: "Reputation Management", desc: "Review requests, responses, and monitoring." },
              { icon: TrendingUp, title: "Sales & Marketing", desc: "Funnels, email builder, pipelines, and payments." },
              { icon: Shield, title: "Member Support Stack", desc: "Launch Pad, Ask AI, AI Studios, community training, and direct access to Patrick." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-xl border border-gray-100 p-5 text-center">
                <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center mx-auto mb-3">
                  <Icon size={20} className="text-purple-600" />
                </div>
                <h4 className="font-700 text-gray-900 text-sm mb-1">{title}</h4>
                <p className="text-gray-500 text-xs">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wallet & Communication Fees Callout */}
      <section className="py-12 lg:py-16 bg-gray-50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-purple-900 to-[#1a0a2e] rounded-2xl p-8 md:p-10 text-white flex flex-col md:flex-row items-start gap-8">
            <div className="flex-shrink-0">
              <div className="w-14 h-14 rounded-2xl bg-orange-500/20 flex items-center justify-center">
                <Wallet size={28} className="text-orange-400" />
              </div>
            </div>
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-300 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                Transparent Pricing
              </div>
              <h3 className="text-xl font-bold mb-3">Your plan covers the platform. Communication fees are pay-as-you-go.</h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                My Biz Suite uses a <strong className="text-white">Business Wallet</strong> for communication services like text messaging, outbound calling, email sends, and AI features. These are charged on a per-use basis — you only pay for what you actually use. Your wallet auto-reloads from your card on file when the balance runs low, so service is never interrupted.
              </p>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                Optional add-ons — such as the Unlimited AI Employee package, Listings by Yext, or a Dedicated IP for email — are only charged when you explicitly agree to purchase them. Some plans include a monthly wallet credit to help offset your communication costs.
              </p>
              <a
                href="/wallet-fees"
                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors"
              >
                View Full Fee Schedule
                <ChevronRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-900 text-gray-900 mb-3">Frequently Asked Questions</h2>
            <p className="text-gray-500">Everything you need to know before getting started.</p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="border border-gray-200 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-600 text-gray-900 text-sm pr-4">{faq.q}</span>
                  {openFaq === index ? (
                    <ChevronUp size={18} className="text-purple-600 shrink-0" />
                  ) : (
                    <ChevronDown size={18} className="text-gray-400 shrink-0" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-5 pb-4">
                    <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
                    {faq.link && (
                      <a href={faq.link.href} className="inline-flex items-center gap-1 text-purple-600 hover:text-purple-700 text-sm font-semibold mt-2">
                        {faq.link.label}
                      </a>
                    )}
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <p className="text-gray-500 text-sm mb-4">Still have questions?</p>
            <Button asChild variant="outline" className="border-purple-200 text-purple-700 hover:bg-purple-50 font-700 rounded-xl">
              <Link href="/contact">Talk to Our Team <ArrowRight size={16} className="ml-2" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
