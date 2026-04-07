import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";

const Location = () => {
  return (
    <section id="location" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase block mb-4">
            Find Us
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">
            Visit us in Guntur
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Conveniently located on Amaravathi Road, Guntur — easy to find, easy to reach.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Info cards */}
          <motion.div
            className="lg:col-span-2 space-y-5"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6">
              <div className="flex gap-4 items-start">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-1">Clinic Address</p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Amaravathi Rd, beside BVR Convention,<br />
                    opp. Axis Bank, Panduranga Nagar,<br />
                    Guntur, Andhra Pradesh 522034
                  </p>
                  <a
                    href="https://maps.google.com/?q=Dr+Pooja+B18+Skin+Clinic+Guntur+Panduranga+Nagar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-primary text-xs font-semibold mt-3 hover:text-primary/80 transition-colors"
                    data-testid="link-directions"
                  >
                    Get Directions <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6">
              <div className="flex gap-4 items-start">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-1">Contact</p>
                  <a
                    href="tel:+919441789897"
                    className="text-gray-600 text-sm hover:text-primary transition-colors font-medium block"
                    data-testid="link-phone-location"
                  >
                    +91 94417 89897
                  </a>
                  <a
                    href="https://wa.me/919441789897"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-600 text-xs font-semibold mt-1.5 hover:text-green-700 transition-colors inline-flex items-center gap-1"
                    data-testid="link-whatsapp-location"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6">
              <div className="flex gap-4 items-start">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-2">Clinic Hours</p>
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Monday – Saturday</span>
                      <span className="font-medium text-gray-900">10 AM – 9 PM</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Sunday</span>
                      <span className="font-medium text-gray-900">10 AM – 2 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary rounded-2xl p-6 text-white">
              <p className="font-bold text-lg mb-1">Ready to visit us?</p>
              <p className="text-white/80 text-sm mb-4">Call ahead for priority scheduling.</p>
              <a
                href="tel:+919441789897"
                className="inline-flex items-center gap-2 bg-white text-primary font-semibold text-sm rounded-full px-5 py-2.5 hover:bg-white/90 transition-colors"
                data-testid="link-call-now"
              >
                <Phone size={15} />
                Call Now
              </a>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 aspect-[4/3] lg:h-[480px]">
              <iframe
                title="B18 Skin Clinic Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3826.396949432!2d80.4460987!3d16.3113!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35ef5bc01a0151%3A0x1eb1b!2sAmaravathi+Rd%2C+Panduranga+Nagar%2C+Guntur%2C+Andhra+Pradesh+522034!5e0!3m2!1sen!2sin!4v1691234567890!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                data-testid="iframe-map"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Location;
