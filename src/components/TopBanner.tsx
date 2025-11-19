import { Phone, MapPin, Globe } from "lucide-react";
import { useEffect } from "react";
import bannerBg from "@/assets/banner-bg.jpg";

declare global {
  interface Window {
    google?: {
      translate: {
        TranslateElement: {
          new (config: {
            pageLanguage: string;
            includedLanguages: string;
            layout: number;
            autoDisplay: boolean;
          }, elementId: string): void;
          InlineLayout: {
            SIMPLE: number;
          };
        };
      };
    };
    googleTranslateElementInit?: () => void;
  }
}

const TopBanner = () => {
  useEffect(() => {
    // Initialize Google Translate after component mounts
    const initGoogleTranslate = () => {
      if (
        window.google && 
        window.google.translate && 
        window.google.translate.TranslateElement &&
        window.google.translate.TranslateElement.InlineLayout
      ) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            includedLanguages: 'en,es,zh-CN,ko,vi,tl,ar,fa,am,ru,fr',
            layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
            autoDisplay: false
          },
          'google_translate_element'
        );
      }
    };

    // Check if script is already loaded
    if (
      window.google && 
      window.google.translate &&
      window.google.translate.TranslateElement
    ) {
      initGoogleTranslate();
    } else {
      // Wait for script to load
      window.googleTranslateElementInit = initGoogleTranslate;
    }
  }, []);

  return (
    <div 
      className="w-full border-b border-border relative bg-cover bg-center"
      style={{ backgroundImage: `url(${bannerBg})` }}
    >
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex h-[38px] items-center justify-between text-xs">
          {/* Left: Google Translate Widget */}
          <div className="flex items-center gap-2 min-w-[140px] relative">
            <Globe className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
            <div id="google_translate_element" className="translate-widget"></div>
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
