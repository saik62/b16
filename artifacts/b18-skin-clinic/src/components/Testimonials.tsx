import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Reddy",
    location: "Guntur",
    rating: 5,
    avatar: "PR",
    treatment: "Acne Treatment",
    review:
      "Dr. Pooja transformed my skin completely! After years of struggling with stubborn acne, her personalized treatment plan gave me the clear skin I always dreamed of. The clinic is immaculately clean and the staff is incredibly warm. Highly recommend!",
  },
  {
    name: "Venkat Rao",
    location: "Amaravathi",
    rating: 5,
    avatar: "VR",
    treatment: "PRP Hair Therapy",
    review:
      "I was losing hope about my hair thinning but Dr. Pooja's PRP therapy has been life-changing. After just 4 sessions I can see significant regrowth. She takes time to explain every step and genuinely cares about your progress. Best doctor in Guntur!",
  },
  {
    name: "Suhasini Krishnamurti",
    location: "Vijayawada",
    rating: 5,
    avatar: "SK",
    treatment: "Laser Hair Removal",
    review:
      "Came all the way from Vijayawada and it was completely worth it. The laser treatment was nearly painless and the results are incredible. Dr. Pooja has a very reassuring manner that puts you at ease immediately. Will definitely return for more treatments.",
  },
  {
    name: "Ravi Teja Nandula",
    location: "Guntur",
    rating: 5,
    avatar: "RN",
    treatment: "Anti-Aging Fillers",
    review:
      "The results of my filler treatment look so natural — exactly what I wanted. Dr. Pooja has an exceptional eye for aesthetics. The procedure was comfortable and I couldn't be happier with how refreshed I look. 10/10 experience.",
  },
  {
    name: "Lakshmi Padmavathi",
    location: "Tenali",
    rating: 5,
    avatar: "LP",
    treatment: "Pigmentation Treatment",
    review:
      "My skin used to feel like I could never go out without heavy makeup. After Dr. Pooja's pigmentation correction treatment, I feel so confident bare-faced. She is knowledgeable, kind, and truly passionate about her patients' wellbeing.",
  },
  {
    name: "Anand Babu",
    location: "Guntur",
    rating: 5,
    avatar: "AB",
    treatment: "Chemical Peel",
    review:
      "Excellent treatment experience at B18 Skin Clinic. The chemical peel gave my skin a glow I haven't had in years. The entire team is professional and makes you feel comfortable. Dr. Pooja is genuinely one of the best dermatologists in the region.",
  },
];

const avatarColors = [
  "bg-primary/20 text-primary",
  "bg-secondary/20 text-secondary",
  "bg-pink-100 text-pink-600",
  "bg-primary/20 text-primary",
  "bg-secondary/20 text-secondary",
  "bg-amber-100 text-amber-600",
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase block mb-4">
            Patient Stories
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
            What our patients are saying
          </h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} size={22} className="text-yellow-400 fill-yellow-400" />
            ))}
            <span className="ml-2 font-bold text-gray-900 text-lg">5.0</span>
            <span className="text-gray-500 text-sm">(72 Google Reviews)</span>
          </div>
          <p className="text-gray-600 leading-relaxed">
            10,000+ happy clients trust Dr. Pooja's B18 Skin Clinic for their skin and hair care needs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              className="bg-gray-50 border border-gray-100 rounded-2xl p-6 relative hover:shadow-md transition-shadow"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * index, duration: 0.6 }}
              viewport={{ once: true }}
              data-testid={`testimonial-${index}`}
            >
              <Quote size={28} className="text-primary/20 mb-4" />

              <div className="flex mb-3">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              <p className="text-gray-700 text-sm leading-relaxed mb-6 italic">
                "{testimonial.review}"
              </p>

              <div className="flex items-center gap-3 mt-auto">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${avatarColors[index % avatarColors.length]}`}>
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{testimonial.name}</p>
                  <p className="text-xs text-gray-500">{testimonial.location} &bull; {testimonial.treatment}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <a
            href="https://www.google.com/maps/search/Dr.+Pooja+B18+Skin+Clinic+Guntur"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:text-primary/80 transition-colors underline underline-offset-2"
            data-testid="link-google-reviews"
          >
            View all reviews on Google
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
              <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
