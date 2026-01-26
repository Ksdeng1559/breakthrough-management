import { Link } from "react-router-dom";
import { Phone, Mail, Linkedin, MapPin } from "lucide-react";

const quickLinks = [
  { label: "About", path: "/about" },
  { label: "Team", path: "/team" },
  { label: "Portfolio", path: "/portfolio" },
];

const resources = [
  { label: "Investment Terms", path: "/gold-fund-i" },
  { label: "For Investors", path: "/for-investors" },
  { label: "FAQ", path: "/for-investors#faq" },
];

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                <span className="font-serif font-bold text-accent-foreground text-xl">B</span>
              </div>
              <div>
                <span className="font-serif font-semibold text-lg tracking-tight">
                  Breakthrough
                </span>
                <span className="block text-xs text-primary-foreground/70 tracking-wide uppercase">
                  Management
                </span>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/70 leading-relaxed mb-6">
              Mining Without Waste.<br />
              Investing Without Compromise.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-6">Resources</h4>
            <ul className="space-y-3">
              {resources.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-6">Connect</h4>
            <ul className="space-y-4">
              <li>
                <p className="text-sm text-primary-foreground/70 mb-1">Andrew Ferguson, CEO</p>
              </li>
              <li>
                <a
                  href="tel:509-902-4623"
                  className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>509-902-4623</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:andrew@breakthroughmanagementllc.com"
                  className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>andrew@breakthroughmanagementllc.com</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2 text-sm text-primary-foreground/70">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>Yakima, Washington</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Compliance Disclaimer */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="text-xs text-primary-foreground/50 text-center mb-6 max-w-4xl mx-auto">
            This website is for informational purposes only and does not constitute an offer to sell securities. 
            Investment opportunities are available only to accredited investors and are subject to offering documents.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/50">
            © {new Date().getFullYear()} Breakthrough Management, LLC. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-primary-foreground/50">
            <Link to="/privacy" className="hover:text-primary-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-primary-foreground transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
