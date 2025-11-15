import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import heroAttorney from "@/assets/hero-attorney.jpg";
import immigrationHero from "@/assets/immigration-hero.jpg";
import disabilityInjury from "@/assets/disability-injury.jpg";

const showcaseItems = [
  {
    image: heroAttorney,
    caption: "Legal Expertise for Your Needs",
    link: "/attorney",
    alt: "Professional attorney providing legal expertise",
  },
  {
    image: immigrationHero,
    caption: "Immigration & Visa Solutions",
    link: "/immigration",
    alt: "Immigration and visa legal services",
  },
  {
    image: disabilityInjury,
    caption: "Disability & Personal Injury Claims",
    link: "/personal-injury",
    alt: "Disability and personal injury legal representation",
  },
];

const ImageShowcase = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [api, setApi] = useState<CarouselApi>();

  useEffect(() => {
    if (!api) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 4000);

    return () => clearInterval(interval);
  }, [api]);

  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div
          ref={ref}
          className={`transform transition-all duration-700 ease-out ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {showcaseItems.map((item, index) => (
                <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                  <ShowcaseItem item={item} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-12 bg-primary text-primary-foreground hover:bg-primary/90" />
            <CarouselNext className="hidden md:flex -right-12 bg-primary text-primary-foreground hover:bg-primary/90" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

const ShowcaseItem = ({ item }: { item: typeof showcaseItems[0] }) => {
  return (
    <Link
      to={item.link}
      className="block group overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 h-full"
    >
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={item.image}
          alt={item.alt}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="bg-card p-6 border-t-4 border-accent">
        <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors duration-300">
          {item.caption}
        </h3>
      </div>
    </Link>
  );
};

export default ImageShowcase;
