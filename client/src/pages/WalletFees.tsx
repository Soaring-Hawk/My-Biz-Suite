import { Wallet, MessageSquare, Phone, Mail, Bot, Zap, Star, Globe, CheckCircle2, Info, ChevronRight } from "lucide-react";
import { Link } from "wouter";

const FEES_IMAGE_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663082761896/bCQmYZAZoFJJDBdCQv7LiE/CommunicationandAddOnFees260227_ca4be763.jpg";

const communicationFees = [
  {
    category: "Phone System",
    icon: Phone,
    iconColor: "text-blue-400",
    items: [
      { name: "Making Calls", price: "$0.028 / min", approx: "~355 calls per $10" },
      { name: "Receiving Calls", price: "$0.0128 / min", approx: "~780 calls per $10" },
      { name: "Text Message", price: "$0.0124 / segment", approx: "~805 segments per $10" },
    ],
  },
  {
    category: "Email",
    icon: Mail,
    iconColor: "text-green-400",
    items: [
      { name: "Email Send", price: "$0.001 / email", approx: "~10,000 emails per $10" },
      { name: "Workflow Premium Actions", price: "$0.015 / action", approx: "~665 actions per $10" },
      { name: "LC Email Verification", price: "$0.0037 / verification", approx: "~2,705 verifications per $10" },
    ],
  },
  {
    category: "AI Features",
    icon: Bot,
    iconColor: "text-purple-400",
    items: [
      { name: "Content AI", price: "$0.135 / 1,000 words or $0.09 / image", approx: "~74,075 words or 110 images per $10" },
      { name: "Workflow AI (per 750K words)", price: "Input: $0.09 Output: $3.6", approx: "Input: 8.3M words, Output: 2M words per $10" },
      { name: "Conversation & Voice AI", price: "$0.03 / message + $0.195 / min call", approx: "~335 messages or 50 min calls per $10" },
      { name: "WhatsApp Conversation", price: "$0.111 / conversation", approx: "~90 conversations per $10" },
      { name: "Agent Studio (per 750K words)", price: "$0.38", approx: "~20,000,000 words per $10" },
    ],
  },
  {
    category: "Other Services",
    icon: Zap,
    iconColor: "text-orange-400",
    items: [
      { name: "Reviews AI", price: "$0.15 / review response", approx: "~665 responses per $10" },
      { name: "Domain Purchase", price: "~$15.00 / domain", approx: "Varies by domain name" },
      { name: "Funnel AI", price: "$1.485 / funnel", approx: "~5 funnels per $10" },
    ],
  },
];

const addOns = [
  {
    name: "Unlimited AI Employee",
    price: "$147 / month",
    description: "Unlimited usage of all AI Employees — Voice AI, Funnel & Website AI, Reviews AI, Conversation AI, Content AI, and Workflow AI. Ideal for businesses that rely heavily on automation.",
    includes: ["Voice AI — Unlimited", "Funnel & Website AI — Unlimited", "Reviews AI — Unlimited", "Conversation AI — Unlimited", "Content AI — Unlimited", "Workflow AI — Unlimited"],
    highlight: true,
  },
  {
    name: "Branded Client Portal App",
    price: "$79 / month",
    description: "White-label mobile app branded with your business name and logo for a professional client experience.",
    includes: [],
    highlight: false,
  },
  {
    name: "Search Atlas SEO",
    price: "$129 / month",
    description: "Comprehensive SEO toolset integrated directly into your platform for keyword research, rank tracking, and site audits.",
    includes: [],
    highlight: false,
  },
  {
    name: "Prospecting App",
    price: "$45 / month",
    description: "Advanced lead prospecting and outreach tools to help you find and connect with new potential customers.",
    includes: [],
    highlight: false,
  },
  {
    name: "WordPress (per domain)",
    price: "$19.97 / month",
    description: "Managed WordPress hosting per domain, integrated with your My Biz Suite account.",
    includes: [],
    highlight: false,
  },
  {
    name: "Dedicated IP (for outbound email)",
    price: "$88.50 / month",
    description: "A dedicated sending IP address for high-volume outbound email campaigns, improving deliverability and sender reputation.",
    includes: [],
    highlight: false,
  },
  {
    name: "Ad Manager",
    price: "$25 / month",
    description: "Manage and track your paid advertising campaigns directly within your My Biz Suite dashboard.",
    includes: [],
    highlight: false,
  },
  {
    name: "Listings by Yext",
    price: "$47 / month, $236 / 6 months, or $471 / year",
    description: "Sync your business information across 70+ directories and maps. Yext sells this plan for $999/year — My Biz Suite clients save significantly.",
    includes: [],
    highlight: false,
  },
];

