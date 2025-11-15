import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const practiceAreas = [
    { label: "Immigration Law", path: "/practice-areas/immigration" },
    { label: "Social Security Disability", path: "/practice-areas/social-security" },
    { label: "Personal Injury", path: "/practice-areas/personal-injury" },
  ];

  const quickLinks = [
    { label: "Attorney", path: "/attorney" },
    { label: "F.A.Q", path: "/faq" },
    { label: "Testimonials", path: "/testimonials" },
    { label: "Useful Links", path: "/useful-links" },
  ];

  return (
    <footer className="border-t border-border bg-muted">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* About */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-primary">
              Law Offices of Nazanin Mazgani
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Providing compassionate and experienced legal representation in immigration law, Social Security disability, and personal injury cases.
            </p>
          </div>

          {/* Practice Areas */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-foreground">Practice Areas</h3>
            <ul className="space-y-2">
              {practiceAreas.map((area) => (
                <li key={area.path}>
                  <Link
                    to={area.path}
                    className="text-sm text-muted-foreground hover:text-accent transition-colors"
                  >
                    {area.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-foreground">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-muted-foreground hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-foreground">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
                <span className="text-sm text-muted-foreground">
                  11400 W. Olympic Blvd, Suite 200<br />Los Angeles, CA 90064
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-4 w-4 flex-shrink-0 text-accent" />
                <a
                  href="tel:3108920820"
                  className="text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  (310) 892-0820
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-4 w-4 flex-shrink-0 text-accent" />
                <a
                  href="mailto:mazganilaw@gmail.com"
                  className="text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  mazganilaw@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-border pt-8">
          <div className="flex flex-col items-center justify-between space-y-4 text-center text-sm text-muted-foreground md:flex-row md:space-y-0 md:text-left">
            <p>
              © {currentYear} Law Offices of Nazanin Mazgani. All rights reserved.
            </p>
            <p className="text-xs">
              Disclaimer: The information on this website is for general information purposes only and does not create an attorney-client relationship.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
