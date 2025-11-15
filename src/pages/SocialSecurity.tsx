import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactCTA from "@/components/ContactCTA";
import { Card, CardContent } from "@/components/ui/card";
import disabilityImage from "@/assets/disability-injury.jpg";

const SocialSecurity = () => {
  return (
    <>
      <Helmet>
        <title>Social Security Disability Attorney Los Angeles | SSDI & SSI Claims</title>
        <meta
          name="description"
          content="Expert Social Security Disability and SSI representation in Los Angeles. Help with initial claims, appeals, and hearings. Call (310) 892-0820."
        />
      </Helmet>

      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12">
            <div className="container mx-auto px-4">
              <h1 className="mb-4 text-4xl font-bold text-primary md:text-5xl">
                Social Security Disability & SSI
              </h1>
              <p className="text-xl text-muted-foreground">
                Expert Representation for Disability Benefits Claims and Appeals
              </p>
            </div>
          </section>

          {/* Main Content */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="mb-12 grid gap-8 lg:grid-cols-2">
                <div>
                  <h2 className="mb-4 text-3xl font-bold text-primary">
                    Fighting for Your Disability Benefits
                  </h2>
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                      If you're unable to work due to a disability, you may be entitled to Social Security Disability Insurance (SSDI) or Supplemental Security Income (SSI) benefits. These programs provide crucial financial support to individuals who can no longer earn a living due to physical or mental impairments.
                    </p>
                    <p>
                      Unfortunately, many initial disability claims are denied. The Social Security Administration has strict requirements, and navigating the appeals process can be frustrating and confusing. That's where we come in.
                    </p>
                    <p>
                      At the Law Offices of Nazanin Mazgani, we have extensive experience helping clients secure the disability benefits they deserve. From initial applications to appeals and administrative hearings, we're with you every step of the way.
                    </p>
                  </div>
                </div>
                <div>
                  <img
                    src={disabilityImage}
                    alt="Social Security Disability"
                    className="rounded-lg shadow-lg"
                  />
                </div>
              </div>

              {/* Services */}
              <div className="mb-12">
                <h2 className="mb-8 text-2xl font-bold text-primary">
                  Our Disability Services
                </h2>
                <div className="grid gap-6 md:grid-cols-2">
                  <Card className="border-accent/20">
                    <CardContent className="p-6">
                      <h3 className="mb-3 text-xl font-bold text-primary">
                        Initial SSDI Applications
                      </h3>
                      <p className="text-muted-foreground">
                        Help you prepare and file a complete and accurate initial application for Social Security Disability Insurance benefits, maximizing your chances of approval.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-accent/20">
                    <CardContent className="p-6">
                      <h3 className="mb-3 text-xl font-bold text-primary">
                        SSI Claims
                      </h3>
                      <p className="text-muted-foreground">
                        Assist with Supplemental Security Income applications for individuals with limited income and resources who are disabled, blind, or over 65.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-accent/20">
                    <CardContent className="p-6">
                      <h3 className="mb-3 text-xl font-bold text-primary">
                        Reconsideration & Appeals
                      </h3>
                      <p className="text-muted-foreground">
                        If your initial claim was denied, we can file a request for reconsideration and gather additional evidence to support your case.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-accent/20">
                    <CardContent className="p-6">
                      <h3 className="mb-3 text-xl font-bold text-primary">
                        Administrative Hearings
                      </h3>
                      <p className="text-muted-foreground">
                        Represent you at hearings before an Administrative Law Judge, presenting your case and medical evidence to secure a favorable decision.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-accent/20">
                    <CardContent className="p-6">
                      <h3 className="mb-3 text-xl font-bold text-primary">
                        Appeals Council Review
                      </h3>
                      <p className="text-muted-foreground">
                        Request review by the Social Security Appeals Council if your hearing decision was unfavorable.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-accent/20">
                    <CardContent className="p-6">
                      <h3 className="mb-3 text-xl font-bold text-primary">
                        Federal Court Appeals
                      </h3>
                      <p className="text-muted-foreground">
                        If necessary, file an appeal in federal district court to challenge an adverse decision.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Understanding Disability */}
              <div className="rounded-lg bg-gradient-to-br from-primary/5 to-accent/5 p-8 md:p-12">
                <h2 className="mb-6 text-2xl font-bold text-primary">
                  Understanding Social Security Disability
                </h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="mb-2 text-lg font-semibold text-foreground">
                      What is SSDI?
                    </h3>
                    <p className="text-muted-foreground">
                      Social Security Disability Insurance (SSDI) provides benefits to disabled individuals who have worked and paid Social Security taxes. The amount of your benefit is based on your earnings history.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-lg font-semibold text-foreground">
                      What is SSI?
                    </h3>
                    <p className="text-muted-foreground">
                      Supplemental Security Income (SSI) provides benefits to disabled individuals with limited income and resources, regardless of work history. SSI is a needs-based program.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-lg font-semibold text-foreground">
                      What Qualifies as a Disability?
                    </h3>
                    <p className="text-muted-foreground">
                      To qualify for benefits, you must have a medically determinable physical or mental impairment that prevents you from performing substantial gainful activity and is expected to last at least 12 months or result in death.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-lg font-semibold text-foreground">
                      Why Work with an Attorney?
                    </h3>
                    <p className="text-muted-foreground">
                      Studies show that claimants represented by attorneys have significantly higher approval rates. An experienced disability attorney knows how to present your case effectively, gather critical medical evidence, and advocate for you at hearings.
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

export default SocialSecurity;
