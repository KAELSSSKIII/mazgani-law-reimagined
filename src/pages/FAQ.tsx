import { Helmet } from "react-helmet";
import Layout from "@/components/Layout";
import ContactCTA from "@/components/ContactCTA";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqData = [
  {
    category: "Immigration Law",
    questions: [
      {
        q: "Am I eligible for an employment authorization document under the Consideration of Deferred Action for Childhood Arrivals program?",
        a: "If you entered the country illegally before the age of 16, you may be eligible to defer deportation by obtaining your employment authorization document (EAD). An EAD allows you to work in the United States and pursue legal residency. There are certain requirements for eligibility under the Deferred Action for Childhood Arrivals (DACA) program, which was enacted in 2012. Call the Law Office of Nazanin Mazgani to learn more about DACA and whether or not you are eligible to obtain legal status under this program.",
      },
      {
        q: "How long will my green card remain valid?",
        a: "Permanent residency, obtained through a green card, allows a foreign national to live in work in the United States on a potentially indefinite basis. When a green card is first issued it is often a temporary green card and is valid for two years. After the first two years, providing you have not been convicted of any criminal activity and have maintained your eligibility status, you can apply for a permanent residence visa which is valid for ten years.",
      },
      {
        q: "I am a United States citizen and I am engaged to marry a foreign national. How do we obtain a green card?",
        a: "Your fiancé / fiancée must petition for an immigrant visa, and then after the marriage has taken place, your spouse must petition to adjust his or her status to permanent resident. In order to establish the validity of the marriage, an immigration officer from United States Citizenship and Immigration Services will interview and investigate you and your spouse-to-be. It is strongly recommended that you have an immigration attorney to help you protect your family's future in the United States.",
      },
      {
        q: "I am in the United States on a temporary visit and wish to obtain a permanent visa, what can I do?",
        a: "Changing immigration status while in the United States, can be difficult, and there is no guarantee it can be done. If it is possible, and what you will be required to do, vary from person to person. That is why this kind of question can only be answered after consulting with an experienced immigration attorney. Our attorneys will take the time to review your status and case, analyze the situation at hand, and help you map out the course of action best geared to accomplish your immigration objectives.",
      },
      {
        q: "I have a temporary visa but I want to obtain permanent residency. What is involved in this process?",
        a: "Many students and professionals come to study and work in the United States on a temporary basis and then decide to pursue a long-term stay. This is known as change of status, and it can be a very complicated procedure. Each individual's situation is different, and there is no 'one size fits all' answer. The important thing is to talk to an experienced immigration attorney about your unique situation and work through a reasonable course of action together.",
      },
      {
        q: "I have received a deportation order, is there anything I can do to avoid being deported?",
        a: "If you receive a deportation order or notification, the first thing you must do is contact a knowledgeable immigration attorney at our firm, who will work with you closely to build your deportation defense. You need an attorney who understands and is skilled in all aspects of immigration law. Our attorneys are committed to providing you with the honest, aggressive representation you need.",
      },
      {
        q: "My visa has expired, what can I do?",
        a: "If your visa has expired, the first thing you need to do is contact an immigration attorney from our firm. We will sit down with you, review your current status and situation, and then help you determine the best course of action to pursue. Time is of the essence when it comes to expired visas, so we advise you do no delay.",
      },
      {
        q: "Once I obtain a green card, what do I need in order to obtain citizenship through naturalization?",
        a: "Once an individual has been granted a green card, and if they wish to obtain U.S. citizenship through the naturalization process, there are certain requirements which must be met. You must have been physical present in the U.S., as a green card holder, for at least 50% of the time. You must not be away from the U.S. for any more than one year, and ideally less than six months prior to your citizenship application. You must not have committed a serious crime of moral turpitude. You must be able to write and speak English and more. Consult with one of our attorneys in order to get a complete list of the qualifications and requirements.",
      },
      {
        q: "What does it mean if I received a notice to appear before an immigration court?",
        a: "If you received a notice to appear, this means that you are in removal proceedings. You may, however, be eligible for relief from removal. Call the Los Angeles immigration lawyer at the Mazgani Law Office to talk about your situation and whether or not you qualify for cancellation of removal, asylum, naturalization, withholding of removal, or another type of relief. If you have a criminal record, then this process could be complicated.",
      },
      {
        q: "What type of visa should I get if I want to become a permanent U.S. resident?",
        a: "Depending on your current immigration status or situation, there are a number of visas available to foreign nationals wishing to permanently immigrate to the United States. There is a fiancée visa (if you are a foreign national engaged to a U.S. citizen), family visas (if you have or are the relative of a U.S. citizen and wish to immigrate to the U.S.), a work visa (if you have unique skills or requirements which make you a hot commodity in a particular field or industry), and more.",
      },
      {
        q: "What types of visas are available if I want to come to the U.S. for a visit or temporary stay?",
        a: "If you wish to visit the United States temporarily or be granted entry for a very specific period of time, you will need a non-immigrant visa. Some of the most common types of non-immigrant visas are a student visa (should you be looking to further your education and skills), business investor visas (if you are planning on coming to the U.S. to invest in a business), or a travel visa (if you wish to do some traveling in the U.S.).",
      },
      {
        q: "Which family members can I sponsor for immigration?",
        a: "Family-based immigration is a common means of obtaining lawful permanent residency and citizenship in the United States. In most cases, a citizen of the United States may sponsor his or her mother, father, husband, wife, brother, sister, fiancé / fiancée, and / or child for a green card. If you are not a citizen but you are a lawful permanent resident – meaning you have a green card – you may sponsor your husband, wife, and / or unmarried child in most cases.",
      },
    ],
  },
];

