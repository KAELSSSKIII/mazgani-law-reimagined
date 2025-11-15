import { Phone, MapPin, Globe } from "lucide-react";

const TopBanner = () => {
  return (
    <div className="w-full bg-[#f7f7f7] border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex h-[38px] items-center justify-between text-xs">
          {/* Left: Language Selector */}
          <div className="flex items-center gap-2">
            <Globe className="h-3.5 w-3.5 text-muted-foreground" />
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              Language: English
            </button>
          </div>

          {/* Right: Contact Info & CTA */}
          <div className="flex items-center gap-4">
            <a
              href="tel:+13108920820"
              className="hidden sm:flex items-center gap-1.5 text-foreground hover:text-primary transition-colors font-medium"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>(310) 892-0820</span>
            </a>
            
            <div className="hidden md:flex items-center gap-1.5 text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" />
              <span>11400 W. Olympic Blvd, Suite 200, Los Angeles, CA 90064</span>
            </div>

            <a
              href="/contact"
              className="hidden lg:inline-flex items-center px-3 py-1 bg-accent text-accent-foreground rounded text-xs font-medium hover:bg-accent/90 transition-colors"
            >
              Schedule Consultation
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBanner;
