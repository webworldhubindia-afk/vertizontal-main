import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

// Using placeholder logos - replace with actual logo imports when available
const clients = [
  { name: "TechVista", logo: "https://cdn2.f-cdn.com/contestentries/2374511/72355965/65e704723a54b_thumbCard.jpg" },
  { name: "GlobalEdge", logo: "https://globaledge.msu.edu/content/logos/globaledge_1_4.png" },
  { name: "InnovateCo", logo: "https://img.freepik.com/premium-vector/innovative-logo-design_979099-138.jpg" },
  { name: "DataCore", logo: "https://images.seeklogo.com/logo-png/46/1/datacore-software-logo-png_seeklogo-466982.png" },
  { name: "CloudNine", logo: "https://www.clipartmax.com/png/middle/219-2192437_clipart-info-cloudnine-hospital.png" },
  { name: "MetaPeak", logo: "https://mms.businesswire.com/media/20210126005188/en/854391/23/Metapack_Logo_thumbnail.jpg" },
  { name: "NexGen", logo: "https://images.seeklogo.com/logo-png/61/1/nexgen-logo-png_seeklogo-614615.png" },
 
];

const ClientsCarousel = () => (
  <section className="py-16 border-y border-border/50">
    <div className="container mx-auto px-4">
      <p className="text-center text-sm text-muted-foreground uppercase tracking-widest mb-10">
        Trusted By Industry Leaders
      </p>

      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        spaceBetween={48}
        slidesPerView={2}
        breakpoints={{
          640: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 6 },
        }}
        loop
      >
        {clients.map((client) => (
          <SwiperSlide key={client.name}>
            <div className="flex items-center justify-center h-20 opacity-50 hover:opacity-100 transition">
              <img
                src={client.logo}
                alt={client.name}
                className="h-12 object-contain grayscale hover:grayscale-0 transition"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  </section>
);

export default ClientsCarousel;