const FAQ = () => {
  return (
    <>
      <Helmet>
        <title>Frequently Asked Questions - Immigration, Disability & Injury Law</title>
        <meta
          name="description"
          content="Find answers to common questions about immigration law, Social Security disability, and personal injury cases. Los Angeles attorney Nazanin Mazgani."
        />
      </Helmet>

      <Layout>
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12">
            <div className="container mx-auto px-4">
              <h1 className="mb-4 text-4xl font-bold text-primary md:text-5xl">
                Frequently Asked Questions
              </h1>
              <p className="text-xl text-muted-foreground">
                For those who are unfamiliar with immigration law, immigration can be a complex and highly confusing subject. In order to assist you, we have compiled some of the most frequently asked questions our firm has received. If you have additional questions about immigration or need to apply for a visa, contact Law Offices of Nazanin Mazgani today.
              </p>
            </div>
          </section>

          {/* FAQ Content */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="mx-auto max-w-4xl">
                <p className="mb-12 text-center text-lg text-muted-foreground">
                  Below are answers to some of the most common questions we receive. If you don't find your answer here, please don't hesitate to contact us for a free consultation.
                </p>

                <div className="space-y-12">
                  {faqData.map((category, index) => (
                    <div key={index}>
                      <h2 className="mb-6 text-2xl font-bold text-primary">
                        {category.category}
                      </h2>
                      <Accordion type="single" collapsible className="space-y-4">
                        {category.questions.map((item, qIndex) => (
                          <AccordionItem
                            key={qIndex}
                            value={`${index}-${qIndex}`}
                            className="rounded-lg border border-border bg-card px-6"
                          >
                            <AccordionTrigger className="text-left font-semibold text-foreground hover:text-accent hover:no-underline">
                              {item.q}
                            </AccordionTrigger>
                            <AccordionContent className="text-muted-foreground leading-relaxed">
                              {item.a}
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>
                  ))}
                </div>

                <div className="mt-12 rounded-lg bg-gradient-to-br from-primary/5 to-accent/5 p-8 text-center">
                  <h3 className="mb-4 text-2xl font-bold text-primary">
                    Still Have Questions?
                  </h3>
                  <p className="mb-6 text-muted-foreground">
                    We're here to help. Contact us today for a free consultation to discuss your specific legal situation.
                  </p>
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-md bg-accent px-8 py-3 text-accent-foreground transition-colors hover:bg-accent/90"
                  >
                    Contact Us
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

export default FAQ;
