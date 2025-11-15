import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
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
        q: "How long does the immigration process take?",
        a: "The timeline varies greatly depending on the type of application. Family-based green cards can take anywhere from several months to several years. Employment-based cases may be faster. Asylum cases depend on court backlogs. We can provide a more accurate timeline once we review your specific situation.",
      },
      {
        q: "Can I work while my immigration case is pending?",
        a: "It depends on your current status and the type of application. Some applicants may apply for an Employment Authorization Document (EAD) while their case is pending. We can help you determine your eligibility and apply for work authorization if available.",
      },
      {
        q: "What happens if my visa application is denied?",
        a: "If your application is denied, you may have options for appeal or reapplication depending on the type of case and reason for denial. We'll review the denial notice, explain your options, and help you determine the best course of action.",
      },
      {
        q: "Do I need a lawyer for my immigration case?",
        a: "While it's possible to file immigration applications without a lawyer, having experienced legal representation significantly increases your chances of success. Immigration law is complex and constantly changing. An attorney can help you avoid costly mistakes, gather proper documentation, and navigate the process efficiently.",
      },
      {
        q: "What is the difference between a green card and citizenship?",
        a: "A green card (permanent residency) allows you to live and work in the U.S. permanently, but you remain a citizen of your home country. U.S. citizenship (obtained through naturalization) provides additional benefits including the right to vote, hold certain government jobs, and travel with a U.S. passport. Green card holders can apply for citizenship after meeting residency requirements.",
      },
    ],
  },
  {
    category: "Social Security Disability",
    questions: [
      {
        q: "What is the difference between SSDI and SSI?",
        a: "SSDI (Social Security Disability Insurance) is for individuals who have worked and paid Social Security taxes. The benefit amount is based on your work history. SSI (Supplemental Security Income) is a needs-based program for disabled individuals with limited income and resources, regardless of work history.",
      },
      {
        q: "How long does it take to get approved for disability benefits?",
        a: "Initial applications typically take 3-6 months. If denied and you appeal, the process can take longer - often 12-24 months to get a hearing before an Administrative Law Judge. Having an experienced attorney can help streamline the process and improve your chances of approval.",
      },
      {
        q: "What happens if my disability claim is denied?",
        a: "If your initial claim is denied, you have the right to appeal. The appeals process includes several levels: reconsideration, hearing before an Administrative Law Judge, Appeals Council review, and federal court review. Many claims that are initially denied are eventually approved on appeal, especially with proper legal representation.",
      },
      {
        q: "Can I work while receiving disability benefits?",
        a: "You may engage in limited work while receiving SSDI, as long as your earnings don't exceed the Substantial Gainful Activity (SGA) limit set by Social Security. For SSI, your earnings will affect your benefit amount. We can explain the work incentive programs that allow you to test your ability to work without immediately losing benefits.",
      },
      {
        q: "Do I need to pay you upfront for disability representation?",
        a: "No. We handle disability cases on a contingency fee basis. You don't pay attorney fees unless we win your case. If we're successful, the fee is capped by federal law at 25% of your past-due benefits, up to a maximum amount set by Social Security.",
      },
    ],
  },
  {
    category: "Personal Injury",
    questions: [
      {
        q: "How much is my personal injury case worth?",
        a: "The value depends on many factors including the severity of your injuries, medical expenses, lost wages, pain and suffering, and the circumstances of the accident. We'll evaluate your case during a free consultation and provide an honest assessment of its potential value.",
      },
      {
        q: "How long do I have to file a personal injury claim?",
        a: "In California, the statute of limitations for most personal injury cases is two years from the date of injury. However, there are exceptions and special rules for certain cases. It's important to consult with an attorney as soon as possible to protect your rights.",
      },
      {
        q: "What if I was partially at fault for the accident?",
        a: "California follows a pure comparative negligence rule. This means you can still recover damages even if you were partially at fault, but your compensation will be reduced by your percentage of fault. For example, if you were 20% at fault, you can recover 80% of your damages.",
      },
      {
        q: "Should I accept the insurance company's settlement offer?",
        a: "We strongly recommend consulting with an attorney before accepting any settlement offer. Insurance companies often make lowball initial offers hoping you'll accept quickly. An attorney can evaluate whether the offer is fair based on the full extent of your damages and negotiate for better compensation.",
      },
      {
        q: "What if I can't afford a personal injury attorney?",
        a: "Our personal injury cases are handled on a contingency fee basis. You don't pay any upfront fees or costs. We only get paid if we successfully recover compensation for you. Your initial consultation is completely free.",
      },
    ],
  },
  {
    category: "General Questions",
    questions: [
      {
        q: "How much do you charge for legal services?",
        a: "Our fee structure varies by practice area. Immigration cases are typically billed on a flat-fee basis depending on the type of service. Personal injury and Social Security disability cases are handled on contingency (no upfront fees). We offer a free initial consultation to discuss your case and explain fees in detail.",
      },
      {
        q: "Do you offer free consultations?",
        a: "Yes, we offer free initial consultations for all practice areas. This gives us a chance to understand your situation and allows you to ask questions about our services and approach without any financial commitment.",
      },
      {
        q: "What should I bring to my consultation?",
        a: "Bring any documents related to your case: immigration papers, medical records, accident reports, insurance correspondence, denial notices, etc. A list of questions you want to ask is also helpful. Don't worry if you don't have all documents - we can discuss what's needed during the consultation.",
      },
      {
        q: "How long will my case take?",
        a: "The timeline varies significantly based on the type of case, its complexity, and various external factors. During your consultation, we can provide a more specific estimate based on your particular situation.",
      },
      {
        q: "Will I work directly with the attorney?",
        a: "Yes. Attorney Nazanin Mazgani personally handles all cases and maintains direct communication with clients. While our team may assist with certain tasks, you'll have regular contact with your attorney throughout your case.",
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

      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12">
            <div className="container mx-auto px-4">
              <h1 className="mb-4 text-4xl font-bold text-primary md:text-5xl">
                Frequently Asked Questions
              </h1>
              <p className="text-xl text-muted-foreground">
                Common Questions About Our Legal Services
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
        </main>
        <Footer />
      </div>
    </>
  );
};

export default FAQ;
