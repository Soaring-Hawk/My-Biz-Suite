import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  Target, Heart, Zap, Users, Award, TrendingUp, CheckCircle2,
  ArrowRight, Star, Shield, Lightbulb, Rocket
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const LOGO_URL = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663082761896/MdwAgqKbQdEbcBVJ.png";

const values = [
  {
    icon: Zap,
    title: "Efficiency First",
    description:
      "We believe every business deserves tools that work as hard as they do. We eliminate complexity so you can focus on what matters — your customers.",
    color: "bg-orange-100",
    iconColor: "text-orange-500",
  },
  {
    icon: Heart,
    title: "Customer Obsessed",
    description:
      "Your success is our success. Every feature we build, every support interaction we have, and every decision we make starts with one question: does this help our customers grow?",
    color: "bg-purple-100",
    iconColor: "text-purple-600",
  },
  {
    icon: Lightbulb,
    title: "Innovation Without Complexity",
    description:
      "We bring cutting-edge AI and automation to small businesses without the enterprise price tag or the learning curve. Powerful tools should be accessible to everyone.",
    color: "bg-orange-100",
    iconColor: "text-orange-500",
  },
  {
    icon: Shield,
    title: "Integrity in Everything",
    description:
      "No hidden fees. No confusing contracts. No bait-and-switch pricing. We believe in transparent, honest business relationships built on trust and results.",
    color: "bg-purple-100",
    iconColor: "text-purple-600",
  },
];

const milestones = [
  {
    year: "The Problem",
    title: "The Duct-Tape Era",
    description:
      "Small businesses were drowning in fragmented software — a CRM here, an email tool there, a separate texting app, a review platform, and a scheduling tool. Each one promised to solve a piece of the puzzle, but together they created chaos, cost, and confusion.",
  },
  {
    year: "The Solution",
    title: "One Platform to Rule Them All",
    description:
      "My Biz Suite was built to be the single, indispensable operating system for small business revenue. By consolidating 70+ tools into one seamless platform, we eliminated the integration headaches and gave business owners their time back.",
  },
  {
    year: "The Edge",
    title: "40 Years of Marketing Experience",
    description:
      "What sets us apart isn't just the technology — it's the expertise behind it. Our team brings nearly four decades of real-world marketing experience to every plan, ensuring you don't just get a platform, you get a proven strategy.",
  },
  {
    year: "Today",
    title: "Serving 500+ Businesses",
    description:
      "Today, hundreds of businesses across the country rely on My Biz Suite to capture leads, build their reputation, and automate their revenue. And we're just getting started.",
  },
];

const stats = [
  { value: "500+", label: "Businesses Served" },
  { value: "40", label: "Years of Marketing Experience" },
  { value: "70+", label: "Platform Tools" },
  { value: "4.9★", label: "Average Customer Rating" },
];

