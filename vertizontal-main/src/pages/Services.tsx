import { motion } from "framer-motion";
import {
  BarChart3, Globe, Code, TrendingUp, Shield, Lightbulb,
  Cpu, Database, Cloud, Workflow, LineChart, Megaphone,
} from "lucide-react";

const services = [
  { icon: BarChart3, title: "Business Consulting", desc: "Strategic advisory services that optimize operations, reduce costs, and drive sustainable growth for enterprises of all sizes." },
  { icon: Globe, title: "Digital Transformation", desc: "Comprehensive digital solutions from cloud migration to process automation that modernize your business for the digital age." },
  { icon: Code, title: "Custom Software Development", desc: "Full-stack development services building scalable, secure applications tailored to your unique business requirements." },
  { icon: TrendingUp, title: "Market Research & Analytics", desc: "Data-driven market intelligence and predictive analytics that help you identify opportunities and make informed decisions." },
  { icon: Shield, title: "Cybersecurity Services", desc: "End-to-end security solutions including audits, compliance management, and real-time threat detection and response." },
  { icon: Lightbulb, title: "Innovation Lab", desc: "Research & development services leveraging emerging technologies like AI, blockchain, and IoT for competitive advantage." },
  { icon: Cpu, title: "AI & Machine Learning", desc: "Intelligent automation and AI-powered insights that streamline operations and unlock hidden value in your data." },
  { icon: Database, title: "Data Engineering", desc: "Building robust data pipelines, warehouses, and lakes that transform raw data into actionable business intelligence." },
  { icon: Cloud, title: "Cloud Infrastructure", desc: "Multi-cloud strategy, migration, and management services ensuring reliability, scalability, and cost optimization." },
  { icon: Workflow, title: "Process Automation", desc: "RPA and workflow automation solutions that eliminate manual tasks and boost productivity across your organization." },
  { icon: LineChart, title: "Financial Advisory", desc: "Expert financial planning, M&A advisory, and investment strategy services for corporate growth and stability." },
  { icon: Megaphone, title: "Digital Marketing", desc: "Performance-driven digital marketing strategies including SEO, SEM, social media, and content marketing campaigns." },
];

const fade = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } };

const Services = () => (
  <>
    <section className="gradient-navy text-primary-foreground section-padding">
      <div className="container mx-auto text-center">
        <motion.h1 {...fade} className="text-4xl md:text-6xl font-display font-bold mb-4">Our Services</motion.h1>
        <motion.p {...fade} transition={{ delay: 0.2 }} className="text-lg text-primary-foreground/70 max-w-2xl mx-auto">
          Comprehensive solutions designed to accelerate your business growth.
        </motion.p>
      </div>
    </section>

    <section className="section-padding">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              {...fade}
              transition={{ delay: (i % 6) * 0.1 }}
              className="glass-card p-8 hover-lift group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <s.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-3 text-foreground">{s.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default Services;
