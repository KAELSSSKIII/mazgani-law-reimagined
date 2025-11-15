import { Helmet } from "react-helmet";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Here you would typically send the form data to your backend
    // For now, we'll just show a success toast
    toast({
      title: "Message Sent!",
      description: "Thank you for contacting us. We'll get back to you soon.",
    });

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      <Helmet>
        <title>Contact Us - Los Angeles Immigration & Disability Attorney</title>
        <meta
          name="description"
          content="Contact Law Offices of Nazanin Mazgani in Los Angeles. Free consultation for immigration, disability, and personal injury cases. Call (310) 892-0820."
        />
      </Helmet>

      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-12">
            <div className="container mx-auto px-4">
              <h1 className="mb-4 text-4xl font-bold text-primary md:text-5xl">
                Contact Us
              </h1>
              <p className="text-xl text-muted-foreground">
                Schedule Your Free Consultation Today
              </p>
            </div>
          </section>

          {/* Contact Section */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="grid gap-12 lg:grid-cols-2">
                {/* Contact Form */}
                <div>
                  <h2 className="mb-6 text-2xl font-bold text-primary">
                    Send Us a Message
                  </h2>
                  <Card>
                    <CardContent className="p-6">
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="John Doe"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="john@example.com"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="(310) 555-0123"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="message">Message *</Label>
                          <Textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            rows={6}
                            placeholder="Please describe your legal matter..."
                          />
                        </div>

                        <p className="text-xs text-muted-foreground">
                          * By submitting this form, you understand that your communication does not create an attorney-client relationship.
                        </p>

                        <Button
                          type="submit"
                          className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                          size="lg"
                        >
                          Send Message
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </div>

                {/* Contact Information */}
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-primary">
                    Get In Touch
                  </h2>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    We're here to help with your immigration, Social Security disability, and personal injury legal needs. Contact us today for a free consultation.
                  </p>

                  <Card className="border-accent/20">
                    <CardContent className="p-6">
                      <div className="space-y-6">
                        <div className="flex items-start space-x-4">
                          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-accent/10">
                            <Phone className="h-5 w-5 text-accent" />
                          </div>
                          <div>
                            <h3 className="mb-1 font-semibold text-foreground">Phone</h3>
                            <a
                              href="tel:3108920820"
                              className="text-muted-foreground hover:text-accent"
                            >
                              (310) 892-0820
                            </a>
                          </div>
                        </div>

                        <div className="flex items-start space-x-4">
                          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-accent/10">
                            <Mail className="h-5 w-5 text-accent" />
                          </div>
                          <div>
                            <h3 className="mb-1 font-semibold text-foreground">Email</h3>
                            <a
                              href="mailto:mazganilaw@gmail.com"
                              className="text-muted-foreground hover:text-accent"
                            >
                              mazganilaw@gmail.com
                            </a>
                          </div>
                        </div>

                        <div className="flex items-start space-x-4">
                          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-accent/10">
                            <MapPin className="h-5 w-5 text-accent" />
                          </div>
                          <div>
                            <h3 className="mb-1 font-semibold text-foreground">Office Location</h3>
                            <p className="text-muted-foreground">
                              11400 W. Olympic Blvd, Suite 200<br />
                              Los Angeles, CA 90064
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start space-x-4">
                          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-accent/10">
                            <Clock className="h-5 w-5 text-accent" />
                          </div>
                          <div>
                            <h3 className="mb-1 font-semibold text-foreground">Office Hours</h3>
                            <p className="text-sm text-muted-foreground">
                              Monday - Friday: 9:00 AM - 5:00 PM<br />
                              Saturday & Sunday: By Appointment
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Map Embed */}
                  <Card>
                    <CardContent className="p-0">
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.4877938362734!2d-118.43851308478426!3d34.04371708060384!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bbd62849a4ad%3A0xb8a0c5e3a9e9c3c2!2s11400%20W%20Olympic%20Blvd%20%23200%2C%20Los%20Angeles%2C%20CA%2090064!5e0!3m2!1sen!2sus!4v1234567890"
                        width="100%"
                        height="300"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Law Offices of Nazanin Mazgani Location"
                        className="rounded-lg"
                      ></iframe>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Contact;
