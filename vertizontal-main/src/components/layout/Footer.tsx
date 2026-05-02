import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import { Mail, Phone, MapPin, Youtube, Twitter, Instagram, Linkedin, Facebook, MessageCircle, Languages } from "lucide-react";
import { useEffect } from "react";

const quickLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

const services = [
  "Business Consulting",
  "Digital Transformation",
  "IT Solutions",
  "Project Management",
  "Strategic Planning",
  "Market Research",
];

const Footer = () => {
  useEffect(() => {
    // Load Google Translate script
    const addScript = () => {
      const script = document.createElement('script');
      script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
    };

    (window as any).googleTranslateElementInit = () => {
      if ((window as any).google && (window as any).google.translate) {
        new (window as any).google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            includedLanguages: 'en,hi,es,fr,ar,zh-CN,de,ja,pt,ru,it',
            layout: (window as any).google.translate.TranslateElement.InlineLayout.DROPDOWN,
            autoDisplay: false
          },
          'google_translate_element'
        );
      }
    };

    addScript();
  }, []);

  return (
    <footer className="gradient-navy text-primary-foreground">
      {/* Google Translate Widget */}
      <div className="border-b border-primary-foreground/10 bg-gradient-to-r from-navy/50 to-blue-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col items-center text-center md:flex-row md:text-left justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/20 backdrop-blur-sm flex items-center justify-center shrink-0">
                <Languages className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-base font-semibold">Select Language</h3>
                <p className="text-xs text-primary-foreground/60">Choose your preferred language</p>
              </div>
            </div>
            
            <div className="relative w-full md:w-auto">
              <div 
                id="google_translate_element" 
                className="modern-translate-widget w-full md:w-auto"
              />
              <style>{`
                .modern-translate-widget {
                  background: rgba(255, 255, 255, 0.95);
                  border-radius: 12px;
                  padding: 8px 12px;
                  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
                  border: 1px solid rgba(255, 255, 255, 0.2);
                  backdrop-filter: blur(10px);
                  transition: all 0.3s ease;
                  width: 100%;
                }
                
                @media (min-width: 768px) {
                  .modern-translate-widget {
                    width: auto;
                    padding: 8px 16px;
                  }
                }
                
                .modern-translate-widget:hover {
                  box-shadow: 0 6px 25px rgba(0, 0, 0, 0.2);
                  transform: translateY(-2px);
                }
                
                .modern-translate-widget select {
                  background: transparent;
                  border: none;
                  color: #1e293b;
                  font-size: 14px;
                  font-weight: 500;
                  cursor: pointer;
                  outline: none;
                  padding: 8px 28px 8px 12px;
                  width: 100%;
                  appearance: none;
                  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%233b82f6'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E");
                  background-repeat: no-repeat;
                  background-position: right 8px center;
                  background-size: 16px;
                }
                
                @media (min-width: 768px) {
                  .modern-translate-widget select {
                    width: auto;
                    min-width: 180px;
                  }
                }
                
                .modern-translate-widget select:hover {
                  color: #3b82f6;
                }
                
                .modern-translate-widget select:focus {
                  outline: 2px solid #3b82f6;
                  outline-offset: 2px;
                }
                
                .goog-te-menu-value {
                  font-family: 'Inter', 'Poppins', system-ui, sans-serif !important;
                }
                
                .goog-logo-link {
                  display: none !important;
                }
                
                .goog-te-gadget {
                  color: transparent !important;
                }
                
                .goog-te-gadget > span > a {
                  display: none !important;
                }
                
                .goog-te-gadget > span {
                  color: transparent !important;
                }
                
                /* Hide Google branding */
                .goog-te-banner-frame {
                  display: none !important;
                }
                
                body {
                  top: 0 !important;
                }
                
                /* Custom dropdown styling */
                .goog-te-menu-frame {
                  max-height: 400px !important;
                  overflow-y: auto !important;
                  border-radius: 12px !important;
                  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2) !important;
                  border: 1px solid rgba(59, 130, 246, 0.2) !important;
                }
                
                .goog-te-menu-frame .goog-te-menu2 {
                  font-family: 'Inter', 'Poppins', system-ui, sans-serif !important;
                }
                
                .goog-te-menu-frame .goog-te-menu2-item {
                  padding: 10px 16px !important;
                  transition: all 0.2s ease !important;
                }
                
                .goog-te-menu-frame .goog-te-menu2-item:hover {
                  background-color: #eff6ff !important;
                  color: #3b82f6 !important;
                }
                
                .goog-te-menu-frame .goog-te-menu2-item-selected {
                  background-color: #dbeafe !important;
                  color: #1e40af !important;
                }
              `}</style>
            </div>
          </div>
          
          {/* Powered by */}
          <div className="mt-4 pt-4 border-t border-primary-foreground/10 flex items-center justify-center gap-2">
            <span className="text-xs text-primary-foreground/50">Powered by</span>
            <span className="text-xs font-medium text-primary-foreground/70 flex items-center gap-1">
              <Languages className="w-3 h-3" />
              Google Translate
            </span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src={logo} alt="Vertizontal Global Logo" className="h-14 w-auto object-contain" />
              <span className="font-display text-xl font-bold"></span>
            </div>
            <p className="text-primary-foreground/60 text-sm leading-relaxed mb-6">
              Delivering innovative business solutions and driving digital transformation for enterprises worldwide since 2010.
            </p>
            <div className="flex gap-3">
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-red-600 transition-all duration-300 hover:scale-110 group"
                title="YouTube"
              >
                <Youtube className="w-5 h-5 text-primary-foreground group-hover:text-white" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-blue-400 transition-all duration-300 hover:scale-110 group"
                title="Twitter"
              >
                <Twitter className="w-5 h-5 text-primary-foreground group-hover:text-white" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-pink-600 transition-all duration-300 hover:scale-110 group"
                title="Instagram"
              >
                <Instagram className="w-5 h-5 text-primary-foreground group-hover:text-white" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-blue-700 transition-all duration-300 hover:scale-110 group"
                title="LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-primary-foreground group-hover:text-white" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-blue-600 transition-all duration-300 hover:scale-110 group"
                title="Facebook"
              >
                <Facebook className="w-5 h-5 text-primary-foreground group-hover:text-white" />
              </a>
              <a
                href="https://wa.me/918266985166"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-green-600 transition-all duration-300 hover:scale-110 group"
                title="WhatsApp"
              >
                <MessageCircle className="w-5 h-5 text-primary-foreground group-hover:text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-primary-foreground/60 hover:text-primary-foreground transition-colors text-sm">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s} className="text-primary-foreground/60 text-sm">{s}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6">Contact Us</h4>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3 text-primary-foreground/60">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                <span>4/188 D, Ground Floor, Nearby Kirmani Masjid, Hamdard Nagar B, Anoop Shahar Road, Jamalpur, Aligarh, Uttar Pradesh 202002</span>
              </div>
              <a href="tel:+919876543210" className="flex items-center gap-3 text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                <Phone className="w-4 h-4 shrink-0 text-primary" />
                8266985166, +91-5713585150 +917668501291
              </a>
              <a href="mailto:info@company.com" className="flex items-center gap-3 text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                <Mail className="w-4 h-4 shrink-0 text-primary" />
                vertizontal.vzgs@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/50">
          <p>Designed & Developed By Web World Hub (A Unit Of MR Group Of Companies)</p>
          <a href="https://www.webworldhub.co.in/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
            https://www.webworldhub.co.in/
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;









