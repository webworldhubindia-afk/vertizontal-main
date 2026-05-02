import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const AboutPreview = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="section-padding">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-widest">About Us</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold mt-3 mb-6 text-foreground">
              Building Tomorrow's <span className="gradient-text">Enterprises</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Since 2010, Vertizontal Global has been at the forefront of business transformation, helping organizations navigate complex challenges with innovative strategies and cutting-edge technology solutions.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our team of 200+ experts across 15 countries delivers measurable results that drive sustainable growth and competitive advantage.
            </p>
            <div className="grid grid-cols-3 gap-6 mb-8">
              {[
                { value: "500+", label: "Projects" },
                { value: "200+", label: "Experts" },
                { value: "15+", label: "Countries" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-3xl font-bold gradient-text">{s.value}</div>
                  <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
                </div>
              ))}
            </div>
            <Link to="/about">
              <Button variant="hero" size="lg">
                Discover More <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=500&fit=crop"
                alt="Modern office"
                className="w-full h-[500px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 glass-card p-6 animate-float">
              <div className="text-2xl font-bold gradient-text">15+</div>
              <div className="text-sm text-muted-foreground">Years of Excellence</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
