import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Phone, Mail } from "lucide-react";

const ContactCTA = () => {
  return (
    <section className="bg-primary py-16 text-primary-foreground md:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Ready to Discuss Your Case?
          </h2>
          <p className="mb-8 text-lg opacity-90">
            Contact us today for a free consultation. We're here to help you navigate your legal challenges with experience and compassion.
          </p>
          <div className="flex flex-col justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Link to="/contact">
                <Mail className="mr-2 h-5 w-5" />
                Schedule Consultation
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              <a href="tel:3108920820">
                <Phone className="mr-2 h-5 w-5" />
                Call (310) 892-0820
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
