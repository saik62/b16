import React from "react";
import { motion } from "framer-motion";
import { Award, Users, Heart, Clock } from "lucide-react";

const stats = [
  { icon: Users, value: "10,000+", label: "Happy Clients" },
  { icon: Award, value: "MBBS, MD", label: "Qualified Doctor" },
  { icon: Heart, value: "5.0", label: "Google Rating" },
  { icon: Clock, value: "10+ Years", label: "Experience" },
];

const About = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Image side — treatment photo */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <div className="relative max-w-sm mx-auto lg:mx-0">
              <div className="absolute inset-0 bg-primary/10 rounded-3xl rotate-2 scale-95" />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/dr-pooja-treating.jpg"
                  alt="Dr. Pooja treating a patient at B18 Skin Clinic"
                  className="w-full h-auto object-cover"
                  data-testid="img-dr-pooja-treatment"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent p-4 md:p-6">
                  <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-3 md:p-4 text-white">
                    <p className="font-bold text-sm md:text-base">Dr. Pooja in action</p>
                    <p className="text-xs md:text-sm opacity-80">Advanced skin treatment at B18 Clinic</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating credential card — desktop only */}
            <motion.div
              className="absolute -right-4 top-8 bg-white rounded-2xl shadow-xl p-4 hidden lg:block"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Award size={20} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Certification</p>
                  <p className="text-sm font-bold text-gray-900">Board Certified</p>
                  <p className="text-xs text-gray-600">Dermatologist</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <span className="text-primary text-xs md:text-sm font-semibold tracking-widest uppercase block mb-3 md:mb-4">
              About Dr. Pooja
            </span>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4 md:mb-6">
              Dedicated to your skin's health &amp; beauty
            </h2>
            <p className="text-gray-600 text-sm md:text-lg leading-relaxed mb-4 md:mb-6">
              Dr. Pooja is a board-certified dermatologist with MBBS and MD (DVL) qualifications, bringing advanced expertise in Dermatology, Cosmetology, Trichology, and Anti-Aging treatments to Guntur, Andhra Pradesh.
            </p>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6 md:mb-8">
              With over a decade of dedicated practice and a philosophy rooted in personalized care, Dr. Pooja has built a reputation for combining clinical precision with a warm, patient-first approach. Every treatment plan is tailored to your unique skin needs — because no two skins are the same.
            </p>

            <div className="bg-muted/50 rounded-2xl p-4 md:p-5 mb-6 md:mb-8 border border-primary/10">
              <p className="text-gray-800 italic leading-relaxed text-sm md:text-base font-medium">
                "My goal is not just to treat your skin condition, but to help you feel confident and radiant in your own skin. Personalized care is at the heart of everything we do at B18."
              </p>
              <p className="text-primary font-semibold mt-2 md:mt-3 text-xs md:text-sm">— Dr. Pooja, B18 Skin Clinic</p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="bg-white border border-gray-100 rounded-xl p-3 md:p-4 shadow-sm flex items-center gap-2 md:gap-3"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index, duration: 0.5 }}
                  viewport={{ once: true }}
                  data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <stat.icon size={16} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-base md:text-lg leading-none">{stat.value}</p>
                    <p className="text-gray-500 text-xs mt-1">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
