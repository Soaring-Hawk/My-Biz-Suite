import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown, Mic, MessageSquare, LayoutTemplate, FileText, GitBranch, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const LOGO_URL = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663082761896/MdwAgqKbQdEbcBVJ.png";

const aiToolsLinks = [
  {
    label: "Content AI",
    href: "/ai-tools/content-ai",
    desc: "Write emails, posts & blogs with AI",
    icon: FileText,
  },
  {
    label: "Conversation AI",
    href: "/ai-tools/conversation-ai",
    desc: "AI chat across SMS, social & web",
    icon: MessageSquare,
  },
  {
    label: "Funnel AI",
    href: "/ai-tools/funnel-builder",
    desc: "Build funnels & websites with AI",
    icon: LayoutTemplate,
  },
  {
    label: "Reviews AI",
    href: "/ai-tools/reviews-ai",
    desc: "Automate your reputation 24/7",
    icon: Star,
  },
  {
    label: "Voice AI",
    href: "/ai-tools/voice-ai",
    desc: "Your 24/7 AI receptionist",
    icon: Mic,
  },
  {
    label: "Workflow AI",
    href: "/ai-tools/workflow-ai",
    desc: "Automate your business in plain English",
    icon: GitBranch,
  },
  // Future AI tools can be added here
];

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  // AI Tools dropdown is inserted here in the JSX
  { label: "Growth Stack", href: "/growth-stack" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Store", href: "/store" },
  { label: "Contact", href: "/contact" },
];
const navLinksBeforeAI = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
];
const navLinksAfterAI = [
  { label: "Growth Stack", href: "/growth-stack" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Store", href: "/store" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [aiDropdownOpen, setAiDropdownOpen] = useState(false);
  const [mobileAiOpen, setMobileAiOpen] = useState(false);
  const [location] = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isHomePage = location === "/";
  const isOnAiTool = location.startsWith("/ai-tools");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setAiDropdownOpen(false);
  }, [location]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setAiDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navBg = isHomePage
    ? scrolled
      ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
      : "bg-transparent"
    : "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100";

  const linkColor = isHomePage && !scrolled
    ? "text-white/90 hover:text-white"
    : "text-gray-700 hover:text-purple-700";

  const activeLinkClass = isHomePage && !scrolled
    ? "bg-white/15 text-white"
    : "bg-purple-50 text-purple-700";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <img
              src={LOGO_URL}
              alt="My Biz Suite"
              className="h-10 md:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinksBeforeAI.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-600 transition-all duration-200 ${linkColor} ${
                  location === link.href ? activeLinkClass : ""
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* AI Tools Dropdown — between Features and Growth Stack */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setAiDropdownOpen((v) => !v)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-600 transition-all duration-200 ${linkColor} ${
                  isOnAiTool ? activeLinkClass : ""
                }`}
              >
                AI Tools
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${aiDropdownOpen ? "rotate-180" : ""}`}
                />
              </button>

              {/* Dropdown Panel */}
              {aiDropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50">
                  <div className="p-2">
                    {aiToolsLinks.map((tool) => (
                      <Link
                        key={tool.href}
                        href={tool.href}
                        className={`flex items-start gap-3 px-3 py-3 rounded-xl transition-colors duration-150 hover:bg-orange-50 group ${
                          location === tool.href ? "bg-orange-50" : ""
                        }`}
                      >
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shrink-0 shadow-sm">
                          <tool.icon size={14} className="text-white" />
                        </div>
                        <div>
                          <p className="text-sm font-700 text-gray-900 group-hover:text-orange-600 transition-colors">{tool.label}</p>
                          <p className="text-xs text-gray-500">{tool.desc}</p>
                        </div>
                      </Link>
                    ))}
                    <div className="border-t border-gray-100 mt-2 pt-2 px-3 pb-1">
                      <p className="text-xs text-gray-400 font-500">More AI tools coming soon</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {navLinksAfterAI.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-600 transition-all duration-200 ${linkColor} ${
                  location === link.href ? activeLinkClass : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              asChild
              className="text-white font-700 px-6 py-2.5 rounded-xl shadow-lg hover:shadow-orange-200/50 hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5"
              style={{
                background: "linear-gradient(135deg, oklch(0.70 0.19 42) 0%, oklch(0.55 0.19 42) 100%)",
              }}
            >
              <a href="https://app.mybizsuite.com" target="_blank" rel="noopener noreferrer">
                Log In
              </a>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className={`md:hidden p-2 rounded-lg transition-colors ${
              isHomePage && !scrolled ? "text-white hover:bg-white/10" : "text-gray-700 hover:bg-gray-100"
            }`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            {navLinksBeforeAI.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block px-4 py-3 rounded-xl text-sm font-600 transition-colors ${
                  location === link.href
                    ? "bg-purple-50 text-purple-700"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile AI Tools — between Features and Growth Stack */}
            <div>
              <button
                onClick={() => setMobileAiOpen((v) => !v)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-600 transition-colors ${
                  isOnAiTool ? "bg-orange-50 text-orange-600" : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                AI Tools
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${mobileAiOpen ? "rotate-180" : ""}`}
                />
              </button>
              {mobileAiOpen && (
                <div className="ml-4 mt-1 space-y-1">
                  {aiToolsLinks.map((tool) => (
                    <Link
                      key={tool.href}
                      href={tool.href}
                      className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-colors ${
                        location === tool.href
                          ? "bg-orange-50 text-orange-600 font-600"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      <div className="w-6 h-6 rounded-md bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shrink-0">
                        <tool.icon size={12} className="text-white" />
                      </div>
                      {tool.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {navLinksAfterAI.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block px-4 py-3 rounded-xl text-sm font-600 transition-colors ${
                  location === link.href
                    ? "bg-purple-50 text-purple-700"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="pt-2">
              <Button
                asChild
                className="w-full text-white font-700 py-3 rounded-xl"
                style={{
                  background: "linear-gradient(135deg, oklch(0.70 0.19 42) 0%, oklch(0.55 0.19 42) 100%)",
                }}
              >
                <a href="https://app.mybizsuite.com" target="_blank" rel="noopener noreferrer">
                  Log In
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
