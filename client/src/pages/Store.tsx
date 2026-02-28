import { motion } from "framer-motion";
import { ArrowRight, ShoppingCart, Tag, RefreshCw, BookOpen, Bot, Wand2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const BOOKING_URL = "https://links.mybizsuite.com/widget/booking/ZAO9vhE9APGcpIUUDXYW";

interface Product {
  id: string;
  name: string;
  subtitle?: string;
  price: number;
  originalPrice?: number;
  discount?: string;
  badge?: string;
  badgeColor?: string;
  image: string;
  description: string;
  type: "subscription" | "service" | "digital";
  trialDays?: number;
  buyUrl: string;
  icon: React.ElementType;
  iconColor: string;
  featured?: boolean;
}

const products: Product[] = [
  {
    id: "starter-plan",
    name: "My Biz Suite",
    subtitle: "Starter Plan",
    price: 97,
    originalPrice: 297,
    discount: "67% off",
    badge: "Subscription",
    badgeColor: "bg-purple-100 text-purple-700",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663082761896/bCQmYZAZoFJJDBdCQv7LiE/starter-plan_33c89f80.webp",
    description: "Everything you need to capture leads, manage conversations, and automate your business — all in one platform.",
    type: "subscription",
    buyUrl: "https://links.mybizsuite.com/payment-link/69a24d7fe005be72c87f25be",
    icon: ShoppingCart,
    iconColor: "text-orange-500",
  },
  {
    id: "starter-plan-annual",
    name: "My Biz Suite",
    subtitle: "Starter Plan — Annual",
    price: 970,
    originalPrice: 1164,
    discount: "2 months free",
    badge: "Subscription",
    badgeColor: "bg-purple-100 text-purple-700",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663082761896/bCQmYZAZoFJJDBdCQv7LiE/starter-plan_33c89f80.webp",
    description: "The full Starter Plan billed annually — save the equivalent of 2 months compared to the monthly rate. Everything you need to capture leads, manage conversations, and automate your business.",
    type: "subscription",
    buyUrl: "https://links.mybizsuite.com/payment-link/69a24e983413b530ebfab14b",
    icon: ShoppingCart,
    iconColor: "text-orange-500",
  },
  {
    id: "growth-stack",
    name: "My Biz Suite",
    subtitle: "Growth Stack",
    price: 397,
    originalPrice: 597,
    discount: "34% off",
    badge: "Subscription",
    badgeColor: "bg-purple-100 text-purple-700",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663082761896/bCQmYZAZoFJJDBdCQv7LiE/growth-stack_d864b2f7.webp",
    description: "The full Growth Stack with AI-powered tools, advanced automations, and everything in the Starter Plan — built for businesses ready to scale.",
    type: "subscription",
    buyUrl: "https://links.mybizsuite.com/payment-link/69a24f5784b2d71d31579a67",
    icon: ShoppingCart,
    iconColor: "text-purple-600",
    featured: true,
  },
  {
    id: "growth-stack-annual",
    name: "My Biz Suite",
    subtitle: "Growth Stack — Annual",
    price: 3970,
    originalPrice: 4764,
    discount: "2 months free",
    badge: "Subscription",
    badgeColor: "bg-purple-100 text-purple-700",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663082761896/bCQmYZAZoFJJDBdCQv7LiE/growth-stack-annual_4900abef.png",
    description: "The full Growth Stack billed annually — save the equivalent of 2 months compared to the monthly rate. AI assistants, done-for-you setup, and advanced automations to scale fast.",
    type: "subscription",
    buyUrl: "https://links.mybizsuite.com/payment-link/69a24ffd3413b51459fab2c8",
    icon: ShoppingCart,
    iconColor: "text-purple-600",
    featured: true,
  },
  {
    id: "consulting",
    name: "Business Consulting with Patrick",
    subtitle: "One Hour",
    price: 125,
    badge: "Service",
    badgeColor: "bg-orange-100 text-orange-700",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663082761896/bCQmYZAZoFJJDBdCQv7LiE/consulting_2b42afc8.webp",
    description: "One-on-one strategy session with Patrick Smith. Get personalized guidance on automating your business, setting up My Biz Suite, or growing your revenue.",
    type: "service",
    buyUrl: "https://links.mybizsuite.com/payment-link/69a2526684b2d73dce579d71",
    icon: Users,
    iconColor: "text-orange-500",
  },
  {
    id: "wizard-standard",
    name: "Social Post Wizard",
    subtitle: "Standard Plan",
    price: 197,
    originalPrice: 497,
    discount: "60% off",
    badge: "Subscription",
    badgeColor: "bg-purple-100 text-purple-700",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663082761896/bCQmYZAZoFJJDBdCQv7LiE/wizard-standard_742379c8.webp",
    description: "AI-powered social media content creation. Generate weeks of on-brand posts in minutes — includes a 30-day free trial.",
    type: "subscription",
    trialDays: 30,
    buyUrl: "https://links.mybizsuite.com/payment-link/69471b65b17a074d2bfd149c",
    icon: Wand2,
    iconColor: "text-purple-600",
  },
  {
    id: "wizard-pro",
    name: "Social Post Wizard",
    subtitle: "Pro Plan",
    price: 297,
    originalPrice: 997,
    discount: "70% off",
    badge: "Subscription",
    badgeColor: "bg-purple-100 text-purple-700",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663082761896/bCQmYZAZoFJJDBdCQv7LiE/wizard-pro_7ab768fc.webp",
    description: "Everything in Standard plus advanced AI features, priority content generation, and expanded platform integrations — includes a 30-day free trial.",
    type: "subscription",
    trialDays: 30,
    buyUrl: "https://links.mybizsuite.com/payment-link/69471b65b17a074d2bfd149c",
    icon: Wand2,
    iconColor: "text-orange-500",
  },
  {
    id: "relationship-marketing",
    name: "A Guide to Relationship Marketing",
    price: 14.97,
    badge: "Digital Product",
    badgeColor: "bg-green-100 text-green-700",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663082761896/bCQmYZAZoFJJDBdCQv7LiE/relationship-marketing_26037374.webp",
    description: "A practical guide to building lasting customer relationships that drive repeat business, referrals, and long-term revenue growth.",
    type: "digital",
    buyUrl: "https://links.mybizsuite.com/payment-link/6685aed1253991c75c831ed7",
    icon: BookOpen,
    iconColor: "text-green-600",
  },
  {
    id: "ai-chatbot-prompts",
    name: "AI Chat Bot Prompt Creation",
    price: 147,
    badge: "Service",
    badgeColor: "bg-orange-100 text-orange-700",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663082761896/bCQmYZAZoFJJDBdCQv7LiE/ai-chatbot-prompts_bbfbc8ec.webp",
    description: "Custom AI chatbot prompts crafted specifically for your business. Get a set of high-converting prompts that make your AI assistant sound like you.",
    type: "service",
    buyUrl: BOOKING_URL,
    icon: Bot,
    iconColor: "text-purple-600",
  },
  {
    id: "wizard-diy",
    name: "Social Post Wizard™",
    subtitle: "DIY Plan",
    price: 37,
    originalPrice: 67,
    discount: "45% off",
    badge: "Subscription",
    badgeColor: "bg-purple-100 text-purple-700",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663082761896/bCQmYZAZoFJJDBdCQv7LiE/wizard-diy_9423b370.webp",
    description: "The self-serve entry point to Social Post Wizard. Create AI-powered social content on your own schedule at an unbeatable price.",
    type: "subscription",
    buyUrl: "https://links.mybizsuite.com/payment-link/699698a3e6b91134ffea5797",
    icon: Wand2,
    iconColor: "text-orange-500",
  },
];

const categoryLabels: Record<string, string> = {
  subscription: "Subscription",
  service: "Service",
  digital: "Digital Product",
};

export default function Store() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-16 bg-gradient-hero relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(oklch(1 0 0 / 0.3) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 bg-white/10 text-white/80 text-sm font-700 px-4 py-1.5 rounded-full mb-5 border border-white/20 uppercase tracking-wide">
              <ShoppingCart size={14} />
              My Biz Suite Store
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-900 text-white mb-5">
              Products &amp;{" "}
              <span className="text-gradient-orange">Services</span>
            </h1>
            <p className="text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
              Everything you need to grow your business — from subscriptions and consulting to digital guides and AI tools.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 60L1440 60L1440 15C1200 50 960 60 720 45C480 30 240 8 0 30L0 60Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-900 text-gray-900 mb-3">
              Our Products &amp; Services
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Here you will find products and services that will enhance your business growth through My Biz Suite.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, index) => {
              const Icon = product.icon;
              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  className={`group relative bg-white rounded-2xl border overflow-hidden flex flex-col shadow-sm hover:shadow-lg transition-all duration-300 ${
                    product.featured
                      ? "border-purple-400 ring-2 ring-purple-300 ring-offset-1"
                      : "border-gray-200 hover:border-purple-200"
                  }`}
                >
                  {/* Featured badge */}
                  {product.featured && (
                    <div className="absolute top-3 left-3 z-10 bg-gradient-to-r from-orange-500 to-purple-600 text-white text-[10px] font-800 px-2.5 py-1 rounded-full uppercase tracking-wide shadow">
                      Most Popular
                    </div>
                  )}

                  {/* Trial badge */}
                  {product.trialDays && (
                    <div className="absolute top-3 right-3 z-10 bg-green-500 text-white text-[10px] font-800 px-2.5 py-1 rounded-full uppercase tracking-wide shadow">
                      {product.trialDays}-Day Free Trial
                    </div>
                  )}

                  {/* Product Image */}
                  <div className="relative aspect-square overflow-hidden bg-gray-50">
                    <img
                      src={product.image}
                      alt={`${product.name}${product.subtitle ? ` - ${product.subtitle}` : ""}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col flex-1">
                    {/* Type badge */}
                    <span className={`inline-block text-[10px] font-700 px-2 py-0.5 rounded-full mb-2 w-fit uppercase tracking-wide ${product.badgeColor}`}>
                      {categoryLabels[product.type]}
                    </span>

                    {/* Name */}
                    <h3 className="font-800 text-gray-900 text-base leading-tight mb-0.5">
                      {product.name}
                    </h3>
                    {product.subtitle && (
                      <p className="text-sm font-600 text-purple-600 mb-2">{product.subtitle}</p>
                    )}

                    {/* Description */}
                    <p className="text-gray-500 text-xs leading-relaxed flex-1 mb-4">
                      {product.description}
                    </p>

                    {/* Price */}
                    <div className="flex items-end gap-2 mb-4">
                      <span className="text-2xl font-900 text-gray-900">
                        ${product.price.toFixed(2).replace(".00", "")}
                      </span>
                      {product.originalPrice && (
                        <>
                          <span className="text-sm text-gray-400 line-through mb-0.5">
                            ${product.originalPrice}
                          </span>
                          <span className="text-xs font-700 text-green-600 bg-green-50 px-1.5 py-0.5 rounded-full mb-0.5">
                            {product.discount}
                          </span>
                        </>
                      )}
                    </div>

                    {/* CTA */}
                    <a
                      href={product.buyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-700 transition-all duration-200 ${
                        product.featured
                          ? "text-white shadow-md hover:shadow-lg hover:opacity-90"
                          : "text-white hover:opacity-90"
                      }`}
                      style={{
                        background: product.featured
                          ? "linear-gradient(135deg, oklch(0.70 0.19 42) 0%, oklch(0.55 0.22 290) 100%)"
                          : "linear-gradient(135deg, oklch(0.70 0.19 42) 0%, oklch(0.55 0.19 42) 100%)",
                      }}
                    >
                      <Icon size={15} />
                      {product.type === "service" ? "Book Now" : product.type === "digital" ? "Buy Now" : "Get Started"}
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="py-12 bg-gray-50 border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-6 text-center">
            {[
              { icon: RefreshCw, title: "No Long-Term Contracts", desc: "Cancel or change plans anytime — no lock-in, no penalties." },
              { icon: Tag, title: "Transparent Pricing", desc: "The price you see is the price you pay. No hidden fees, ever." },
              { icon: Users, title: "Guided Onboarding", desc: "Every subscription includes hands-on onboarding support from our team." },
            ].map((item) => {
              const ItemIcon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center gap-2"
                >
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                    <ItemIcon size={18} className="text-orange-500" />
                  </div>
                  <h4 className="font-700 text-gray-900 text-sm">{item.title}</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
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
              Not Sure Which Product Is Right for You?
            </h2>
            <p className="text-gray-500 text-lg mb-8">
              Book a free strategy call with Patrick and we'll find the perfect fit for your business goals.
            </p>
            <Button
              asChild
              size="lg"
              className="text-white font-700 px-8 rounded-xl shadow-xl"
              style={{ background: "linear-gradient(135deg, oklch(0.70 0.19 42) 0%, oklch(0.55 0.19 42) 100%)" }}
            >
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Book a Free Strategy Call <ArrowRight size={18} className="ml-2" />
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
