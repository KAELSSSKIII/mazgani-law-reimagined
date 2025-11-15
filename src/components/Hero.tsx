import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section 
      className="relative overflow-hidden h-[600px] md:h-[700px] flex items-center"
    >
      <div 
        className="absolute inset-0 bg-cover bg-bottom animate-zoom"
        style={{ backgroundImage: `url(${heroBg})` }}
      ></div>
      <div className="container mx-auto px-4 py-16 md:py-24 relative z-10 w-full">
        <div className="max-w-3xl">
          {/* Content */}
          <div className="space-y-6">
            <h1 className="text-4xl font-bold leading-tight text-white drop-shadow-lg md:text-5xl lg:text-6xl">
              Immigration Help You Can Trust
            </h1>
            <p className="text-lg text-white drop-shadow-md md:text-xl">
              Experienced Los Angeles attorney providing compassionate legal representation in immigration law, Social Security disability, and personal injury cases.
            </p>
            <div className="flex flex-col space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
              <Button
                asChild
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              >
                <Link to="/contact">Schedule Consultation</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <a href="tel:3108920820" className="flex items-center">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (310) 892-0820
                </a>
              </Button>
            </div>
            <div className="flex flex-wrap gap-4 pt-4 text-sm text-white drop-shadow-md">
              <div className="flex items-center">
                <span className="mr-2 h-2 w-2 rounded-full bg-accent drop-shadow-md"></span>
                Free Initial Consultation
              </div>
              <div className="flex items-center">
                <span className="mr-2 h-2 w-2 rounded-full bg-accent drop-shadow-md"></span>
                Personalized Attention
              </div>
              <div className="flex items-center">
                <span className="mr-2 h-2 w-2 rounded-full bg-accent drop-shadow-md"></span>
                Proven Results
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
