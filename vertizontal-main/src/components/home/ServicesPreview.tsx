import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  BarChart3, Globe, Lightbulb, Shield, Code, TrendingUp,
} from "lucide-react";

const services = [
  { icon: BarChart3, title: "Business Consulting", desc: "Strategic advisory services to optimize operations and drive sustainable growth." },
  { icon: Globe, title: "Digital Transformation", desc: "End-to-end digital solutions that modernize your business processes." },
  { icon: Code, title: "IT Solutions", desc: "Custom software development and infrastructure management services." },
  { icon: TrendingUp, title: "Market Research", desc: "Data-driven insights to identify opportunities and mitigate risks." },
  { icon: Shield, title: "Risk Management", desc: "Comprehensive risk assessment and mitigation strategies." },
  { icon: Lightbulb, title: "Innovation Lab", desc: "Cutting-edge R&D services to keep your business ahead of the curve." },
];

const ServicesPreview = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="section-padding bg-secondary/50">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">What We Do</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mt-3 text-foreground">
            Our <span className="gradient-text">Services</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 hover-lift group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <s.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-3 text-foreground">{s.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
