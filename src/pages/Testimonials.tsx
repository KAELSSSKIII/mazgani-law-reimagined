import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactCTA from "@/components/ContactCTA";
import { Card, CardContent } from "@/components/ui/card";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Maria L.",
    case: "Citizenship Application",
    rating: 5,
    text: "Nazanin Mazgani helped me navigate the complex immigration process with professionalism and care. She answered all my questions and kept me informed every step of the way. I'm now a proud U.S. citizen thanks to her expertise and dedication. I highly recommend her services to anyone seeking immigration help.",
  },
  {
    name: "James T.",
    case: "Personal Injury - Car Accident",
    rating: 5,
    text: "After my car accident, I was overwhelmed dealing with insurance companies and medical bills. Nazanin and her team fought for me and secured the compensation I deserved. They were always available to answer my questions and truly cared about my recovery. I couldn't have asked for better representation.",
  },
  {
    name: "Robert K.",
    case: "Social Security Disability",
    rating: 5,
    text: "I had been denied Social Security Disability twice and was losing hope. Nazanin took my case to appeal and won. Her knowledge of the system and attention to detail made all the difference. She never gave up on my case, and I'm forever grateful for her help during such a difficult time.",
  },
  {
    name: "Sofia R.",
    case: "Family Immigration - Green Card",
    rating: 5,
    text: "Nazanin helped reunite our family by securing my mother's green card. The process seemed impossible, but she guided us through every requirement and document. Her patience and understanding made a stressful situation manageable. We're so thankful to have our family together in the U.S.",
  },
  {
    name: "David M.",
    case: "Work Visa",
    rating: 5,
    text: "I needed a work visa to accept my dream job, and Nazanin made it happen. She was efficient, knowledgeable, and made a complex process seem simple. Her clear communication and prompt responses gave me peace of mind throughout the entire process. Highly recommended!",
  },
  {
    name: "Linda W.",
    case: "SSI Benefits",
    rating: 5,
    text: "Navigating the SSI application was overwhelming until I found Nazanin. She explained everything clearly and helped me gather the necessary medical documentation. Thanks to her representation, my claim was approved on the first try. She truly cares about her clients and their well-being.",
  },
  {
    name: "Ahmed K.",
    case: "Asylum Application",
    rating: 5,
    text: "Nazanin handled my asylum case with compassion and professionalism. She understood how important this was for my safety and worked tirelessly to present a strong case. Her expertise in immigration law and her caring approach made an incredibly stressful time more bearable. I'm grateful beyond words.",
  },
  {
    name: "Jennifer S.",
    case: "Personal Injury - Truck Accident",
    rating: 5,
    text: "After being hit by a truck, I suffered serious injuries and faced mounting bills. Nazanin took on my case and dealt with the insurance company so I could focus on healing. She secured a settlement that covered all my expenses and more. Her dedication to her clients is exceptional.",
  },
  {
    name: "Carlos M.",
    case: "Provisional Waiver",
    rating: 5,
    text: "I needed a provisional waiver to avoid separation from my family, and Nazanin made it possible. Her knowledge of the waiver process and attention to detail ensured everything was done correctly. She kept us informed throughout and achieved the outcome we hoped for. Thank you!",
  },
];

const Testimonials = () => {
  return (
    <>
      <Helmet>
        <title>Client Testimonials - Immigration & Disability Attorney Reviews</title>
        <meta
          name="description"
          content="Read reviews from clients of Law Offices of Nazanin Mazgani. See how we've helped with immigration, disability, and personal injury cases in Los Angeles."
        />
      </Helmet>

      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12">
            <div className="container mx-auto px-4">
              <h1 className="mb-4 text-4xl font-bold text-primary md:text-5xl">
                Client Testimonials
              </h1>
              <p className="text-xl text-muted-foreground">
                Real Stories from Real Clients
              </p>
            </div>
          </section>

          {/* Testimonials Grid */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="mb-12 text-center">
                <p className="mx-auto max-w-3xl text-lg text-muted-foreground leading-relaxed">
                  Our clients' success is our greatest achievement. Read what they have to say about their experience working with the Law Offices of Nazanin Mazgani.
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {testimonials.map((testimonial, index) => (
                  <Card key={index} className="border-accent/20 transition-all hover:shadow-lg">
                    <CardContent className="p-6">
                      <Quote className="mb-4 h-10 w-10 text-accent" />
                      
                      {/* Rating */}
                      <div className="mb-4 flex space-x-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4 fill-accent text-accent"
                          />
                        ))}
                      </div>

                      {/* Testimonial Text */}
                      <p className="mb-6 text-muted-foreground leading-relaxed">
                        "{testimonial.text}"
                      </p>

                      {/* Client Info */}
                      <div className="border-t border-border pt-4">
                        <p className="font-semibold text-foreground">
                          {testimonial.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {testimonial.case}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Call to Action */}
              <div className="mt-16 text-center">
                <div className="mx-auto max-w-2xl rounded-lg bg-gradient-to-br from-primary/5 to-accent/5 p-8 md:p-12">
                  <h2 className="mb-4 text-2xl font-bold text-primary">
                    Ready to Start Your Success Story?
                  </h2>
                  <p className="mb-6 text-muted-foreground">
                    Join our many satisfied clients who have achieved their legal goals. Contact us today for a free consultation.
                  </p>
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-md bg-accent px-8 py-3 text-accent-foreground transition-colors hover:bg-accent/90"
                  >
                    Schedule Your Free Consultation
                  </a>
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

export default Testimonials;
