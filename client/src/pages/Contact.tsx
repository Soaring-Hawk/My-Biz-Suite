import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail, Phone, MessageSquare, Clock, CheckCircle2, ArrowRight,
  Send, MapPin, Calendar, Headphones, BookOpen
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const contactMethods = [
  {
    icon: Mail,
    title: "Email Support",
    description: "Send us a message and we'll respond within a few hours.",
    value: "support@mybizsuite.com",
    href: "mailto:support@mybizsuite.com",
    color: "bg-orange-100",
    iconColor: "text-orange-500",
  },
  {
    icon: Phone,
    title: "Phone Support",
    description: "Talk to a real human on our team during business hours.",
    value: "1-800-MY-BIZ-SUITE",
    href: "tel:+18005551234",
    color: "bg-purple-100",
    iconColor: "text-purple-600",
  },
  {
    icon: MessageSquare,
    title: "Live Chat",
    description: "Chat with our AI support bot 24/7 or a human during business hours.",
    value: "Start a Chat",
    href: "#",
    color: "bg-orange-100",
    iconColor: "text-orange-500",
  },
  {
    icon: Calendar,
    title: "Book a Demo",
    description: "Schedule a personalized walkthrough of the platform.",
    value: "Schedule Now",
    href: "#",
    color: "bg-purple-100",
    iconColor: "text-purple-600",
  },
];

