import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactCTA from "@/components/ContactCTA";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Users, Shield, Scale, ArrowRight } from "lucide-react";

const practiceAreas = [
  {
    icon: Users,
    title: "Immigration Law",
    description: "Comprehensive immigration services to help you achieve your American dream.",
    services: [
      "Visas (Work, Student, Tourist)",
      "Green Cards & Permanent Residency",
      "U.S. Citizenship & Naturalization",
      "Asylum & Refugee Status",
      "Work Permits",
      "Family Immigration",
      "Provisional Waivers",
      "Temporary Protected Status",
      "Travel Ban Issues",
    ],
    path: "/practice-areas/immigration",
  },
  {
    icon: Shield,
    title: "Social Security Disability & SSI",
    description: "Expert representation for disability benefits claims and appeals.",
    services: [
      "Initial SSDI Applications",
      "SSI Claims",
      "Disability Appeals",
      "Reconsideration Requests",
      "Administrative Hearings",
      "Appeals Council Review",
      "Federal Court Appeals",
      "Medical Evidence Review",
    ],
    path: "/practice-areas/social-security",
  },
  {
    icon: Scale,
    title: "Personal Injury",
    description: "Fighting for fair compensation for injury victims.",
    services: [
      "Car Accident Claims",
      "Truck Accidents",
      "Motorcycle Accidents",
      "Pedestrian Accidents",
      "Medical Expense Recovery",
      "Lost Wage Claims",
      "Pain & Suffering Damages",
      "Insurance Negotiations",
    ],
    path: "/practice-areas/personal-injury",
  },
];

const PracticeAreasPage = () => {
  return (
    <>
      <Helmet>
        <title>Practice Areas - Immigration, Disability & Injury Law | Mazgani Law</title>
        <meta
          name="description"
          content="Expert legal services in immigration law, Social Security disability, and personal injury cases. Serving Los Angeles with personalized attention."
        />
      </Helmet>

      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12">
            <div className="container mx-auto px-4">
              <h1 className="mb-4 text-4xl font-bold text-primary md:text-5xl">
                Practice Areas
              </h1>
              <p className="text-xl text-muted-foreground">
                Comprehensive Legal Services Tailored to Your Needs
              </p>
            </div>
          </section>

          {/* Practice Areas Grid */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="space-y-12">
                {practiceAreas.map((area, index) => {
                  const Icon = area.icon;
                  return (
                    <Card key={index} className="overflow-hidden border-accent/20">
                      <CardContent className="p-0">
                        <div className="grid gap-8 md:grid-cols-3">
                          {/* Icon & Title */}
                          <div className="bg-gradient-to-br from-primary/5 to-accent/5 p-8 md:flex md:flex-col md:justify-center">
                            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-lg bg-accent/10">
                              <Icon className="h-8 w-8 text-accent" />
                            </div>
                            <h2 className="mb-3 text-2xl font-bold text-primary">
                              {area.title}
                            </h2>
                            <p className="mb-6 text-muted-foreground">
                              {area.description}
                            </p>
                            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                              <Link to={area.path} className="flex items-center">
                                Learn More
                                <ArrowRight className="ml-2 h-4 w-4" />
                              </Link>
                            </Button>
                          </div>

                          {/* Services List */}
                          <div className="p-8 md:col-span-2">
                            <h3 className="mb-4 text-lg font-semibold text-foreground">
                              Services We Provide:
                            </h3>
                            <div className="grid gap-3 sm:grid-cols-2">
                              {area.services.map((service, idx) => (
                                <div key={idx} className="flex items-start">
                                  <span className="mr-3 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent"></span>
                                  <span className="text-sm text-muted-foreground">
                                    {service}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </section>

          <ContactCTA />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default PracticeAreasPage;
