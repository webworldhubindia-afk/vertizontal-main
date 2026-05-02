import { motion, Variants } from "framer-motion";
import { useState } from "react";
import { X, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";

const images = [
  {
    url: "https://tse1.mm.bing.net/th/id/OIP.nXpw3BC6taWvD4NFGRvScQHaDt?rs=1&pid=ImgDetMain&o=7&rm=3",
    title: "Industrial Excellence",
    description: "State-of-the-art facilities and equipment"
  },
  {
    url: "https://tse1.mm.bing.net/th/id/OIP.FZeRcXwJ-X9b6lLSzA9GYAHaFj?rs=1&pid=ImgDetMain&o=7&rm=3",
    title: "Precision Technology",
    description: "Advanced surveying and measurement solutions"
  },
  {
    url: "https://th.bing.com/th/id/R.d7825d6175d03af6ba9148860235bf24?rik=9jH2H8FJf%2b5uRg&riu=http%3a%2f%2fassets.skyfilabs.com%2fimages%2ftotal-station-4.jpg&ehk=5si8glZHOewdqnQBVjK2O1Voj70FZwdINqQM9shaMoQ%3d&risl=&pid=ImgRaw&r=0",
    title: "Professional Equipment",
    description: "Total station and precision instruments"
  }
];

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/20 mb-4">
            Our Gallery
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-navy mb-4">
            Explore Our Capabilities
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our state-of-the-art equipment and professional solutions in action
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {images.map((image, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer"
              onClick={() => setSelectedImage(index)}
              whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <motion.h3
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    className="text-2xl font-bold text-white mb-2"
                  >
                    {image.title}
                  </motion.h3>
                  <p className="text-white/80 text-sm">{image.description}</p>
                </div>
              </div>

              {/* Zoom Icon */}
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ZoomIn className="w-5 h-5 text-white" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button className="px-8 py-6 text-lg" size="lg">
            View All Projects
          </Button>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          {/* Close Button */}
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors z-50"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Image Container */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", damping: 25 }}
            className="relative max-w-7xl max-h-[90vh] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[selectedImage].url}
              alt={images[selectedImage].title}
              className="max-w-full max-h-[85vh] object-contain rounded-lg"
            />
            
            {/* Image Info */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-navy/90 backdrop-blur-sm px-6 py-4 rounded-full text-center">
              <h3 className="text-xl font-bold text-white mb-1">
                {images[selectedImage].title}
              </h3>
              <p className="text-white/70 text-sm">
                {images[selectedImage].description}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default GallerySection;
