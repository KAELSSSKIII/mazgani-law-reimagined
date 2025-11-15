import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PracticeAreas from "@/components/PracticeAreas";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

const testimonials = [
  {
    text: "Nazanin Mazgani helped me navigate the complex immigration process with professionalism and care. I'm now a proud U.S. citizen thanks to her expertise.",
    author: "Maria L.",
    case: "Citizenship Application",
  },
  {
    text: "After my car accident, I was overwhelmed. Nazanin and her team fought for me and secured the compensation I deserved.",
    author: "James T.",
    case: "Personal Injury",
  },
  {
    text: "I had been denied Social Security Disability twice. Nazanin took my case to appeal and won. I can't thank her enough.",
    author: "Robert K.",
    case: "Social Security Disability",
  },
];

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Immigration Attorney Los Angeles — Law Offices of Nazanin Mazgani</title>
        <meta
          name="description"
          content="Experienced Los Angeles immigration attorney helping with visas, green cards, asylum, waivers, and Social Security Disability. Call (310) 892-0820 for a consultation."
        />
      </Helmet>
      
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Hero />
          <PracticeAreas />
          
          {/* Testimonials Section */}
          <section className="bg-muted py-16 md:py-24">
            <div className="container mx-auto px-4">
              <div className="mb-12 text-center">
                <h2 className="mb-4 text-3xl font-bold text-primary md:text-4xl">
                  Client Testimonials
                </h2>
                <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                  Read what our clients have to say about their experience working with us.
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {testimonials.map((testimonial, index) => (
                  <Card key={index} className="border-0 shadow-md">
                    <CardContent className="p-6">
                      <Quote className="mb-4 h-8 w-8 text-accent" />
                      <p className="mb-4 text-muted-foreground leading-relaxed">
                        "{testimonial.text}"
                      </p>
                      <div className="border-t border-border pt-4">
                        <p className="font-semibold text-foreground">{testimonial.author}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.case}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* About Attorney Preview */}
          <section className="py-16 md:py-24">
            <div className="container mx-auto px-4">
              <div className="mx-auto max-w-4xl text-center">
                <h2 className="mb-6 text-3xl font-bold text-primary md:text-4xl">
                  Meet Your Attorney
                </h2>
                <p className="mb-6 text-lg text-muted-foreground leading-relaxed">
                  Nazanin Mazgani is a dedicated attorney with extensive experience in immigration law, Social Security disability, and personal injury cases. With a commitment to personalized service and proven results, she provides compassionate representation to individuals and families throughout Los Angeles.
                </p>
                <p className="mb-8 text-muted-foreground">
                  Whether you're seeking to reunite with family through immigration, need help with a disability claim, or have been injured in an accident, Nazanin Mazgani and her team are here to guide you through every step of the legal process.
                </p>
                <a
                  href="/attorney"
                  className="text-accent hover:underline font-semibold"
                >
                  Read Full Biography →
                </a>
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

export default Index;
