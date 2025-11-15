import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Attorney", path: "/attorney" },
    { label: "Practice Areas", path: "/practice-areas" },
    { label: "F.A.Q", path: "/faq" },
    { label: "Testimonials", path: "/testimonials" },
    { label: "Useful Links", path: "/useful-links" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-xl font-bold text-primary md:text-2xl">
              Law Offices of
              <br />
              <span className="text-accent">Nazanin Mazgani</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center space-x-6 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="text-sm font-medium text-foreground transition-colors hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Phone & CTA */}
          <div className="hidden items-center space-x-4 lg:flex">
            <a
              href="tel:3108920820"
              className="flex items-center space-x-2 text-sm font-semibold text-primary hover:text-accent"
            >
              <Phone className="h-4 w-4" />
              <span>(310) 892-0820</span>
            </a>
            <Button asChild variant="default" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link to="/contact">Schedule Consultation</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-foreground" />
            ) : (
              <Menu className="h-6 w-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="border-t border-border py-4 lg:hidden">
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-foreground hover:bg-muted"
                >
                  {item.label}
                </Link>
              ))}
              <div className="border-t border-border pt-3">
                <a
                  href="tel:3108920820"
                  className="flex items-center justify-center space-x-2 px-4 py-2 text-sm font-semibold text-accent"
                >
                  <Phone className="h-4 w-4" />
                  <span>(310) 892-0820</span>
                </a>
                <div className="px-4 pt-2">
                  <Button asChild variant="default" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                    <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
                      Schedule Consultation
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
