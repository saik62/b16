import React from "react";
import { Phone, MapPin, Clock, Instagram, Facebook } from "lucide-react";

const Footer = () => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  const quickLinks = [
    { name: "About Dr. Pooja", id: "about" },
    { name: "Our Services", id: "services" },
    { name: "Patient Testimonials", id: "testimonials" },
    { name: "Book Appointment", id: "appointment" },
    { name: "Find Us", id: "location" },
  ];

  const services = [
    "Skin Treatments",
    "Hair Treatments",
    "Laser Treatments",
    "Anti-Aging",
    "Cosmetology",
    "Dermatology",
  ];

  return (
    <footer className="bg-[#1a1a1a] text-white">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="bg-[#2D2D2D] rounded-xl p-2.5">
                <img src="/clinic-logo.png" alt="B18 Skin Clinic Logo" className="h-10 w-auto" />
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Guntur's most trusted dermatology clinic. Board-certified expertise with personalized care for every patient.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/b18skinclinic"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-primary/30 flex items-center justify-center transition-colors"
                data-testid="link-instagram-footer"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-primary/30 flex items-center justify-center transition-colors"
                data-testid="link-facebook-footer"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://wa.me/919441789897"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-green-600/50 flex items-center justify-center transition-colors"
                data-testid="link-whatsapp-footer"
                aria-label="WhatsApp"
              >
                <Phone size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-5 text-sm tracking-wider uppercase">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => link.id === "appointment" ? scrollTo(link.id) : scrollTo(link.id)}
                    className="text-gray-400 hover:text-white text-sm transition-colors text-left"
                    data-testid={`footer-link-${link.id}`}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-5 text-sm tracking-wider uppercase">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <button
                    onClick={() => scrollTo("services")}
                    className="text-gray-400 hover:text-white text-sm transition-colors text-left"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-5 text-sm tracking-wider uppercase">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <MapPin size={16} className="text-primary mt-0.5 flex-shrink-0" />
                <p className="text-gray-400 text-sm leading-relaxed">
                  Amaravathi Rd, beside BVR Convention,<br />
                  opp. Axis Bank, Panduranga Nagar,<br />
                  Guntur, AP 522034
                </p>
              </div>
              <div className="flex gap-3 items-center">
                <Phone size={16} className="text-primary flex-shrink-0" />
                <a href="tel:+919441789897" className="text-gray-400 text-sm hover:text-white transition-colors" data-testid="footer-phone">
                  +91 94417 89897
                </a>
              </div>
              <div className="flex gap-3 items-center">
                <Clock size={16} className="text-primary flex-shrink-0" />
                <p className="text-gray-400 text-sm">10 AM – 9 PM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Dr. Pooja's B18 Skin Clinic. All rights reserved.</p>
          <p className="text-xs">
            <a href="https://www.instagram.com/b18skinclinic" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition-colors">
              @b18skinclinic
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
