import { Link } from "react-router-dom";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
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
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {showcaseItems.map((item, index) => (
            <ShowcaseItem key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ShowcaseItem = ({ item, index }: { item: typeof showcaseItems[0]; index: number }) => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`transform transition-all duration-700 ease-out ${
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <Link
        to={item.link}
        className="block group overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300"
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
    </div>
  );
};

export default ImageShowcase;
