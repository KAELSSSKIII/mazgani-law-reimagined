import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Scale, Users, Shield, ArrowRight } from "lucide-react";

const practiceAreas = [
  {
    icon: Users,
    title: "Immigration Law",
    description: "Comprehensive immigration services including visas, green cards, citizenship, asylum, work permits, and family immigration matters.",
    path: "/practice-areas/immigration",
  },
  {
    icon: Shield,
    title: "Social Security Disability & SSI",
    description: "Expert representation for Social Security Disability and Supplemental Security Income claims and appeals.",
    path: "/practice-areas/social-security",
  },
  {
    icon: Scale,
    title: "Personal Injury",
    description: "Compassionate representation for car accident victims seeking fair compensation for injuries and damages.",
    path: "/practice-areas/personal-injury",
  },
];

const PracticeAreas = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-primary md:text-4xl">
            Practice Areas
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            We provide experienced legal representation across multiple practice areas, tailored to your unique needs.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {practiceAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <Card
                key={index}
                className="group transition-all hover:shadow-lg hover:border-accent"
              >
                <CardContent className="p-6">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-primary">
                    {area.title}
                  </h3>
                  <p className="mb-4 text-muted-foreground leading-relaxed">
                    {area.description}
                  </p>
                  <Button
                    asChild
                    variant="link"
                    className="group-hover:text-accent p-0"
                  >
                    <Link to={area.path} className="flex items-center">
                      Learn More
                      <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;
