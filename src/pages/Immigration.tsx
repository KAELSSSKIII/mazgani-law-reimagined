import { Helmet } from "react-helmet";
import Layout from "@/components/Layout";
import ContactCTA from "@/components/ContactCTA";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import immigrationHero from "@/assets/immigration-hero.jpg";

const immigrationServices = [
  {
    title: "Tourist Visas",
    description: "Tourist Visa, or B Visa, is one of a category of visas issued by the United States government to foreign nationals seeking entry for a temporary period. The two types of B Visa are the B-1 Visa, issued to those seeking entry for business purposes, and the B-2 Visa, issued to those seeking entry for tourism or other non-business purposes. In practice, the two visa categories are usually combined together and issued as a 'B1/B2 Visa' valid for a temporary visit for either business or pleasure, or a combination of the two.",
    details: "As with other non-immigrant U.S. visas, a B1/B2 Visa has a validity period (from 1 to 10 years), allows for either one or multiple entries into the U.S., and elicits a period of stay (3–6 months). It is recorded by the Customs and Border Protection officer at the port of entry on the individual's form I-94.\n\nUnder section 214(b) of the Immigration and Nationality Act, a foreigner must prove to the satisfaction of the Consular officer his or her intent to return to his home country after visiting the United States. In practice, this means that consular officers have wide discretion to deny a visa application. Once refused, there is no judicial or other means to challenge a visa decision. The foreigner, however, is free to apply for a visa again, particularly if circumstances have changed that might show to the consular officer that the applicant overcomes the presumption of being an intending immigrant.\n\nMany people turn to an immigration attorney to help them with this process because there is a chance that the consular officer could deny your application. Our office is here to help you with any information and/or support you may need.",
  },
  {
    title: "Student Visas",
    description: "In the United States, the F Visas are a type of non-immigrant student visa that allows foreigners to pursue education (academic studies and/or language training programs) in the United States. F-1 students must maintain a full course of study. Prospective F-1 students must apply at the schools and receive a form I-20 in order to apply for an F-1 Visa.",
    details: "F-1 students must show that they are able to support themselves during their stay in the U.S., as their opportunities for legal employment are quite limited. F-2 Visas are given to dependents of an F-1 student and F-2 Visa holders are prohibited from any form of compensated employment. However, minor children may attend public schools.\n\nBecause there are many steps to this very important part of one's life, many people have turned to immigration attorneys for help. The Law Offices of Nazanin Mazgani has been very successful in obtaining student visas for our clients. Give us a call today to see if we can help you too.",
  },
  {
    title: "Citizenship",
    description: "The Law offices of Nazanin Mazgani has extensive experience helping people apply, prepare for, and pass the citizenship exam. This process is very rewarding to us. We can usually tell in the initial consultation whether or not you qualify to become a U.S. citizen or not.",
    details: "Naturalization is the process by which U.S. citizenship is granted to a foreign citizen or national after he or she fulfills the requirements established by Congress in the Immigration and Nationality Act (INA). You may qualify for Naturalization if:\n\n• You have been a permanent resident for at least 5 years and meet all other eligibility requirements\n• You have been a permanent resident for 3 years or more, are married to a U.S. citizen and meet all eligibility requirements\n• You have qualifying service in the U.S. armed forces and meet all other eligibility requirements\n\nThere are also situations that may disqualify you such as arrests and time outside of the United States. Therefore, it is important to talk to an Immigration Attorney to verify you qualify to become a citizen before starting this process.\n\nIn addition to the above requirements, to become a naturalized U.S. citizen, you must pass the naturalization test. At your naturalization interview, you will be required to answer questions about your application and background. You will also take an English and Civics test unless you qualify for an exemption or waiver. This exam can be stressful as you will be given a list of 100 questions that you will have to learn. At the interview, the officer will ask you 10 of these 100 questions and you have to answer 6 correctly. There is no way to know which of the 100 questions on the list will be asked so it is important to learn ALL of them. We can help you with this.",
  },
  {
    title: "Green Cards",
    description: "At the law offices of Nazanin Mazgani, we pride ourselves on providing legal and professional quality services to resolve matters relating to immigration for those seeking representation. We handle many immigration cases, including securing green cards, bringing clients' family into the country, helping businesses secure visas for foreign workers, assisting clients with naturalization, and more.",
    details: "Our immigration and naturalization law firm strives to work, above and beyond, to address your legal issues anyway we possibly can. If you are facing immigration issues and are requiring legal services, please call (310) 892-0820 now to speak with a representative.",
  },
  {
    title: "Asylum / Refugee",
    description: "The Law Offices of Nazanin Mazgani have been successful with numerous asylum cases. It is very rewarding to help someone, whose life may be in danger in his or her home country, have a better life here in the United States.",
    details: "It is hard to obtain asylum and most applications are denied. Asylum is not given simply because your home country has a high crime rate. If you are in the U.S. you may only be granted asylum if you can show a 'well founded fear of persecution' based on (1) race, (2) religion, (3) nationality, (4) political opinion, or (5) membership in a particular social group. The fear of persecution must be either by the government of his or her country or by a group that the government is unable or unwilling to control. The ultimate result of asylum status is adjustment of status to permanent residence.\n\nThe applicant must apply for asylum within 1 year of entering the United States or be able to show that either the country conditions have changed or your personal circumstances have changed within the past year prior to your seeking asylum. You may apply for asylum regardless of your immigration status, meaning that you may apply even if you are illegally in the United States.\n\nIt is important that you have the help of a qualified immigration attorney who knows how to apply for asylum on your behalf. At the Law Offices of Nazanin Mazgani, we know many people may not qualify for asylum so we prefer to be honest during the initial consultation. At that time, our attorney will review your claim and will give you an honest assessment of your chances. If we find that your chances are good and you decide to move forward, we will do everything possible to help you be successful.",
  },
  {
    title: "Work Permits - Green Card Through Employment",
    description: "As part of our services for immigrants and their employers, we assist clients who seek a green card and permanent residence through their jobs. Our services include employment-based petitions for H-1B Visas, H-2A Visas, H-2B Visas, H-3 Visas, and TN Visas. To obtain immigration benefits, the job sought by a client must qualify under certain employment preference categories.",
    details: "Employment Preference Categories:\n\n**First Preference: Priority Workers**\n(1) Employees with Extraordinary Ability must show:\n• Achievements which have brought national or international acclaim\n• Their job in the U.S. will be within their area of expertise\n• Their extraordinary ability will substantially benefit the United States\n(2) Outstanding Professors and Researchers\n(3) Corporate Executives and Managers\n\n**Second Preference: Professionals with Advanced Degrees**\nAll Persons With Exceptional Ability In The Sciences, Arts, Or Business.\n\n**Third Preference: Skilled And Unskilled Workers**\nIncluding Professionals With No Advanced Degree.\n\n**Fourth Preference: Special Immigrants**\nIncluding Religious Workers And Former U.S. Government Employees.\n\n**Fifth Preference: Investors**\nInvestors Are Required To Invest $500,000 To $1,000,000 In New Businesses Which Will Create Jobs.",
  },
  {
    title: "Family Immigration",
    description: "The majority of all immigrant visas issued each year are from petitions from family members who already live in the United States as citizens or lawful permanent residents.",
    details: "The United States government has made it clear they want you to be able to live with your family. Unfortunately, because of the popularity of this process there has been a lot of abuse and false marriages to circumvent family immigration laws. Because of this, the process has become much more complicated than it needs to be and so many people now turn to attorneys to help them be successful. Please contact our office so we may help you with any family immigrations needs you may have.",
  },
  {
    title: "Provisional Waivers",
    description: "The Obama Administration changed the process for thousands of immigrants who are married to U.S. citizens and residents. Certain immigrant visa applicants who are spouses of U.S. citizens or Lawful Permanent Residents can now apply for a provisional waiver.",
    details: "The provisional presence waiver process allows individuals, who only need a waiver, to apply for provisional waivers in the United States at a U.S. embassy or consulate abroad.\n\nIf you are married to a U.S. citizen or permanent resident, now is the best time to start your immigration process.",
  },
  {
    title: "Temporary Protected Status",
    description: "Help eligible nationals from designated countries apply for and maintain Temporary Protected Status.",
  },
  {
    title: "Travel Ban",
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

      <Layout>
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

              {/* Services Accordion */}
              <div className="mb-16">
                <Accordion type="single" collapsible className="space-y-4">
                  {immigrationServices.map((service, index) => (
                    <AccordionItem
                      key={index}
                      value={`service-${index}`}
                      className="rounded-lg border border-accent/20 bg-card px-6"
                    >
                      <AccordionTrigger className="text-left font-bold text-primary hover:text-accent hover:no-underline text-xl">
                        {service.title}
                      </AccordionTrigger>
                      <AccordionContent className="pt-4">
                        <p className="mb-4 text-base text-muted-foreground leading-relaxed">
                          {service.description}
                        </p>
                        {service.details && (
                          <div className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                            {service.details}
                          </div>
                        )}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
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
      </Layout>
    </>
  );
};

export default Immigration;
