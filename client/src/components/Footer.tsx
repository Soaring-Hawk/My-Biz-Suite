import { Link } from "wouter";
import { Mail, Phone, Facebook, Linkedin, Youtube } from "lucide-react";

const LOGO_URL = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663082761896/MdwAgqKbQdEbcBVJ.png";

const footerLinks = {
  Platform: [
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Growth Stack", href: "/#offer" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Blog", href: "/blog" },
  ],
  Support: [
    { label: "Support & Resources", href: "/support" },
    { label: "Community", href: "https://community.mybizsuite.com" },
    { label: "Contact Us", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-5">
              <img src={LOGO_URL} alt="My Biz Suite" className="h-12 w-auto object-contain brightness-0 invert" />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              The All-In-One Platform for Automated Revenue. Capture leads, convert customers, and scale your business — all from one powerful platform.
            </p>
            {/* Contact Info */}
            <div className="space-y-2.5">
              <a href="mailto:support@mybizsuite.com" className="flex items-center gap-2.5 text-gray-400 hover:text-orange-400 transition-colors text-sm">
                <Mail size={15} className="shrink-0" />
                support@mybizsuite.com
              </a>
              <a href="tel:+19169639292" className="flex items-center gap-2.5 text-gray-400 hover:text-orange-400 transition-colors text-sm">
                <Phone size={15} className="shrink-0" />
                +1 (916) 963-9292
              </a>
              <p className="text-gray-500 text-xs pl-6">M–F, 9am–5pm PST</p>
            </div>
            {/* Social Links */}
            <div className="flex items-center gap-3 mt-6">
              {[
                { icon: Facebook, href: "https://www.facebook.com/mybizsuite", label: "Facebook" },
                { icon: Linkedin, href: "https://www.linkedin.com/company/my-biz-suite", label: "LinkedIn" },
                { icon: Youtube, href: "https://www.youtube.com/@MyBizSuite/", label: "YouTube" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/8 hover:bg-orange-500 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-700 text-sm mb-4 tracking-wide uppercase">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith('http') || link.href.startsWith('tel:') || link.href.startsWith('mailto:') ? (
                      <a
                        href={link.href}
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="text-gray-400 hover:text-orange-400 text-sm transition-colors"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-gray-400 hover:text-orange-400 text-sm transition-colors"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} My Biz Suite. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a href="https://mybizsuite.com/privacy" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">Privacy Policy</a>
            <a href="https://mybizsuite.com/terms" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">Terms of Service</a>
            <a href="https://mybizsuite.com/cookies" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">Cookie Policy</a>
            <a href="/wallet-fees" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">Wallet Fees</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
