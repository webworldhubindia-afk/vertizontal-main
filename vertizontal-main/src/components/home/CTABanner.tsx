import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CTABanner = () => (
  <section className="section-padding gradient-primary relative overflow-hidden">
    <div className="absolute inset-0 opacity-10">
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-primary-foreground blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-primary-foreground blur-3xl" />
    </div>
    <div className="container mx-auto text-center relative z-10">
      <h2 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-6">
        Ready to Transform Your Business?
      </h2>
      <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
        Partner with us to unlock your organization's full potential. Let's build something extraordinary together.
      </p>
      <Link to="/contact">
        <Button variant="gold" size="lg" className="text-base px-8 py-6">
          Start Your Journey <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </Link>
    </div>
  </section>
);

export default CTABanner;
