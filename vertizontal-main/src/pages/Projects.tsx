import { motion } from "framer-motion";
import { useState } from "react";

const categories = ["All", "Digital", "Finance", "Healthcare", "E-Commerce"];

const projects = [
  { title: "Smart City Platform", category: "Digital", image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=600&h=400&fit=crop" },
  { title: "Banking Overhaul", category: "Finance", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop" },
  { title: "Healthcare AI System", category: "Healthcare", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop" },
  { title: "E-Commerce Suite", category: "E-Commerce", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop" },
  { title: "FinTech Dashboard", category: "Finance", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop" },
  { title: "Telemedicine App", category: "Healthcare", image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600&h=400&fit=crop" },
  { title: "IoT Logistics", category: "Digital", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop" },
  { title: "Retail Analytics", category: "E-Commerce", image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop" },
];

const fade = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } };

const Projects = () => {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<string | null>(null);
  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <section className="gradient-navy text-primary-foreground section-padding">
        <div className="container mx-auto text-center">
          <motion.h1 {...fade} className="text-4xl md:text-6xl font-display font-bold mb-4">Our Projects</motion.h1>
          <motion.p {...fade} transition={{ delay: 0.2 }} className="text-lg text-primary-foreground/70 max-w-2xl mx-auto">
            A showcase of our transformative work across industries.
          </motion.p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  filter === c
                    ? "gradient-primary text-primary-foreground shadow-md"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((p, i) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="group relative rounded-2xl overflow-hidden hover-lift cursor-pointer"
                onClick={() => setSelected(p.image)}
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-xs font-semibold text-primary uppercase tracking-widest">{p.category}</span>
                  <h3 className="text-lg font-display font-bold text-primary-foreground mt-1">{p.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-navy/90 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <motion.img
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            src={selected}
            alt="Preview"
            className="max-w-full max-h-[80vh] rounded-2xl shadow-2xl"
          />
        </div>
      )}
    </>
  );
};

export default Projects;
