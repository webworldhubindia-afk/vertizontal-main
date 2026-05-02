import { motion } from "framer-motion";
import { Play, Pause } from "lucide-react";
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";

const VideoSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const videoUrl = "https://www.youtube.com/embed/Y_jJ1hsIyd0?autoplay=1&rel=0&modestbranding=1";

  const handlePlay = () => {
    setIsPlaying(true);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-navy via-blue-900 to-navy relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl transform translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-primary/20 text-primary-foreground border border-primary/30 mb-4">
            Watch Our Video
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-4">
            Discover Excellence in Action
          </h2>
          <p className="text-lg text-primary-foreground/70 max-w-2xl mx-auto">
            Experience how we're transforming businesses with innovative solutions and cutting-edge technology
          </p>
        </motion.div>

        {/* Video Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-black/50 backdrop-blur-sm border border-white/10">
            {/* Play Button Overlay (shown when not playing) */}
            {!isPlaying && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute inset-0 flex items-center justify-center z-20 bg-black/40 backdrop-blur-[2px]"
              >
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handlePlay}
                  className="w-24 h-24 rounded-full bg-primary/90 hover:bg-primary flex items-center justify-center shadow-2xl transition-all duration-300 group"
                >
                  <Play className="w-10 h-10 text-white ml-1 group-hover:scale-110 transition-transform" />
                </motion.button>
              </motion.div>
            )}

            {/* Video Thumbnail/Overlay */}
            {!isPlaying && (
              <div className="absolute inset-0 z-10">
                <img
                  src="https://img.youtube.com/vi/Y_jJ1hsIyd0/maxresdefault.jpg"
                  alt="Video Thumbnail"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />
              </div>
            )}

            {/* Responsive Video Iframe */}
            <div className="relative aspect-video">
              {isPlaying ? (
                <iframe
                  ref={iframeRef}
                  src={videoUrl}
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              ) : (
                <div className="absolute inset-0 bg-black/20" />
              )}
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-1 -left-1 w-32 h-32 bg-primary/20 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -top-1 -right-1 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl pointer-events-none" />
          </div>

          {/* Video Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
          >
            {[
              { number: "01", title: "Innovation", desc: "Cutting-edge solutions" },
              { number: "02", title: "Excellence", desc: "Quality in every project" },
              { number: "03", title: "Trust", desc: "Reliable partnership" }
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:border-primary/50 transition-all duration-300"
              >
                <span className="text-4xl font-bold text-primary/50 mb-2 block">{item.number}</span>
                <h3 className="text-xl font-semibold text-primary-foreground mb-2">{item.title}</h3>
                <p className="text-primary-foreground/60 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mt-12"
          >
            <Button variant="hero-outline" size="lg" className="px-8 py-6 text-lg border-2">
              Learn More About Us
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;
