import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactCTA from "@/components/ContactCTA";
import { Card, CardContent } from "@/components/ui/card";
import immigrationHero from "@/assets/immigration-hero.jpg";

const immigrationServices = [
  {
    title: "Visas",
    description: "We assist with various visa applications including work visas, student visas, tourist visas, and family-based visas to help you enter or remain in the United States legally.",
  },
  {
    title: "U.S. Citizenship & Naturalization",
    description: "Guide you through the naturalization process, from initial eligibility assessment to citizenship interview preparation and application submission.",
  },
  {
    title: "Green Cards & Permanent Residency",
    description: "Comprehensive assistance with green card applications through family sponsorship, employment, or other qualifying categories.",
  },
  {
    title: "Asylum & Refugee Status",
    description: "Compassionate representation for individuals seeking protection in the United States due to persecution or fear of persecution in their home country.",
  },
  {
    title: "Work Permits (EAD)",
    description: "Help you obtain Employment Authorization Documents to legally work in the United States while your immigration case is pending.",
  },
  {
    title: "Family Immigration",
    description: "Reunite families through sponsorship of spouses, children, parents, and siblings for permanent residency in the United States.",
  },
  {
    title: "Provisional Waivers",
    description: "Assist with I-601A provisional unlawful presence waivers to help families avoid prolonged separation during the immigration process.",
  },
  {
    title: "Temporary Protected Status (TPS)",
    description: "Help eligible nationals from designated countries apply for and maintain Temporary Protected Status.",
  },
  {
    title: "Travel Ban Issues",
    description: "Navigate complex travel ban regulations and work toward solutions for affected individuals and families.",
  },
];

const Immigration = () => {
  return (
    <>
      <Helmet>
        <title>Immigration Law Services Los Angeles | Visas, Green Cards, Citizenship</title>
        <meta
          name="description"
          content="Experienced Los Angeles immigration attorney. Visas, green cards, citizenship, asylum, work permits, family immigration, waivers. Call (310) 892-0820."
        />
      </Helmet>

      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          {/* Hero Section */}
          <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 to-accent/5">
            <div className="container mx-auto px-4 py-12">
              <div className="grid gap-8 lg:grid-cols-2">
                <div>
                  <h1 className="mb-4 text-4xl font-bold text-primary md:text-5xl">
                    Immigration Law Services
                  </h1>
                  <p className="mb-6 text-xl text-muted-foreground leading-relaxed">
                    Comprehensive immigration legal services to help you achieve your American dream. From visas and green cards to citizenship and asylum, we're here to guide you every step of the way.
                  </p>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <span className="mr-2 h-2 w-2 rounded-full bg-accent"></span>
                      Family-Based Immigration
                    </div>
                    <div className="flex items-center">
                      <span className="mr-2 h-2 w-2 rounded-full bg-accent"></span>
                      Employment Visas
                    </div>
                    <div className="flex items-center">
                      <span className="mr-2 h-2 w-2 rounded-full bg-accent"></span>
                      Citizenship Services
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <img
                    src={immigrationHero}
                    alt="Immigration Law Services"
                    className="rounded-lg shadow-lg"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Main Content */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="mb-12">
                <h2 className="mb-4 text-3xl font-bold text-primary">
                  Your Path to Legal Immigration Status
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Navigating the U.S. immigration system can be complex and overwhelming. At the Law Offices of Nazanin Mazgani, we provide experienced, compassionate legal representation for all your immigration needs. Whether you're seeking to reunite with family, pursue employment opportunities, or find refuge from persecution, we're here to help.
                </p>
              </div>

              {/* Services Grid */}
              <div className="mb-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {immigrationServices.map((service, index) => (
                  <Card key={index} className="border-accent/20 transition-all hover:shadow-lg">
                    <CardContent className="p-6">
                      <h3 className="mb-3 text-xl font-bold text-primary">
                        {service.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {service.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Why Choose Us */}
              <div className="rounded-lg bg-gradient-to-br from-primary/5 to-accent/5 p-8 md:p-12">
                <h2 className="mb-6 text-2xl font-bold text-primary">
                  Why Choose Our Immigration Services?
                </h2>
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <h3 className="mb-2 text-lg font-semibold text-foreground">
                      Personalized Attention
                    </h3>
                    <p className="text-muted-foreground">
                      Every immigration case is unique. We take the time to understand your specific situation and provide tailored legal strategies.
                    </p>
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-semibold text-foreground">
                      Extensive Experience
                    </h3>
                    <p className="text-muted-foreground">
                      Years of experience handling complex immigration matters, from straightforward visa applications to challenging asylum cases.
                    </p>
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-semibold text-foreground">
                      Clear Communication
                    </h3>
                    <p className="text-muted-foreground">
                      We keep you informed at every stage of your case and explain complex immigration laws in terms you can understand.
                    </p>
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-semibold text-foreground">
                      Proven Results
                    </h3>
                    <p className="text-muted-foreground">
                      A track record of successful outcomes for clients seeking visas, green cards, citizenship, and asylum protection.
                    </p>
                  </div>
                </div>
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

export default Immigration;
