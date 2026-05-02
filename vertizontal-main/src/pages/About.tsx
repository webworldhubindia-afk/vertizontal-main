import { motion } from "framer-motion";
import { Target, Eye, Heart, Users } from "lucide-react";

const team = [
  { name: "Arun Mehta", role: "CEO & Founder", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop&crop=face" },
  { name: "Sarah Johnson", role: "CTO", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face" },
  { name: "Vikram Singh", role: "COO", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face" },
  { name: "Priya Nair", role: "VP Engineering", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face" },
];

const timeline = [
  { year: "2010", title: "Founded", desc: "Started as a small consulting firm in New Delhi." },
  { year: "2014", title: "Global Expansion", desc: "Opened offices in Singapore and London." },
  { year: "2018", title: "Digital Pivot", desc: "Launched full-scale digital transformation services." },
  { year: "2022", title: "500+ Projects", desc: "Milestone of 500 successful project deliveries." },
  { year: "2025", title: "AI Integration", desc: "Pioneering AI-driven consulting solutions." },
];

const values = [
  { icon: Target, title: "Mission", desc: "To empower businesses with innovative solutions that drive measurable growth and lasting impact." },
  { icon: Eye, title: "Vision", desc: "To be the world's most trusted partner for enterprise transformation and digital innovation." },
  { icon: Heart, title: "Values", desc: "Integrity, Innovation, Excellence, Collaboration, and Client-First Mindset guide everything we do." },
];

const fade = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } };

const About = () => (
  <>
    {/* Hero */}
    <section className="gradient-navy text-primary-foreground section-padding">
      <div className="container mx-auto text-center">
        <motion.h1 {...fade} className="text-4xl md:text-6xl font-display font-bold mb-4">About Us</motion.h1>
        <motion.p {...fade} transition={{ delay: 0.2 }} className="text-lg text-primary-foreground/70 max-w-2xl mx-auto">
          15+ years of excellence in business consulting and digital transformation.
        </motion.p>
      </div>
    </section>

    {/* Introduction */}
    <section className="section-padding">
      <div className="container mx-auto max-w-4xl">
        <motion.div {...fade} className="text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-foreground">
            Pioneering <span className="gradient-text">Innovation</span> Since 2010
          </h2>
          <p className="text-muted-foreground leading-relaxed text-lg">
            Vertizontal Global is a leading consulting and technology services company committed to helping organizations achieve their full potential. With a presence in 15+ countries and a team of 200+ experts, we deliver comprehensive solutions across strategy, technology, and operations.
          </p>
        </motion.div>
      </div>
    </section>

    {/* Mission Vision Values */}
    <section className="section-padding bg-secondary/50">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <motion.div key={v.title} {...fade} transition={{ delay: i * 0.15 }} className="glass-card p-8 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl gradient-primary flex items-center justify-center mb-6">
                <v.icon className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-3 text-foreground">{v.title}</h3>
              <p className="text-muted-foreground">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Timeline */}
    <section className="section-padding">
      <div className="container mx-auto max-w-3xl">
        <motion.h2 {...fade} className="text-3xl md:text-4xl font-display font-bold text-center mb-16 text-foreground">
          Our <span className="gradient-text">Journey</span>
        </motion.h2>
        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />
          {timeline.map((t, i) => (
            <motion.div
              key={t.year}
              {...fade}
              transition={{ delay: i * 0.15 }}
              className={`relative flex items-center mb-12 ${i % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
            >
              <div className="w-1/2 px-8">
                <div className={`${i % 2 === 0 ? "text-right" : "text-left"}`}>
                  <span className="text-sm font-bold text-primary">{t.year}</span>
                  <h4 className="text-lg font-display font-semibold text-foreground">{t.title}</h4>
                  <p className="text-sm text-muted-foreground">{t.desc}</p>
                </div>
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full gradient-primary border-4 border-background" />
              <div className="w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Team */}
    <section className="section-padding bg-secondary/50">
      <div className="container mx-auto">
        <motion.h2 {...fade} className="text-3xl md:text-4xl font-display font-bold text-center mb-16 text-foreground">
          Leadership <span className="gradient-text">Team</span>
        </motion.h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((m, i) => (
            <motion.div key={m.name} {...fade} transition={{ delay: i * 0.1 }} className="glass-card overflow-hidden hover-lift group">
              <div className="overflow-hidden">
                <img src={m.img} alt={m.name} className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              </div>
              <div className="p-6 text-center">
                <h4 className="font-display font-semibold text-foreground">{m.name}</h4>
                <p className="text-sm text-muted-foreground">{m.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default About;
