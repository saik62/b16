import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Zap, Leaf, Clock, Scissors, Droplets } from "lucide-react";

const services = [
  {
    icon: Droplets,
    title: "Skin Treatments",
    description: "Expert solutions for acne, pigmentation, dull skin, psoriasis, and vitiligo. Restore your skin's natural radiance with evidence-based treatments.",
    treatments: ["Acne & Acne Scars", "Pigmentation Correction", "Psoriasis Management", "Vitiligo Treatment", "Dull Skin Rejuvenation"],
    color: "primary",
  },
  {
    icon: Leaf,
    title: "Hair Treatments",
    description: "Advanced hair restoration and scalp care therapies. From PRP to specialized hair loss solutions tailored for your hair type.",
    treatments: ["PRP Hair Therapy", "Hair Loss Treatment", "Scalp Analysis", "Dandruff & Scalp Care", "Hair Growth Boosters"],
    color: "secondary",
  },
  {
    icon: Zap,
    title: "Laser Treatments",
    description: "State-of-the-art laser technology for permanent hair removal, skin rejuvenation, and advanced skin resurfacing procedures.",
    treatments: ["Laser Hair Removal", "Skin Rejuvenation", "Laser Toning", "Carbon Peel Laser", "Fractional Laser"],
    color: "primary",
  },
  {
    icon: Clock,
    title: "Anti-Aging",
    description: "Turn back the clock with premium anti-aging procedures including Botox, dermal fillers, and thread lifts for a youthful appearance.",
    treatments: ["Botox Injections", "Dermal Fillers", "Thread Lifts", "Skin Tightening", "Under-Eye Treatment"],
    color: "secondary",
  },
  {
    icon: Sparkles,
    title: "Cosmetology",
    description: "Luxurious cosmetic treatments including customized facials, chemical peels, and permanent makeup to enhance your natural beauty.",
    treatments: ["Chemical Peels", "HydraFacial", "Microdermabrasion", "Permanent Makeup", "Medi Facials"],
    color: "primary",
  },
  {
    icon: Scissors,
    title: "Specialized Procedures",
    description: "Minor surgical and dermatological procedures performed with precision in our fully equipped clinical environment.",
    treatments: ["Mole Removal", "Wart Treatment", "Skin Tag Removal", "Keloid Treatment", "Biopsy"],
    color: "secondary",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const Services = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="services" className="py-20 md:py-28 bg-gradient-to-b from-muted/30 to-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase block mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Comprehensive skin &amp; hair care solutions
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            From medical dermatology to advanced cosmetic procedures — every treatment is backed by science and delivered with care.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className="group bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 cursor-default relative overflow-hidden"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              data-testid={`service-card-${service.title.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${
                service.color === "primary" 
                  ? "bg-primary/10 text-primary" 
                  : "bg-secondary/10 text-secondary"
              }`}>
                <service.icon size={22} />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-5">
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.treatments.map((treatment) => (
                  <li key={treatment} className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary/60 flex-shrink-0" />
                    {treatment}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-14 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-500 text-sm">
            Not sure which treatment is right for you?{" "}
            <button
              onClick={() => {
                const el = document.getElementById("appointment");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-primary font-semibold underline underline-offset-2 hover:text-primary/80 transition-colors"
              data-testid="services-book-consultation"
            >
              Book a consultation
            </button>{" "}
            and let Dr. Pooja guide you.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
