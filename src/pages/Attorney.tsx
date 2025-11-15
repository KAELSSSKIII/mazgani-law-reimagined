import { Helmet } from "react-helmet";
import Layout from "@/components/Layout";
import ContactCTA from "@/components/ContactCTA";
import { Card, CardContent } from "@/components/ui/card";
import profileImage from "@/assets/nazanin-profile.jpg";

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

      <Layout>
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
                      src={profileImage}
                      alt="Attorney Nazanin Mazgani"
                      className="mb-8 w-full rounded-lg shadow-lg md:float-left md:mr-8 md:w-1/2"
                    />
                    
                    <h2 className="mb-4 text-2xl font-bold text-primary">
                      About Our Practice
                    </h2>
                    
                    <div className="space-y-4 text-muted-foreground leading-relaxed">
                      <p>
                        Law Offices of Nazanin Mazgani specializes in an array of immigration services and civil matters to a diverse clientele. All sorts of immigration matters from visas, to permanent resident cards (green cards), and naturalization (United States citizenship) are handled by our law firm. Nazanin Mazgani works as lead counsel on all these cases and works one-on-one with her clients to provide the best possible outcome. Open and honest communication is always encouraged so that any possible impediments to a successful outcome of each case can be foreseen and resolved ahead of time.
                      </p>
                      
                      <h3 className="mt-6 text-xl font-semibold text-primary">
                        Consultation Information
                      </h3>
                      
                      <p>
                        We have competitive pricing, so contact us today for a consultation. We offer free consultations for disability cases and the consultation fee for any other matters is $95 (please note that this fee will be applied to the total cost of your case should you decide to retain us the day of your consultation).
                      </p>
                      
                      <h3 className="mt-6 text-xl font-semibold text-primary">
                        Civil Matters
                      </h3>
                      
                      <p>
                        The Law Offices of Nazanin Mazgani handles an array of civil matters. If you have any questions or concerns about a pending or potential case, please give us a call and speak directly to our lead attorney, Nazanin Mazgani.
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
      </Layout>
    </>
  );
};

export default Attorney;