const supportOptions = [
  { icon: Headphones, title: "24/7 AI Chat Support", desc: "Instant answers around the clock." },
  { icon: BookOpen, title: "Knowledge Base", desc: "Hundreds of tutorials and guides." },
  { icon: Clock, title: "Office Hours", desc: "Live weekly Q&A with our team." },
  { icon: CheckCircle2, title: "Free Business Audit", desc: "Personalized review of your tech stack." },
];

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  business: string;
  subject: string;
  message: string;
};

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    business: "",
    subject: "general",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSubmitting(false);
    setSubmitted(true);
  };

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
              Get in Touch
            </span>
            <h1 className="text-4xl sm:text-5xl font-900 text-white mb-4">
              We're Here to{" "}
              <span className="text-gradient-orange">Help You Grow</span>
            </h1>
            <p className="text-lg text-white/70 max-w-xl mx-auto">
              Whether you have a question, need a demo, or want to explore the right plan for your business — our team is ready to help.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 60L1440 60L1440 15C1200 50 960 60 720 45C480 30 240 8 0 30L0 60Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-14 bg-white border-b border-gray-100 -mt-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <motion.a
                  key={method.title}
                  href={method.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="block p-5 rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all duration-300 group"
                >
                  <div className={`w-10 h-10 rounded-lg ${method.color} flex items-center justify-center mb-3`}>
                    <Icon size={20} className={method.iconColor} />
                  </div>
                  <h3 className="font-700 text-gray-900 text-sm mb-1">{method.title}</h3>
                  <p className="text-gray-400 text-xs mb-2 leading-relaxed">{method.description}</p>
                  <span className={`text-sm font-600 ${method.iconColor} group-hover:underline`}>{method.value}</span>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Left: Info */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-2xl font-900 text-gray-900 mb-4">
                  Let's Start a Conversation
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-8">
                  Whether you're a solo-preneur just getting started or a growing business ready to scale, we'd love to learn about your goals and show you how My Biz Suite can help.
                </p>

                {/* Support Options */}
                <div className="space-y-4 mb-8">
                  <h3 className="font-700 text-gray-900 text-sm uppercase tracking-wide">Support Resources</h3>
                  {supportOptions.map(({ icon: Icon, title, desc }) => (
                    <div key={title} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center shrink-0">
                        <Icon size={16} className="text-purple-600" />
                      </div>
                      <div>
                        <div className="text-sm font-600 text-gray-900">{title}</div>
                        <div className="text-xs text-gray-400">{desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Hours */}
                <div className="bg-gray-50 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Clock size={16} className="text-orange-500" />
                    <span className="font-700 text-gray-900 text-sm">Business Hours</span>
                  </div>
                  <div className="space-y-1.5 text-sm text-gray-500">
                    <div className="flex justify-between">
                      <span>Monday – Friday</span>
                      <span className="font-600 text-gray-700">9am – 6pm EST</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span className="font-600 text-gray-700">10am – 3pm EST</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span className="font-600 text-gray-700">Closed</span>
                    </div>
                    <div className="pt-2 border-t border-gray-200 text-xs text-gray-400">
                      AI chat support available 24/7
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm p-7 lg:p-8"
              >
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 size={32} className="text-green-500" />
                    </div>
                    <h3 className="text-xl font-800 text-gray-900 mb-2">Message Sent!</h3>
                    <p className="text-gray-500 text-sm max-w-xs mx-auto">
                      Thank you for reaching out. A member of our team will be in touch within a few hours.
                    </p>
                    <Button
                      onClick={() => setSubmitted(false)}
                      variant="outline"
                      className="mt-6 border-purple-200 text-purple-700 hover:bg-purple-50 font-700 rounded-xl"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <>
                    <h3 className="text-lg font-800 text-gray-900 mb-6">Send Us a Message</h3>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      {/* Name Row */}
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="firstName" className="text-sm font-600 text-gray-700 mb-1.5 block">
                            First Name <span className="text-red-400">*</span>
                          </Label>
                          <Input
                            id="firstName"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            required
                            placeholder="John"
                            className="rounded-xl border-gray-200 focus:border-purple-400 focus:ring-purple-400"
                          />
                        </div>
                        <div>
                          <Label htmlFor="lastName" className="text-sm font-600 text-gray-700 mb-1.5 block">
                            Last Name <span className="text-red-400">*</span>
                          </Label>
                          <Input
                            id="lastName"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            required
                            placeholder="Smith"
                            className="rounded-xl border-gray-200 focus:border-purple-400 focus:ring-purple-400"
                          />
                        </div>
                      </div>

                      {/* Email & Phone */}
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="email" className="text-sm font-600 text-gray-700 mb-1.5 block">
                            Email Address <span className="text-red-400">*</span>
                          </Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="john@company.com"
                            className="rounded-xl border-gray-200 focus:border-purple-400 focus:ring-purple-400"
                          />
                        </div>
                        <div>
                          <Label htmlFor="phone" className="text-sm font-600 text-gray-700 mb-1.5 block">
                            Phone Number
                          </Label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="(555) 123-4567"
                            className="rounded-xl border-gray-200 focus:border-purple-400 focus:ring-purple-400"
                          />
                        </div>
                      </div>

                      {/* Business & Subject */}
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="business" className="text-sm font-600 text-gray-700 mb-1.5 block">
                            Business Name
                          </Label>
                          <Input
                            id="business"
                            name="business"
                            value={formData.business}
                            onChange={handleChange}
                            placeholder="Acme Services LLC"
                            className="rounded-xl border-gray-200 focus:border-purple-400 focus:ring-purple-400"
                          />
                        </div>
                        <div>
                          <Label htmlFor="subject" className="text-sm font-600 text-gray-700 mb-1.5 block">
                            How Can We Help?
                          </Label>
                          <select
                            id="subject"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            className="w-full h-10 px-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400"
                          >
                            <option value="general">General Inquiry</option>
                            <option value="demo">Request a Demo</option>
                            <option value="pricing">Pricing Question</option>
                            <option value="support">Technical Support</option>
                            <option value="enterprise">Enterprise Inquiry</option>
                            <option value="partnership">Partnership</option>
                          </select>
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <Label htmlFor="message" className="text-sm font-600 text-gray-700 mb-1.5 block">
                          Message <span className="text-red-400">*</span>
                        </Label>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={4}
                          placeholder="Tell us about your business and what you're looking to achieve..."
                          className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400 resize-none"
                        />
                      </div>

                      <Button
                        type="submit"
                        disabled={submitting}
                        className="w-full text-white font-700 py-3 rounded-xl shadow-md hover:shadow-lg transition-all"
                        style={{ background: "linear-gradient(135deg, oklch(0.38 0.19 300) 0%, oklch(0.28 0.17 300) 100%)" }}
                      >
                        {submitting ? (
                          <span className="flex items-center gap-2">
                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Sending...
                          </span>
                        ) : (
                          <span className="flex items-center gap-2">
                            <Send size={16} />
                            Send Message
                          </span>
                        )}
                      </Button>

                      <p className="text-xs text-gray-400 text-center">
                        By submitting this form, you agree to our{" "}
                        <a href="#" className="text-purple-600 hover:underline">Privacy Policy</a>.
                        We'll never share your information.
                      </p>
                    </form>
                  </>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-14 bg-gradient-section">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl sm:text-3xl font-900 text-gray-900 mb-3">
              Ready to Get Started Right Now?
            </h2>
            <p className="text-gray-500 mb-6">
              Don't wait — start your free account and see the platform for yourself.
            </p>
            <Button
              asChild
              size="lg"
              className="text-white font-700 px-8 rounded-xl shadow-lg"
              style={{ background: "linear-gradient(135deg, oklch(0.70 0.19 42) 0%, oklch(0.55 0.19 42) 100%)" }}
            >
              <a href="https://links.mybizsuite.com/widget/booking/ZAO9vhE9APGcpIUUDXYW" target="_blank" rel="noopener noreferrer">
                Learn More <ArrowRight size={18} className="ml-2" />
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
