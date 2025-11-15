import { Helmet } from "react-helmet";
import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import ImageShowcase from "@/components/ImageShowcase";
import PracticeAreas from "@/components/PracticeAreas";
import ContactCTA from "@/components/ContactCTA";
import { Card, CardContent } from "@/components/ui/card";
import { Quote, Star, BadgeDollarSign, Wallet, CalendarCheck } from "lucide-react";
import nazaninProfile from "@/assets/nazanin-profile.jpg";

const testimonials = [
  {
    text: "Thank you so much for all your help on my deferred action application. You came through with everything you said you would, and you were wonderful throughout the whole process.",
    author: "Mike H.",
    case: "Deferred Action - Tarzana, CA",
  },
  {
    text: "We cannot find the words to express the happiness and excitement that we felt when our waiver package was approved. We are extremely grateful and blessed that we came across your firm. It was a pleasure working with you and your staff. Our stress has gone and now we are enjoying life to its fullest once more.",
    author: "Linda J.",
    case: "Waiver Package - Los Angeles, CA",
  },
  {
    text: "I would like to express my sincerest thank you to you and your staff for all the time and patience you spent on my wife's case. While it was a long journey and a complicated case, you worked tirelessly coming up with new and innovative ideas for her to receive her permanent residence. We never doubted that with your knowledge and persistence, we would receive it. We are beyond ecstatic to finally have it and look forward to the benefits, such as traveling, that come with it.",
    author: "Hamid F.",
    case: "Permanent Residence - Los Angeles",
  },
  {
    text: "I and my wife wanted to sincerely thank you for the work that you guys put in helping us through those hard times. Thank you for understanding and the great representation on this case. I know you guys see a lot of cases but we felt like you guys truly put your hearts into this case and we do appreciate that and will be forever grateful for all you've done. We will always speak very highly about Law Offices of Nazanin Mazgani.",
    author: "David H.",
    case: "Immigration Case - Beverly Hills, CA",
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
      
      <Layout>
        <Hero />
        <ImageShowcase />
        
        {/* Welcome Section */}
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <h2 className="mb-8 text-center text-3xl font-bold text-primary md:text-4xl">
                Welcome to Law Offices of Nazanin Mazgani
              </h2>
              
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  The Law Offices of Nazanin Mazgani is a full-service law firm in Los Angeles, California. Our law firm specializes in an array of immigration services and civil matters. We realize the immigration law can be very complex and confusing. That's why we have invested a lot of time and resources to fully understand the latest immigration laws so that we can serve you as best as possible.
                </p>
                
                <p>
                  Our law firm focuses on U.S. immigration law, Social Security Disability, Personal Injury, and other Civil cases. Our attorney has been helping hundreds of immigrants through this complicated system. Whether you are considering to come to the United States temporarily, wish to obtain permanent residency, or even obtain citizenship, we can help you.
                </p>
                
                <div className="my-8">
                  <p className="mb-4 font-semibold text-foreground">
                    Since we specialize in immigration-related cases, we can offer:
                  </p>
                  <ul className="space-y-3 ml-2">
                    <li className="flex items-center gap-3">
                      <BadgeDollarSign className="h-6 w-6 text-accent flex-shrink-0" />
                      <span>Low-Cost Initial Consultations</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Wallet className="h-6 w-6 text-accent flex-shrink-0" />
                      <span>Very Affordable Fees</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <CalendarCheck className="h-6 w-6 text-accent flex-shrink-0" />
                      <span>Payment Plans For Most Cases</span>
                    </li>
                  </ul>
                </div>
                
                <p>
                  This website is designed to help you understand some of the services we offer, but nothing can replace sitting down with an attorney and discussing all of your options. Our consultations are only $150 and if there is something that can be done, you will leave with a list of all the things we will need to help you, including a breakdown on all associated costs and the estimated time it will take. We will make this process easy for you.
                </p>
                
                <p className="font-semibold text-foreground">
                  Please give us a call to set up an initial consultation. We want to help you Achieve the American Dream.
                </p>
                
                <div className="mt-8 p-6 bg-accent/10 border-l-4 border-accent rounded-r-lg">
                  <p className="font-semibold text-foreground">
                    One hour in-person consultations are $150. This fee is waived if a retainer agreement for work is signed.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        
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
                    <div className="flex items-center justify-between mb-4">
                      <Quote className="h-8 w-8 text-accent" />
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                        ))}
                      </div>
                    </div>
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
            <h2 className="mb-12 text-center text-3xl font-bold text-primary md:text-4xl">
              Meet Your Attorney
            </h2>
            <div className="mx-auto max-w-6xl">
              <div className="grid gap-8 md:grid-cols-2 md:gap-12 items-center">
                {/* Profile Image with Glow */}
                <div className="flex justify-center md:justify-end">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary rounded-full blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-500 animate-pulse"></div>
                    <img
                      src={nazaninProfile}
                      alt="Attorney Nazanin Mazgani"
                      className="relative rounded-full w-64 h-64 md:w-80 md:h-80 object-cover shadow-2xl ring-4 ring-accent/20 transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* Text Content */}
                <div className="text-center md:text-left">
                  <p className="mb-6 text-lg text-muted-foreground leading-relaxed">
                    Nazanin Mazgani is a dedicated attorney with extensive experience in immigration law, Social Security disability, and personal injury cases. With a commitment to personalized service and proven results, she provides compassionate representation to individuals and families throughout Los Angeles.
                  </p>
                  <p className="mb-8 text-muted-foreground">
                    Whether you're seeking to reunite with family through immigration, need help with a disability claim, or have been injured in an accident, Nazanin Mazgani and her team are here to guide you through every step of the legal process.
                  </p>
                  <a
                    href="/attorney"
                    className="text-accent hover:underline font-semibold inline-flex items-center gap-2 transition-all"
                  >
                    Read Full Biography →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ContactCTA />
      </Layout>
    </>
  );
};

export default Index;
