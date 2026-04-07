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

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden bg-muted/30">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10">
        
        <motion.div 
          className="max-w-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white shadow-sm border border-gray-100 mb-6">
            <span className="flex items-center gap-1 text-xs font-semibold text-yellow-500">
              <Star size={14} fill="currentColor" />
              <Star size={14} fill="currentColor" />
              <Star size={14} fill="currentColor" />
              <Star size={14} fill="currentColor" />
              <Star size={14} fill="currentColor" />
            </span>
            <span className="text-xs font-medium text-gray-600">5.0 Google Rating (72 Reviews)</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-gray-900 leading-[1.1] tracking-tight mb-6">
            Your skin deserves <span className="text-primary italic font-serif font-medium">expert care</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg leading-relaxed">
            Guntur's most trusted board-certified dermatologist. Personalized treatments for lasting results, because we believe you should <strong className="text-gray-900 font-medium">always be eighteen.</strong>
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-14 text-base shadow-lg shadow-primary/20 transition-all group"
              onClick={() => scrollTo("appointment")}
              data-testid="hero-book-btn"
            >
              Book Consultation
              <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button 
              size="lg" 
              variant="outline" 
              className="rounded-full px-8 h-14 text-base border-gray-200 hover:bg-gray-50 text-gray-800"
              onClick={() => window.location.href = "tel:+919441789897"}
              data-testid="hero-call-btn"
            >
              <PhoneCall className="mr-2 h-4 w-4 text-primary" />
              +91 94417 89897
            </Button>
          </div>

          <div className="mt-12 flex items-center gap-4 text-sm text-gray-500 font-medium">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Happy client" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <p>Join <span className="text-gray-900 font-bold">10,000+</span> happy clients</p>
          </div>
        </motion.div>

        <motion.div 
          className="relative lg:h-[600px] flex justify-center lg:justify-end"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          <div className="relative w-full max-w-md aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl bg-white p-2">
            <div className="w-full h-full rounded-[2rem] overflow-hidden bg-muted">
              <img 
                src="/dr-pooja.jpg" 
                alt="Dr. Pooja" 
                className="w-full h-full object-cover object-top"
              />
            </div>
            
            {/* Floating badge */}
            <motion.div 
              className="absolute -left-6 bottom-12 bg-white p-4 rounded-2xl shadow-xl max-w-[200px]"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <div className="flex gap-3 items-center mb-2">
                <div className="bg-secondary/20 p-2 rounded-full text-secondary">
                  <Star size={20} fill="currentColor" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Best Dermatologist</p>
                  <p className="text-xs text-gray-500">in Guntur</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
};

export default Hero;
