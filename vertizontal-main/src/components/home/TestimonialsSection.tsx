import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const testimonials = [
  { name: "Rajesh Kumar", role: "CEO, TechVista", text: "Vertizontal Global transformed our entire digital infrastructure. Their team's expertise and dedication exceeded our expectations.", rating: 5 },
  { name: "Sarah Mitchell", role: "CTO, GlobalEdge", text: "The strategic consulting services provided were instrumental in our 200% revenue growth over two years.", rating: 5 },
  { name: "Ahmed Hassan", role: "Director, InnovateCo", text: "Professional, responsive, and incredibly knowledgeable. They understood our challenges and delivered beyond expectations.", rating: 5 },
  { name: "Priya Sharma", role: "VP, DataCore", text: "Their digital transformation roadmap was precisely what we needed. The ROI has been phenomenal.", rating: 5 },
];

const TestimonialsSection = () => {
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
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Testimonials</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mt-3 text-foreground">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
        </motion.div>

        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          spaceBetween={32}
          slidesPerView={1}
          breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.name}>
              <div className="glass-card p-8 h-full">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6 italic">"{t.text}"</p>
                <div>
                  <div className="font-semibold text-foreground">{t.name}</div>
                  <div className="text-sm text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TestimonialsSection;
