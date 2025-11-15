import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactCTA from "@/components/ContactCTA";
import { Card, CardContent } from "@/components/ui/card";

const PersonalInjury = () => {
  return (
    <>
      <Helmet>
        <title>Personal Injury Attorney Los Angeles | Car Accident Lawyer</title>
        <meta
          name="description"
          content="Los Angeles personal injury attorney. Car accident claims, medical expenses, lost wages, pain & suffering. Free consultation: (310) 892-0820."
        />
      </Helmet>

      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12">
            <div className="container mx-auto px-4">
              <h1 className="mb-4 text-4xl font-bold text-primary md:text-5xl">
                Personal Injury Law
              </h1>
              <p className="text-xl text-muted-foreground">
                Fighting for Fair Compensation After Car Accidents and Other Injuries
              </p>
            </div>
          </section>

          {/* Main Content */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="mb-12">
                <h2 className="mb-4 text-3xl font-bold text-primary">
                  Protecting Your Rights After an Injury
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    If you've been injured in a car accident or other incident due to someone else's negligence, you deserve fair compensation for your injuries, medical expenses, lost wages, and pain and suffering. At the Law Offices of Nazanin Mazgani, we provide compassionate and aggressive representation for personal injury victims throughout Los Angeles.
                  </p>
                  <p>
                    Insurance companies often try to minimize payouts or deny claims altogether. Having an experienced attorney on your side can make all the difference in securing the compensation you need to recover and move forward with your life.
                  </p>
                </div>
              </div>

              {/* Services */}
              <div className="mb-12">
                <h2 className="mb-8 text-2xl font-bold text-primary">
                  Personal Injury Services
                </h2>
                <div className="grid gap-6 md:grid-cols-2">
                  <Card className="border-accent/20">
                    <CardContent className="p-6">
                      <h3 className="mb-3 text-xl font-bold text-primary">
                        Car Accident Claims
                      </h3>
                      <p className="text-muted-foreground">
                        Comprehensive representation for victims of car accidents, including collisions with passenger vehicles, trucks, and motorcycles. We handle negotiations with insurance companies and fight for full compensation.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-accent/20">
                    <CardContent className="p-6">
                      <h3 className="mb-3 text-xl font-bold text-primary">
                        Medical Expense Recovery
                      </h3>
                      <p className="text-muted-foreground">
                        Ensure you receive compensation for all medical expenses related to your injury, including emergency care, hospitalization, surgery, rehabilitation, and ongoing treatment.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-accent/20">
                    <CardContent className="p-6">
                      <h3 className="mb-3 text-xl font-bold text-primary">
                        Lost Wage Claims
                      </h3>
                      <p className="text-muted-foreground">
                        Recover compensation for wages lost due to your inability to work, including future lost earning capacity if your injuries result in long-term disability.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-accent/20">
                    <CardContent className="p-6">
                      <h3 className="mb-3 text-xl font-bold text-primary">
                        Pain & Suffering Damages
                      </h3>
                      <p className="text-muted-foreground">
                        Seek compensation for physical pain, emotional distress, loss of enjoyment of life, and other non-economic damages resulting from your injuries.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-accent/20">
                    <CardContent className="p-6">
                      <h3 className="mb-3 text-xl font-bold text-primary">
                        Insurance Negotiations
                      </h3>
                      <p className="text-muted-foreground">
                        Handle all communications and negotiations with insurance adjusters to ensure you're not taken advantage of and receive a fair settlement offer.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-accent/20">
                    <CardContent className="p-6">
                      <h3 className="mb-3 text-xl font-bold text-primary">
                        Pedestrian & Motorcycle Accidents
                      </h3>
                      <p className="text-muted-foreground">
                        Special representation for pedestrians and motorcyclists injured in accidents, recognizing the unique challenges and severity of injuries in these cases.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* What to Do After an Accident */}
              <div className="mb-12 rounded-lg bg-gradient-to-br from-primary/5 to-accent/5 p-8 md:p-12">
                <h2 className="mb-6 text-2xl font-bold text-primary">
                  What to Do After a Car Accident
                </h2>
                
                <div className="space-y-4">
                  <div className="flex items-start">
                    <span className="mr-4 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
                      1
                    </span>
                    <div>
                      <h3 className="mb-1 font-semibold text-foreground">Seek Medical Attention</h3>
                      <p className="text-sm text-muted-foreground">
                        Your health is the top priority. Get medical treatment immediately, even if you don't think you're seriously injured.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <span className="mr-4 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
                      2
                    </span>
                    <div>
                      <h3 className="mb-1 font-semibold text-foreground">Document the Scene</h3>
                      <p className="text-sm text-muted-foreground">
                        If possible, take photos of the accident scene, vehicle damage, and your injuries. Get contact information from witnesses.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <span className="mr-4 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
                      3
                    </span>
                    <div>
                      <h3 className="mb-1 font-semibold text-foreground">Don't Admit Fault</h3>
                      <p className="text-sm text-muted-foreground">
                        Be cooperative with police and emergency responders, but don't admit fault or apologize, as this can be used against you later.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <span className="mr-4 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
                      4
                    </span>
                    <div>
                      <h3 className="mb-1 font-semibold text-foreground">Notify Your Insurance</h3>
                      <p className="text-sm text-muted-foreground">
                        Report the accident to your insurance company, but be careful about giving recorded statements before consulting an attorney.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <span className="mr-4 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
                      5
                    </span>
                    <div>
                      <h3 className="mb-1 font-semibold text-foreground">Contact an Attorney</h3>
                      <p className="text-sm text-muted-foreground">
                        Consult with a personal injury attorney as soon as possible to protect your rights and ensure you receive fair compensation.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Why Choose Us */}
              <div>
                <h2 className="mb-6 text-2xl font-bold text-primary">
                  Why Choose Our Personal Injury Services?
                </h2>
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <h3 className="mb-2 text-lg font-semibold text-foreground">
                      No Upfront Fees
                    </h3>
                    <p className="text-muted-foreground">
                      We work on a contingency fee basis, meaning you don't pay unless we win your case. Your initial consultation is always free.
                    </p>
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-semibold text-foreground">
                      Aggressive Representation
                    </h3>
                    <p className="text-muted-foreground">
                      We fight aggressively to maximize your compensation and hold negligent parties accountable for their actions.
                    </p>
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-semibold text-foreground">
                      Compassionate Support
                    </h3>
                    <p className="text-muted-foreground">
                      We understand the physical, emotional, and financial toll of injuries. We provide compassionate support throughout the entire legal process.
                    </p>
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-semibold text-foreground">
                      Proven Results
                    </h3>
                    <p className="text-muted-foreground">
                      A track record of successful settlements and verdicts for personal injury clients throughout Los Angeles.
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

export default PersonalInjury;
