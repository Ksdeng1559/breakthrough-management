import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "About", path: "/about" },
  { label: "Investment Approach", path: "/approach" },
  { label: "Team", path: "/team" },
  { label: "Gold Fund I", path: "/gold-fund-i" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "For Investors", path: "/for-investors" },
  { label: "Contact", path: "/contact" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled || !isHomePage
          ? "bg-primary/95 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="section-container">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
              <span className="font-serif font-bold text-accent-foreground text-xl">B</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-serif font-semibold text-primary-foreground text-lg tracking-tight">
                Breakthrough
              </span>
              <span className="block text-xs text-primary-foreground/70 tracking-wide uppercase">
                Management
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.slice(0, 5).map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "relative text-sm font-medium transition-colors duration-200",
                  location.pathname === item.path
                    ? "text-accent"
                    : "text-primary-foreground/80 hover:text-primary-foreground"
                )}
              >
                {item.label}
                {location.pathname === item.path && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-accent" />
                )}
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              to="/contact"
              className="flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>509-902-4623</span>
            </Link>
            <Button asChild variant="gold" size="sm">
              <Link to="/gold-fund-i">Learn About Gold Fund I</Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-primary-foreground"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-primary/98 backdrop-blur-lg border-t border-white/10">
            <div className="section-container py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "py-2 text-lg font-medium transition-colors",
                    location.pathname === item.path
                      ? "text-accent"
                      : "text-primary-foreground/80"
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
                <a
                  href="tel:509-902-4623"
                  className="flex items-center gap-2 text-primary-foreground/80"
                >
                  <Phone className="w-5 h-5" />
                  <span>509-902-4623</span>
                </a>
                <a
                  href="mailto:andrew@breakthroughmanagementllc.com"
                  className="flex items-center gap-2 text-primary-foreground/80"
                >
                  <Mail className="w-5 h-5" />
                  <span>andrew@breakthroughmanagementllc.com</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
