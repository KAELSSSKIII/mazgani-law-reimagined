import { Phone } from "lucide-react";

const TopBanner = () => {
  return (
    <div className="top-banner w-full bg-gradient-to-r from-blue-50 via-blue-100 to-blue-50 border-b-2 border-primary py-3 px-4">
      {/* Desktop Layout */}
      <div className="container mx-auto hidden md:flex items-center justify-between">
        {/* Left: Logo and Firm Name */}
        <div className="flex items-center gap-3">
          <div className="text-primary text-3xl font-bold">⚖️</div>
          <div>
            <div className="text-sm font-medium text-foreground">Law Offices of</div>
            <div className="text-xl font-bold text-primary">Nazanin Mazgani</div>
          </div>
        </div>

        {/* Right: Google Translate + Contact Info */}
        <div className="flex flex-col items-end gap-1">
          {/* Google Translate Widget Placeholder */}
          <div className="bg-white border border-border rounded px-3 py-1 text-xs flex items-center gap-2 mb-1">
            <span className="text-muted-foreground">🌐 PUMILI NG WIKA</span>
            <span className="text-muted-foreground">▼</span>
          </div>
          
          {/* Call Us Now */}
          <div className="text-right">
            <div className="text-sm font-semibold text-foreground">CALL US NOW!</div>
            <a 
              href="tel:+13108920820" 
              className="text-2xl font-bold text-accent hover:underline inline-flex items-center gap-1"
            >
              <Phone className="h-5 w-5" />
              (310) 892-0820
            </a>
            <div className="text-xs text-muted-foreground">
              11400 W. Olympic Boulevard, Suite 200<br />
              Los Angeles, California 90064
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="container mx-auto md:hidden flex flex-col items-center gap-2 text-center">
        <div className="flex items-center gap-2 mb-2">
          <div className="text-primary text-2xl font-bold">⚖️</div>
          <div>
            <div className="text-xs font-medium text-foreground">Law Offices of</div>
            <div className="text-base font-bold text-primary">Nazanin Mazgani</div>
          </div>
        </div>
        <div className="bg-white border border-border rounded px-3 py-1 text-xs">
          <span className="text-muted-foreground">🌐 Select Language ▼</span>
        </div>
        <div className="text-sm font-semibold text-foreground">CALL US NOW!</div>
        <a 
          href="tel:+13108920820" 
          className="text-xl font-bold text-accent hover:underline inline-flex items-center gap-1"
        >
          <Phone className="h-4 w-4" />
          (310) 892-0820
        </a>
        <div className="text-xs text-muted-foreground">
          11400 W. Olympic Blvd, Suite 200<br />Los Angeles, CA 90064
        </div>
      </div>
    </div>
  );
};

export default TopBanner;
