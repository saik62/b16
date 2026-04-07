import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronRight, PhoneCall, Star } from "lucide-react";

const Hero = () => {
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

  return (
    <section className="relative min-h-screen flex items-center pt-16 pb-10 md:pt-20 md:pb-12 overflow-hidden bg-muted/30">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-[400px] md:w-[800px] h-[400px] md:h-[800px] bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-primary/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">

          {/* Text content */}
          <motion.div
            className="order-2 lg:order-1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Rating badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white shadow-sm border border-gray-100 mb-5">
              <span className="flex items-center gap-0.5 text-yellow-500">
                {[1,2,3,4,5].map((i) => <Star key={i} size={12} fill="currentColor" />)}
              </span>
              <span className="text-xs font-medium text-gray-600">5.0 Google Rating (72 Reviews)</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-[1.1] tracking-tight mb-4 md:mb-6">
              Your skin deserves{" "}
              <span className="text-primary italic font-serif font-medium">expert care</span>
            </h1>

            <p className="text-base md:text-lg lg:text-xl text-gray-600 mb-6 md:mb-8 max-w-lg leading-relaxed">
              Guntur's most trusted board-certified dermatologist. Personalized treatments for lasting results — because we believe you should{" "}
              <strong className="text-gray-900 font-medium">always be eighteen.</strong>
            </p>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white rounded-full px-6 md:px-8 h-12 md:h-14 text-sm md:text-base shadow-lg shadow-primary/20 transition-all group w-full sm:w-auto"
                onClick={() => scrollTo("appointment")}
                data-testid="hero-book-btn"
              >
                Book Consultation
                <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-6 md:px-8 h-12 md:h-14 text-sm md:text-base border-gray-200 hover:bg-gray-50 text-gray-800 w-full sm:w-auto"
                onClick={() => window.location.href = "tel:+919441789897"}
                data-testid="hero-call-btn"
              >
                <PhoneCall className="mr-2 h-4 w-4 text-primary" />
                +91 94417 89897
              </Button>
            </div>

            {/* Social proof */}
            <div className="mt-8 md:mt-10 flex items-center gap-3 text-sm text-gray-500 font-medium">
              <div className="flex -space-x-2.5">
                {[11, 12, 13, 14].map((i) => (
                  <div key={i} className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i}`} alt="Happy client" className="w-full h-full object-cover" loading="lazy" />
                  </div>
                ))}
              </div>
              <p className="text-xs md:text-sm">
                Join <span className="text-gray-900 font-bold">10,000+</span> happy clients
              </p>
            </div>
          </motion.div>

          {/* Image — single photo, portrait of Dr. Pooja */}
          <motion.div
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <div className="relative w-full max-w-[280px] sm:max-w-xs md:max-w-sm lg:max-w-md">
              {/* Card frame */}
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl bg-white p-2">
                <div className="rounded-[1.6rem] overflow-hidden bg-muted">
                  <img
                    src="/dr-pooja.jpg"
                    alt="Dr. Pooja — MBBS, MD (DVL), Board Certified Dermatologist"
                    className="w-full h-auto object-cover object-top"
                    loading="eager"
                  />
                </div>

                {/* Floating badge — hidden on very small screens */}
                <motion.div
                  className="absolute -left-4 bottom-10 bg-white p-3 md:p-4 rounded-2xl shadow-xl hidden sm:block"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9, duration: 0.5 }}
                >
                  <div className="flex gap-2 md:gap-3 items-center">
                    <div className="bg-secondary/20 p-1.5 md:p-2 rounded-full text-secondary">
                      <Star size={16} fill="currentColor" className="md:w-5 md:h-5" />
                    </div>
                    <div>
                      <p className="text-xs md:text-sm font-bold text-gray-900">Best Dermatologist</p>
                      <p className="text-xs text-gray-500">in Guntur</p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Name card below image on mobile */}
              <div className="mt-3 text-center lg:hidden">
                <p className="font-bold text-gray-900 text-sm">Dr. Pooja Narang</p>
                <p className="text-gray-500 text-xs">MBBS, MD (DVL) — Consultant Dermatologist</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