export default function WalletFees() {
  return (
    <div className="min-h-screen bg-[#0a0a1a] text-white">
      {/* Hero */}
      <section className="relative pt-28 pb-16 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-orange-900/10 pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/30 rounded-full px-4 py-2 text-orange-400 text-sm font-medium mb-6">
            <Wallet className="w-4 h-4" />
            Transparent Pricing
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Your Business Wallet &{" "}
            <span className="bg-gradient-to-r from-orange-400 to-purple-400 bg-clip-text text-transparent">
              Communication Fees
            </span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            My Biz Suite is built on a pay-for-what-you-use model. Your monthly plan covers the platform — communication services like texting, calling, and AI features are charged only when you use them, drawn from your pre-funded Business Wallet.
          </p>
        </div>
      </section>

      {/* How the Wallet Works */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/20 border border-purple-500/20 rounded-2xl p-8 md:p-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                <Wallet className="w-5 h-5 text-purple-400" />
              </div>
              <h2 className="text-2xl font-bold">How Your Business Wallet Works</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6 text-gray-300 leading-relaxed">
              <div className="space-y-4">
                <p>
                  Your <strong className="text-white">Business Wallet</strong> is a pre-funded balance inside your My Biz Suite account. Think of it like a prepaid account — you load funds onto it, and the platform draws from that balance automatically as you use communication services.
                </p>
                <p>
                  When your wallet balance drops below a minimum threshold, the card on file is automatically charged to reload it — so your services never unexpectedly stop. You can configure the reload amount and threshold in the <strong className="text-white">Billing section</strong> of your My Biz Suite app.
                </p>
              </div>
              <div className="space-y-4">
                <p>
                  <strong className="text-white">No surprise bills.</strong> You only pay for what you actually use. If you never send a text or make a call, your wallet balance stays untouched. Fees are deducted in real time, per use — not bundled into arbitrary monthly allotments.
                </p>
                <p>
                  Some My Biz Suite plans include a <strong className="text-white">monthly wallet credit</strong> that is automatically added to your balance each billing cycle, helping offset your regular communication costs.
                </p>
              </div>
            </div>

            {/* Steps */}
            <div className="mt-8 grid md:grid-cols-3 gap-4">
              {[
                { step: "1", title: "Fund Your Wallet", desc: "Add a card on file. Your wallet is pre-loaded with an initial balance when you set up auto-recharge." },
                { step: "2", title: "Use the Platform", desc: "Send texts, make calls, use AI features — fees are deducted from your wallet automatically as you go." },
                { step: "3", title: "Auto-Reload", desc: "When your balance drops below your threshold, your card is charged to reload. No interruptions." },
              ].map((s) => (
                <div key={s.step} className="bg-white/5 rounded-xl p-5 border border-white/10">
                  <div className="w-8 h-8 rounded-full bg-orange-500/20 text-orange-400 font-bold text-sm flex items-center justify-center mb-3">{s.step}</div>
                  <h3 className="font-semibold text-white mb-2">{s.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Important Note */}
      <section className="pb-4 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-start gap-3 bg-blue-900/20 border border-blue-500/30 rounded-xl p-5 text-sm text-blue-200">
            <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
            <p>
              <strong className="text-white">Add-on features are always opt-in.</strong> You will never be charged for an add-on unless you explicitly agree to purchase it. Communication fees only apply when you actively use those services. If a feature isn't enabled or used, there is no charge.
            </p>
          </div>
        </div>
      </section>

      {/* Communication Fees */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Communication Fees</h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              These per-use rates are charged to your Business Wallet only when the corresponding service is used. All prices are in USD.
            </p>
          </div>

          <div className="space-y-8">
            {communicationFees.map((category) => {
              const Icon = category.icon;
              return (
                <div key={category.category} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                  <div className="flex items-center gap-3 px-6 py-4 bg-white/5 border-b border-white/10">
                    <Icon className={`w-5 h-5 ${category.iconColor}`} />
                    <h3 className="font-semibold text-white">{category.category}</h3>
                  </div>
                  <div className="divide-y divide-white/5">
                    {category.items.map((item) => (
                      <div key={item.name} className="grid grid-cols-1 md:grid-cols-3 gap-2 px-6 py-4 hover:bg-white/5 transition-colors">
                        <div className="text-gray-200 font-medium">{item.name}</div>
                        <div className="text-orange-400 font-mono text-sm">{item.price}</div>
                        <div className="text-gray-500 text-sm">{item.approx}</div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Fee Reference Image */}
          <div className="mt-10 bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-white/10 flex items-center gap-2">
              <Info className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-400">Current fee schedule — as of February 2026</span>
            </div>
            <div className="p-4">
              <img
                src={FEES_IMAGE_URL}
                alt="My Biz Suite Communication and Add-On Fees Schedule — February 2026"
                className="w-full rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Add-Ons */}
      <section className="py-16 px-4 bg-white/[0.02]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Optional Add-Ons</h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              These features are entirely optional. You only pay for them if you choose to activate them. Add-ons can be enabled or cancelled at any time from your account settings.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {addOns.map((addon) => (
              <div
                key={addon.name}
                className={`rounded-2xl border p-6 transition-all ${
                  addon.highlight
                    ? "bg-gradient-to-br from-purple-900/40 to-orange-900/20 border-purple-500/40"
                    : "bg-white/5 border-white/10 hover:border-white/20"
                }`}
              >
                {addon.highlight && (
                  <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-orange-500 to-purple-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
                    <Star className="w-3 h-3" />
                    Most Popular Add-On
                  </div>
                )}
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="font-semibold text-white text-lg leading-tight">{addon.name}</h3>
                  <span className="text-orange-400 font-mono text-sm whitespace-nowrap">{addon.price}</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{addon.description}</p>
                {addon.includes.length > 0 && (
                  <ul className="space-y-1.5">
                    {addon.includes.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Callout */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-orange-900/30 to-purple-900/30 border border-orange-500/20 rounded-2xl p-8 md:p-10 text-center">
            <MessageSquare className="w-10 h-10 text-orange-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-3">Still Have Questions?</h2>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">
              Our team is happy to walk you through exactly what fees apply to your use case before you commit to anything.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://meetpatricksmith.com/" target="_blank" rel="noopener noreferrer">
                <button className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors">
                  Talk to Patrick
                  <ChevronRight className="w-4 h-4" />
                </button>
              </a>
              <Link href="/pricing">
                <button className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white font-semibold px-6 py-3 rounded-xl transition-colors border border-white/20">
                  View Pricing Plans
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
