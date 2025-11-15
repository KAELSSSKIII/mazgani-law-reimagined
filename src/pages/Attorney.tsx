import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactCTA from "@/components/ContactCTA";
import { Card, CardContent } from "@/components/ui/card";
import heroImage from "@/assets/hero-attorney.jpg";

const Attorney = () => {
  return (
    <>
      <Helmet>
        <title>Attorney Nazanin Mazgani - Los Angeles Immigration & Disability Lawyer</title>
        <meta
          name="description"
          content="Learn about Nazanin Mazgani, an experienced Los Angeles attorney specializing in immigration law, Social Security disability, and personal injury cases."
        />
      </Helmet>

      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12">
            <div className="container mx-auto px-4">
              <h1 className="mb-4 text-4xl font-bold text-primary md:text-5xl">
                About Nazanin Mazgani
              </h1>
              <p className="text-xl text-muted-foreground">
                Dedicated Legal Representation for Your Immigration and Disability Needs
              </p>
            </div>
          </section>

          {/* Main Content */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="grid gap-12 lg:grid-cols-3">
                {/* Main Content */}
                <div className="space-y-8 lg:col-span-2">
                  <div>
                    <img
                      src={heroImage}
                      alt="Attorney Nazanin Mazgani"
                      className="mb-8 w-full rounded-lg shadow-lg md:float-left md:mr-8 md:w-1/2"
                    />
                    
                    <h2 className="mb-4 text-2xl font-bold text-primary">
                      Experience You Can Trust
                    </h2>
                    
                    <div className="space-y-4 text-muted-foreground leading-relaxed">
                      <p>
                        Nazanin Mazgani is a dedicated attorney with years of experience providing compassionate and effective legal representation to individuals and families throughout Los Angeles. Her practice focuses on three core areas: immigration law, Social Security disability claims, and personal injury cases.
                      </p>
                      
                      <p>
                        In immigration law, Nazanin has helped countless clients navigate the complex U.S. immigration system. Whether assisting families with visa applications, guiding individuals through the naturalization process, or representing asylum seekers, she provides personalized attention to each case. Her expertise spans family-based immigration, employment visas, green card applications, citizenship, provisional waivers, and Temporary Protected Status.
                      </p>
                      
                      <p>
                        Understanding that immigration matters are often life-changing, Nazanin approaches each case with empathy and determination. She takes the time to understand her clients' unique circumstances and works tirelessly to achieve the best possible outcomes.
                      </p>
                      
                      <h3 className="mt-6 text-xl font-semibold text-primary">
                        Social Security Disability & SSI
                      </h3>
                      
                      <p>
                        For clients facing disability challenges, Nazanin provides expert representation in Social Security Disability Insurance (SSDI) and Supplemental Security Income (SSI) claims. She understands the frustration that comes with claim denials and has successfully helped many clients through the appeals process.
                      </p>
                      
                      <h3 className="mt-6 text-xl font-semibold text-primary">
                        Personal Injury Representation
                      </h3>
                      
                      <p>
                        In personal injury cases, particularly those involving car accidents, Nazanin fights for the rights of injured victims. She works diligently to ensure her clients receive fair compensation for their injuries, medical expenses, lost wages, and pain and suffering.
                      </p>
                      
                      <h3 className="mt-6 text-xl font-semibold text-primary">
                        Professional Approach
                      </h3>
                      
                      <p>
                        Nazanin's approach to legal practice is built on three pillars: personalized attention, clear communication, and proven results. She believes that every client deserves to understand their legal options and to feel supported throughout the legal process.
                      </p>
                      
                      <p>
                        Licensed to practice in California, Nazanin maintains the highest standards of professional ethics and continues to stay current with changes in immigration law, disability regulations, and personal injury practice.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  <Card className="border-accent/20">
                    <CardContent className="p-6">
                      <h3 className="mb-4 text-xl font-bold text-primary">
                        Practice Areas
                      </h3>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start">
                          <span className="mr-2 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent"></span>
                          <span>Immigration Law</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent"></span>
                          <span>Visas & Work Permits</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent"></span>
                          <span>Green Cards & Citizenship</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent"></span>
                          <span>Asylum & Refugee Status</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent"></span>
                          <span>Family Immigration</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent"></span>
                          <span>Social Security Disability</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent"></span>
                          <span>Personal Injury</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="border-accent/20 bg-accent/5">
                    <CardContent className="p-6">
                      <h3 className="mb-4 text-xl font-bold text-primary">
                        Contact Information
                      </h3>
                      <div className="space-y-3 text-sm">
                        <p className="text-muted-foreground">
                          <strong className="text-foreground">Phone:</strong><br />
                          <a href="tel:3108920820" className="text-accent hover:underline">
                            (310) 892-0820
                          </a>
                        </p>
                        <p className="text-muted-foreground">
                          <strong className="text-foreground">Email:</strong><br />
                          <a href="mailto:mazganilaw@gmail.com" className="text-accent hover:underline">
                            mazganilaw@gmail.com
                          </a>
                        </p>
                        <p className="text-muted-foreground">
                          <strong className="text-foreground">Office:</strong><br />
                          11400 W. Olympic Blvd, Suite 200<br />
                          Los Angeles, CA 90064
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-accent/20">
                    <CardContent className="p-6">
                      <h3 className="mb-4 text-xl font-bold text-primary">
                        Why Choose Us?
                      </h3>
                      <ul className="space-y-3 text-sm text-muted-foreground">
                        <li className="flex items-start">
                          <span className="mr-2 mt-1 text-accent">✓</span>
                          <span>Free initial consultation</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2 mt-1 text-accent">✓</span>
                          <span>Personalized attention to every case</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2 mt-1 text-accent">✓</span>
                          <span>Clear communication throughout the process</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2 mt-1 text-accent">✓</span>
                          <span>Proven track record of success</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2 mt-1 text-accent">✓</span>
                          <span>Compassionate and professional service</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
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

export default Attorney;
