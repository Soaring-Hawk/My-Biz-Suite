import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  CheckCircle2, ArrowRight, Quote, Zap, Heart, Lightbulb, Shield, TrendingUp, Users
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PATRICK_PHOTO = "https://d2xsxph8kpxj0f.cloudfront.net/310519663082761896/bCQmYZAZoFJJDBdCQv7LiE/patrick-smith_a0e8b9bd.jpg";
const LOGO_URL = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663082761896/MdwAgqKbQdEbcBVJ.png";

const values = [
  {
    icon: Zap,
    title: "Efficiency First",
    description: "Every business deserves tools that work as hard as they do. We eliminate complexity so you can focus on what matters — your customers.",
    color: "bg-orange-100",
    iconColor: "text-orange-500",
  },
  {
    icon: Heart,
    title: "Relationship Marketing",
    description: "Since the 90s, Patrick has championed the principle that lasting business growth is built on genuine relationships — not just transactions.",
    color: "bg-purple-100",
    iconColor: "text-purple-600",
  },
  {
    icon: Lightbulb,
    title: "AI with a Human Touch",
    description: "Cutting-edge AI tools paired with decades of real-world marketing experience. Powerful technology that still feels personal.",
    color: "bg-orange-100",
    iconColor: "text-orange-500",
  },
  {
    icon: Shield,
    title: "Integrity in Everything",
    description: "No hidden fees. No confusing contracts. No bait-and-switch pricing. Transparent, honest business relationships built on trust and results.",
    color: "bg-purple-100",
    iconColor: "text-purple-600",
  },
];

const philosophy = [
  {
    icon: TrendingUp,
    title: "Organize & Optimize",
    description: "Clarify your business model and build systems that scale without chaos.",
  },
  {
    icon: Zap,
    title: "Automate the Busy Work",
    description: "Free up your time and reduce costs by letting AI handle the repetitive tasks.",
  },
  {
    icon: Users,
    title: "Build for Independence",
    description: "Create a business that runs without your daily presence — so you own it, it doesn't own you.",
  },
];

