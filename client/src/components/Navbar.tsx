import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const LOGO_URL = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663082761896/MdwAgqKbQdEbcBVJ.png";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  const isHomePage = location === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navBg = isHomePage
    ? scrolled
      ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
      : "bg-transparent"
    : "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100";

  const linkColor = isHomePage && !scrolled ? "text-white/90 hover:text-white" : "text-gray-700 hover:text-purple-700";
  const logoFilter = isHomePage && !scrolled ? "" : "";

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
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-600 transition-all duration-200 ${linkColor} ${
                  location === link.href
                    ? isHomePage && !scrolled
                      ? "bg-white/15 text-white"
                      : "bg-purple-50 text-purple-700"
                    : ""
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
              className="bg-gradient-orange text-white font-700 px-6 py-2.5 rounded-xl shadow-lg hover:shadow-orange-200/50 hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5"
              style={{
                background: "linear-gradient(135deg, oklch(0.70 0.19 42) 0%, oklch(0.55 0.19 42) 100%)",
              }}
            >
              <a href="https://app.mybizsuite.com" target="_blank" rel="noopener noreferrer">
                Get Started Free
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
        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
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
                  Get Started Free
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