const teamValues = [
  "We answer every support ticket like it's from our most important customer.",
  "We build features that solve real problems, not just impressive demos.",
  "We celebrate every customer win as our own.",
  "We communicate with radical honesty and transparency.",
  "We never stop learning, improving, and innovating.",
];

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "linear-gradient(oklch(1 0 0 / 0.3) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block bg-white/10 text-white/80 text-sm font-700 px-4 py-1.5 rounded-full mb-5 border border-white/20 uppercase tracking-wide">
              Our Story
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-900 text-white mb-5">
              Built for Businesses That{" "}
              <span className="text-gradient-orange">Refuse to Settle</span>
            </h1>
            <p className="text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
              My Biz Suite was born from a simple belief: small businesses deserve enterprise-grade tools without the enterprise price tag, complexity, or learning curve.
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

      {/* Mission */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block bg-orange-50 text-orange-600 text-sm font-700 px-4 py-1.5 rounded-full mb-5 uppercase tracking-wide">
                Our Mission
              </span>
              <h2 className="text-3xl sm:text-4xl font-900 text-gray-900 mb-5">
                We Exist to Give Small Businesses{" "}
                <span className="text-gradient-brand">Their Unfair Advantage</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                For too long, the most powerful marketing and automation tools have been locked behind enterprise price tags that only Fortune 500 companies could afford. My Biz Suite changes that.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our mission is to provide every small and medium-sized business with the same technology, automation, and AI capabilities that the biggest companies in the world use — at a price that makes sense for a growing business.
              </p>
              <div className="space-y-3">
                {[
                  "Capture every lead, even when you're off the clock",
                  "Build a 5-star reputation that markets itself",
                  "Automate the tasks that steal your time",
                  "Grow revenue without growing your headcount",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-gray-700 text-sm">
                    <CheckCircle2 size={16} className="text-orange-500 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative"
            >
              {/* Visual card */}
              <div className="rounded-2xl overflow-hidden shadow-2xl"
                style={{ background: "linear-gradient(135deg, oklch(0.20 0.12 300) 0%, oklch(0.14 0.08 300) 100%)" }}>
                <div className="p-8 lg:p-10">
                  <img src={LOGO_URL} alt="My Biz Suite" className="h-16 w-auto object-contain brightness-0 invert mb-8" />
                  <blockquote className="text-white/90 text-lg font-500 leading-relaxed italic mb-6">
                    "We don't just provide the tools you need to grow your business — we bring nearly 40 years of marketing experience to help you use them effectively."
                  </blockquote>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-700 text-sm">
                      MBS
                    </div>
                    <div>
                      <div className="text-white font-700 text-sm">My Biz Suite Team</div>
                      <div className="text-white/50 text-xs">Founders & Marketing Experts</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Story Timeline */}
      <section className="py-20 bg-gradient-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block bg-purple-50 text-purple-700 text-sm font-700 px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
              Our Story
            </span>
            <h2 className="text-3xl sm:text-4xl font-900 text-gray-900">
              How My Biz Suite{" "}
              <span className="text-gradient-brand">Came to Be</span>
            </h2>
          </div>

          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6 }}
                className="flex gap-5"
              >
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-white text-xs font-700"
                    style={{ background: index % 2 === 0 ? "oklch(0.70 0.19 42)" : "oklch(0.38 0.19 300)" }}>
                    {index + 1}
                  </div>
                  {index < milestones.length - 1 && <div className="w-0.5 flex-1 mt-2 bg-gray-200" />}
                </div>
                <div className="pb-8">
                  <span className="text-xs font-700 uppercase tracking-widest text-orange-500 mb-1 block">{milestone.year}</span>
                  <h3 className="text-lg font-800 text-gray-900 mb-2">{milestone.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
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
              The Principles That{" "}
              <span className="text-gradient-brand">Drive Everything We Do</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-4 p-6 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all duration-300"
                >
                  <div className={`w-12 h-12 rounded-xl ${value.color} flex items-center justify-center shrink-0`}>
                    <Icon size={22} className={value.iconColor} />
                  </div>
                  <div>
                    <h3 className="font-800 text-gray-900 mb-2">{value.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{value.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Commitments */}
      <section className="py-16 lg:py-20"
        style={{ background: "linear-gradient(135deg, oklch(0.20 0.12 300) 0%, oklch(0.14 0.08 300) 100%)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-white/10 text-white/80 text-sm font-700 px-4 py-1.5 rounded-full mb-5 border border-white/20 uppercase tracking-wide">
              Our Commitment to You
            </span>
            <h2 className="text-3xl sm:text-4xl font-900 text-white mb-8">
              This Is How We Show Up{" "}
              <span className="text-gradient-orange">Every Single Day</span>
            </h2>
            <div className="space-y-3 text-left max-w-xl mx-auto mb-10">
              {teamValues.map((item) => (
                <div key={item} className="flex items-start gap-3 text-white/80 text-sm">
                  <CheckCircle2 size={16} className="text-orange-400 shrink-0 mt-0.5" />
                  {item}
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="text-white font-700 px-8 rounded-xl"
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
                className="border-white/30 text-white bg-white/10 hover:bg-white/20 font-600 px-8 rounded-xl"
              >
                <Link href="/contact">Talk to Our Team</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
