import { Helmet } from "react-helmet";
import Layout from "@/components/Layout";
import ContactCTA from "@/components/ContactCTA";
import { Card, CardContent } from "@/components/ui/card";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Mike H.",
    case: "Deferred Action - Tarzana, CA",
    rating: 5,
    text: "Thank you so much for all your help on my deferred action application. You came through with everything you said you would, and you were wonderful throughout the whole process.",
  },
  {
    name: "Linda J.",
    case: "Waiver Package - Los Angeles, CA",
    rating: 5,
    text: "We cannot find the words to express the happiness and excitement that we felt when our waiver package was approved. We are extremely grateful and blessed that we came across your firm. It was a pleasure working with you and your staff. Our stress has gone and now we are enjoying life to its fullest once more.",
  },
  {
    name: "Hamid F.",
    case: "Permanent Residence - Los Angeles",
    rating: 5,
    text: "I would like to express my sincerest thank you to you and your staff for all the time and patience you spent on my wife's case. While it was a long journey and a complicated case, you worked tirelessly coming up with new and innovative ideas for her to receive her permanent residence. We never doubted that with your knowledge and persistence, we would receive it. We are beyond ecstatic to finally have it and look forward to the benefits, such as traveling, that come with it. While I have already recommended your services to others, I will continue to do so and look forward to working with you should the occasion arise. Thank you again for all your hard work.",
  },
  {
    name: "David H.",
    case: "Immigration Case - Beverly Hills, CA",
    rating: 5,
    text: "I and my wife wanted to sincerely thank you for the work that you guys put in helping us through those hard times. Thank you for understanding and the great representation on this case. I know you guys see a lot of cases but we felt like you guys truly put your hearts into this case and we do appreciate that and will be forever grateful for all you've done. We will always speak very highly about Law Offices of Nazanin Mazgani. Thank you for being more than a business, felt like you were a friend as well.",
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

      <Layout>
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
      </Layout>
    </>
  );
};

export default Testimonials;
