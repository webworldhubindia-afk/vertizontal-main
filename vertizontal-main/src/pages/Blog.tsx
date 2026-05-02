import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const posts = [
  { title: "The Future of AI in Enterprise Consulting", date: "Mar 15, 2025", category: "Technology", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop", excerpt: "Exploring how artificial intelligence is reshaping the consulting industry and creating new opportunities for enterprise growth." },
  { title: "Digital Transformation: A 2025 Roadmap", date: "Mar 10, 2025", category: "Strategy", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop", excerpt: "A comprehensive guide to planning and executing your digital transformation journey in the modern business landscape." },
  { title: "Cybersecurity Best Practices for SMEs", date: "Mar 5, 2025", category: "Security", image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop", excerpt: "Essential cybersecurity measures every small and medium enterprise should implement to protect their digital assets." },
  { title: "Cloud Migration: Lessons Learned", date: "Feb 28, 2025", category: "Cloud", image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&h=400&fit=crop", excerpt: "Key insights and common pitfalls from our experience migrating 100+ enterprises to cloud infrastructure." },
  { title: "Building High-Performance Teams", date: "Feb 20, 2025", category: "Leadership", image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop", excerpt: "Strategies for assembling and nurturing teams that consistently deliver exceptional results." },
  { title: "Data-Driven Decision Making", date: "Feb 15, 2025", category: "Analytics", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop", excerpt: "How leveraging data analytics can transform your business decisions and drive measurable outcomes." },
];

const fade = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } };

const Blog = () => (
  <>
    <section className="gradient-navy text-primary-foreground section-padding">
      <div className="container mx-auto text-center">
        <motion.h1 {...fade} className="text-4xl md:text-6xl font-display font-bold mb-4">Blog & Insights</motion.h1>
        <motion.p {...fade} transition={{ delay: 0.2 }} className="text-lg text-primary-foreground/70 max-w-2xl mx-auto">
          Stay informed with the latest industry trends and expert perspectives.
        </motion.p>
      </div>
    </section>

    <section className="section-padding">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((p, i) => (
            <motion.article
              key={p.title}
              {...fade}
              transition={{ delay: (i % 3) * 0.1 }}
              className="glass-card overflow-hidden hover-lift group"
            >
              <div className="overflow-hidden">
                <img src={p.image} alt={p.title} className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">{p.category}</span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" /> {p.date}
                  </span>
                </div>
                <h3 className="text-lg font-display font-semibold text-foreground mb-2 line-clamp-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{p.excerpt}</p>
                <Button variant="ghost" className="text-primary p-0 h-auto font-semibold text-sm">
                  Read More <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default Blog;