const stats = [
  { value: "40+", label: "Years of Marketing Experience" },
  { value: "70+", label: "Platform Tools" },
  { value: "Multi-State", label: "Real Estate Success" },
  { value: "4.9★", label: "Average Client Rating" },
];

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-20 bg-gradient-hero relative overflow-hidden">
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
            <span className="inline-block bg-white/10 text-white/80 text-sm font-700 px-4 py-1.5 rounded-full mb-5 border border-white/20 uppercase tracking-wide">
              About Us
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-900 text-white mb-5">
              Meet the{" "}
              <span className="text-gradient-orange">Growth Architect</span>{" "}
              Behind My Biz Suite
            </h1>
            <p className="text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
              From managing 100-door truck docks to building multi-state real estate firms — Patrick K Smith brings four decades of real-world business experience to every client relationship.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 60L1440 60L1440 15C1200 50 960 60 720 45C480 30 240 8 0 30L0 60Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white border-b border-gray-100 -mt-2">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="text-3xl lg:text-4xl font-900 text-gradient-brand mb-1">{stat.value}</div>
                <div className="text-gray-500 text-sm font-500">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Profile Section */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl max-w-md mx-auto lg:mx-0">
                <img
                  src={PATRICK_PHOTO}
                  alt="Patrick K Smith — Growth Architect & CMO"
                  className="w-full h-auto object-cover"
                />
                {/* Name badge overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gray-950/90 to-transparent p-6">
                  <p className="text-white font-900 text-xl">Patrick K Smith</p>
                  <p className="text-orange-400 font-600 text-sm">Growth Architect & CMO</p>
                </div>
              </div>
              {/* Decorative accent */}
              <div
                className="absolute -bottom-6 -right-6 w-40 h-40 rounded-full opacity-20 -z-10"
                style={{ background: "radial-gradient(circle, oklch(0.70 0.19 42), transparent)" }}
              />
            </motion.div>

            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <span className="inline-block bg-orange-50 text-orange-600 text-sm font-700 px-4 py-1.5 rounded-full mb-5 uppercase tracking-wide">
                From the Truck Dock to Multi-State Success
              </span>
              <h2 className="text-3xl sm:text-4xl font-900 text-gray-900 mb-6 leading-tight">
                I Don't Just Teach Marketing —{" "}
                <span className="text-gradient-brand">I Architect Growth Systems</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                With a career spanning from managing 100-door truck docks to building multi-state real estate firms averaging millions in annual sales, I know what it takes to scale a business in the real world — not just in a boardroom.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                My Biz Suite isn't just a platform I sell — it's the operating system I built to solve the exact problems I faced as a business owner. Every tool, every workflow, and every automation was designed with one goal: to give you back your time and your freedom.
              </p>

              {/* Client quote */}
              <div className="relative bg-gradient-to-br from-purple-50 to-orange-50 rounded-2xl p-6 border border-purple-100">
                <Quote size={24} className="text-purple-300 mb-3" />
                <p className="text-gray-700 italic leading-relaxed font-500 mb-3">
                  "I can't believe what you've done for me. It's so much better than anything I could have imagined."
                </p>
                <p className="text-gray-400 text-sm font-600">— Recent Client</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-gradient-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block bg-purple-50 text-purple-700 text-sm font-700 px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
              The Philosophy
            </span>
            <h2 className="text-3xl sm:text-4xl font-900 text-gray-900 mb-4">
              AI with a{" "}
              <span className="text-gradient-brand">Human Touch</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
              I believe a business should serve its owner, not the other way around. By combining the "Relationship Marketing" principles I've championed since the 90s with today's cutting-edge AI tools, I help business owners achieve real freedom.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {philosophy.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center mx-auto mb-4">
                  <item.icon size={22} className="text-orange-500" />
                </div>
                <h3 className="text-lg font-800 text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>

          {/* The Result */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl overflow-hidden shadow-xl"
            style={{ background: "linear-gradient(135deg, oklch(0.20 0.12 300) 0%, oklch(0.14 0.08 300) 100%)" }}
          >
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="p-10 lg:p-14 flex flex-col justify-center">
                <span className="inline-block bg-white/10 text-white/80 text-xs font-700 px-3 py-1 rounded-full mb-5 uppercase tracking-widest border border-white/20">
                  The Result
                </span>
                <h3 className="text-3xl font-900 text-white mb-4">
                  Freedom — on Your Terms
                </h3>
                <p className="text-white/70 leading-relaxed mb-6">
                  Whether you want to scale your impact or prepare your business for a future sale, I provide the C-suite leadership you need to get there. You bring the vision — I'll build the system.
                </p>
                <div className="space-y-3">
                  {[
                    "Scale your impact without scaling your workload",
                    "Build a business that runs independently of you",
                    "Prepare your business for a future exit or sale",
                    "Get C-suite strategy at a small business price",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-white/80 text-sm">
                      <CheckCircle2 size={15} className="text-orange-400 shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-10 lg:p-14 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-white/10">
                <img src={LOGO_URL} alt="My Biz Suite" className="h-12 w-auto object-contain brightness-0 invert mb-8 opacity-80" />
                <blockquote className="text-white/90 text-xl font-500 leading-relaxed italic mb-6">
                  "A business should serve its owner, not the other way around."
                </blockquote>
                <div className="flex items-center gap-3">
                  <img
                    src={PATRICK_PHOTO}
                    alt="Patrick K Smith"
                    className="w-11 h-11 rounded-full object-cover object-top border-2 border-orange-400"
                  />
                  <div>
                    <div className="text-white font-700 text-sm">Patrick K Smith</div>
                    <div className="text-white/50 text-xs">Growth Architect & CMO</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block bg-orange-50 text-orange-600 text-sm font-700 px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
              Our Values
            </span>
            <h2 className="text-3xl sm:text-4xl font-900 text-gray-900">
              What We Stand For
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className={`w-11 h-11 rounded-xl ${value.color} flex items-center justify-center mb-4`}>
                  <value.icon size={20} className={value.iconColor} />
                </div>
                <h3 className="text-base font-800 text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — Kitchen Table Conversation */}
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 50%, oklch(0.70 0.19 42 / 0.4) 0%, transparent 60%), radial-gradient(circle at 70% 50%, oklch(0.38 0.19 300 / 0.4) 0%, transparent 60%)",
          }}
        />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-white/10 text-white/80 text-sm font-700 px-4 py-1.5 rounded-full mb-5 border border-white/20 uppercase tracking-wide">
              Let's Connect
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-900 text-white mb-5">
              Ready for a{" "}
              <span className="text-gradient-orange">"Kitchen Table"</span>{" "}
              Conversation?
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-4 max-w-xl mx-auto">
              No sales pitch. No pressure. Just a real conversation about your business, your goals, and whether My Biz Suite is the right fit for you.
            </p>
            <p className="text-white/50 text-sm mb-8 max-w-lg mx-auto">
              Every member is backed by our <a href="/support" className="text-white/80 underline underline-offset-2 hover:text-white">Member Support Stack</a> — guided setup, AI-powered help, live community training with Patrick, and more.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://meetpatricksmith.com/" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  className="bg-orange-500 hover:bg-orange-600 text-white font-700 px-8 py-3 rounded-xl shadow-lg hover:shadow-orange-500/30 transition-all duration-200"
                >
                  Let's Connect <ArrowRight size={16} className="ml-2" />
                </Button>
              </a>
              <Link href="/pricing">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 font-700 px-8 py-3 rounded-xl bg-white/5"
                >
                  View Pricing
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
