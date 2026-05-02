import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle, Users, Award, Clock, Headphones, Zap } from "lucide-react";

const features = [
  { icon: CheckCircle, title: "Proven Track Record", desc: "500+ successful projects delivered across diverse industries." },
  { icon: Users, title: "Expert Team", desc: "200+ certified professionals with deep domain expertise." },
  { icon: Award, title: "Award Winning", desc: "Recognized globally for innovation and excellence in consulting." },
  { icon: Clock, title: "On-Time Delivery", desc: "98% on-time project delivery rate with zero compromises." },
  { icon: Headphones, title: "24/7 Support", desc: "Round-the-clock dedicated support for all our clients." },
  { icon: Zap, title: "Agile Approach", desc: "Flexible methodologies adapted to your unique requirements." },
];

const WhyChooseUs = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="section-padding">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Why Us</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mt-3 text-foreground">
            Why Choose <span className="gradient-text">Vertizontal</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4 p-6 rounded-2xl hover:bg-card transition-colors group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                <f.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
