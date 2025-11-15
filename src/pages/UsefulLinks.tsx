import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactCTA from "@/components/ContactCTA";
import { Card, CardContent } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";

const linkCategories = [
  {
    title: "U.S. Citizenship and Immigration Services (USCIS)",
    links: [
      {
        name: "USCIS Home",
        url: "https://www.uscis.gov/",
        description: "Main website for U.S. immigration services and forms",
      },
      {
        name: "Check Case Status",
        url: "https://egov.uscis.gov/casestatus/landing.do",
        description: "Track your immigration application online",
      },
      {
        name: "USCIS Forms",
        url: "https://www.uscis.gov/forms",
        description: "Download immigration forms and instructions",
      },
      {
        name: "USCIS Contact Center",
        url: "https://www.uscis.gov/about-us/contact-us",
        description: "Contact USCIS for questions about your case",
      },
    ],
  },
  {
    title: "Department of State - Visa Services",
    links: [
      {
        name: "Travel.State.Gov",
        url: "https://travel.state.gov/",
        description: "Official U.S. visa information and passport services",
      },
      {
        name: "Visa Bulletin",
        url: "https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin.html",
        description: "Monthly visa availability and priority dates",
      },
      {
        name: "Consulate Locator",
        url: "https://www.usembassy.gov/",
        description: "Find U.S. embassies and consulates worldwide",
      },
    ],
  },
  {
    title: "Immigration Courts and Executive Office",
    links: [
      {
        name: "Executive Office for Immigration Review (EOIR)",
        url: "https://www.justice.gov/eoir",
        description: "Immigration court system information",
      },
      {
        name: "EOIR Automated Case Information",
        url: "https://acis.eoir.justice.gov/en/",
        description: "Check immigration court hearing dates and case status",
      },
      {
        name: "Board of Immigration Appeals",
        url: "https://www.justice.gov/eoir/board-of-immigration-appeals",
        description: "Information about immigration appeals",
      },
    ],
  },
  {
    title: "Immigration and Customs Enforcement (ICE)",
    links: [
      {
        name: "ICE Home",
        url: "https://www.ice.gov/",
        description: "U.S. Immigration and Customs Enforcement",
      },
      {
        name: "ICE Detainee Locator",
        url: "https://locator.ice.gov/odls/",
        description: "Locate individuals in ICE custody",
      },
    ],
  },
  {
    title: "Department of Homeland Security (DHS)",
    links: [
      {
        name: "DHS Home",
        url: "https://www.dhs.gov/",
        description: "Department of Homeland Security main website",
      },
      {
        name: "I-94 Travel History",
        url: "https://i94.cbp.dhs.gov/I94/#/home",
        description: "View and print your I-94 arrival/departure record",
      },
    ],
  },
  {
    title: "Social Security Administration",
    links: [
      {
        name: "Social Security Home",
        url: "https://www.ssa.gov/",
        description: "Official Social Security Administration website",
      },
      {
        name: "Disability Benefits",
        url: "https://www.ssa.gov/benefits/disability/",
        description: "Information about SSDI and SSI disability benefits",
      },
      {
        name: "Apply for Benefits Online",
        url: "https://www.ssa.gov/benefits/disability/apply.html",
        description: "Apply for Social Security disability benefits online",
      },
      {
        name: "Check Application Status",
        url: "https://www.ssa.gov/myaccount/",
        description: "Create an account to check your application status",
      },
    ],
  },
  {
    title: "Federal Resources",
    links: [
      {
        name: "Department of Labor",
        url: "https://www.dol.gov/",
        description: "Information about work authorization and labor laws",
      },
      {
        name: "Federal Benefits.gov",
        url: "https://www.benefits.gov/",
        description: "Find government benefits you may be eligible for",
      },
    ],
  },
  {
    title: "California State Resources",
    links: [
      {
        name: "California Department of Motor Vehicles",
        url: "https://www.dmv.ca.gov/",
        description: "Driver's license and ID information for California",
      },
      {
        name: "California Courts",
        url: "https://www.courts.ca.gov/",
        description: "Information about California court system",
      },
    ],
  },
];

const UsefulLinks = () => {
  return (
    <>
      <Helmet>
        <title>Useful Immigration & Legal Resources | Government Links & Forms</title>
        <meta
          name="description"
          content="Find important government links and resources for immigration (USCIS, State Dept), Social Security disability, and legal services in Los Angeles."
        />
      </Helmet>

      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12">
            <div className="container mx-auto px-4">
              <h1 className="mb-4 text-4xl font-bold text-primary md:text-5xl">
                Useful Links & Resources
              </h1>
              <p className="text-xl text-muted-foreground">
                Important Government Websites and Legal Resources
              </p>
            </div>
          </section>

          {/* Links Content */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="mb-12 text-center">
                <p className="mx-auto max-w-3xl text-lg text-muted-foreground leading-relaxed">
                  We've compiled a list of official government websites and resources that may be helpful for your immigration, Social Security disability, or legal needs. These links are provided as a convenience and are maintained by their respective government agencies.
                </p>
              </div>

              <div className="space-y-12">
                {linkCategories.map((category, index) => (
                  <div key={index}>
                    <h2 className="mb-6 text-2xl font-bold text-primary">
                      {category.title}
                    </h2>
                    <div className="grid gap-4 md:grid-cols-2">
                      {category.links.map((link, linkIndex) => (
                        <Card
                          key={linkIndex}
                          className="border-accent/20 transition-all hover:border-accent hover:shadow-md"
                        >
                          <CardContent className="p-6">
                            <a
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group flex items-start justify-between"
                            >
                              <div className="flex-1">
                                <h3 className="mb-2 text-lg font-semibold text-foreground group-hover:text-accent">
                                  {link.name}
                                </h3>
                                <p className="mb-2 text-sm text-muted-foreground">
                                  {link.description}
                                </p>
                                <p className="text-xs text-accent">{link.url}</p>
                              </div>
                              <ExternalLink className="ml-4 h-5 w-5 flex-shrink-0 text-accent opacity-0 transition-opacity group-hover:opacity-100" />
                            </a>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Disclaimer */}
              <div className="mt-12 rounded-lg border border-border bg-muted p-6">
                <h3 className="mb-3 text-lg font-semibold text-foreground">
                  Important Disclaimer
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The links provided on this page are for informational purposes only and lead to external websites operated by various government agencies. The Law Offices of Nazanin Mazgani is not responsible for the content, accuracy, or availability of these external sites. We recommend consulting with our office before taking any action based on information found on these websites. Government websites and their content are subject to change without notice.
                </p>
              </div>

              {/* Need Help Section */}
              <div className="mt-12 text-center">
                <div className="mx-auto max-w-2xl rounded-lg bg-gradient-to-br from-primary/5 to-accent/5 p-8 md:p-12">
                  <h2 className="mb-4 text-2xl font-bold text-primary">
                    Need Help Navigating These Resources?
                  </h2>
                  <p className="mb-6 text-muted-foreground">
                    Government websites can be confusing and overwhelming. Let us help you understand your options and guide you through the process.
                  </p>
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-md bg-accent px-8 py-3 text-accent-foreground transition-colors hover:bg-accent/90"
                  >
                    Contact Us for Guidance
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

export default UsefulLinks;
