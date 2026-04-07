import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Calendar, Phone, User, MessageSquare } from "lucide-react";

const concerns = [
  "Acne / Pimples",
  "Pigmentation / Dark Spots",
  "Hair Loss / Thinning",
  "Laser Hair Removal",
  "Anti-Aging / Botox",
  "Chemical Peel / Facial",
  "Psoriasis / Vitiligo",
  "Skin Rejuvenation",
  "Other / General Consultation",
];

const Appointment = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    concern: "",
    date: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section id="appointment" className="py-20 md:py-28 bg-gradient-to-b from-muted/30 to-muted/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-primary text-sm font-semibold tracking-widest uppercase block mb-4">
              Book Appointment
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
              Start your skin care journey today
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Schedule a consultation with Dr. Pooja and take the first step toward healthier, more radiant skin. Personalized treatments for lasting results.
            </p>

            <div className="space-y-5">
              {[
                {
                  icon: Phone,
                  label: "Call / WhatsApp",
                  value: "+91 94417 89897",
                  href: "tel:+919441789897",
                },
                {
                  icon: Calendar,
                  label: "Clinic Hours",
                  value: "10:00 AM – 9:00 PM",
                  href: undefined,
                },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-gray-100 shadow-sm flex items-center justify-center flex-shrink-0">
                    <item.icon size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="font-semibold text-gray-900 hover:text-primary transition-colors" data-testid={`link-${item.label.toLowerCase().replace(/\s+/g, "-")}`}>
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-semibold text-gray-900">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 p-5 bg-white rounded-2xl border border-primary/10 shadow-sm">
              <p className="text-sm text-gray-600 leading-relaxed">
                <span className="font-semibold text-gray-900">Location:</span>{" "}
                Amaravathi Rd, beside BVR Convention, opp. Axis Bank,<br />
                Panduranga Nagar, Guntur, Andhra Pradesh 522034
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
              {submitted ? (
                <div className="text-center py-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  >
                    <CheckCircle size={64} className="text-green-500 mx-auto mb-6" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Request Received!</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Thank you, <strong>{form.name}</strong>. We'll confirm your appointment shortly at <strong>{form.phone}</strong>.
                  </p>
                  <p className="text-gray-500 text-sm mt-4">
                    Or call us directly at{" "}
                    <a href="tel:+919441789897" className="text-primary font-medium">+91 94417 89897</a>
                  </p>
                  <Button
                    variant="outline"
                    className="mt-6 rounded-full"
                    onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", concern: "", date: "", message: "" }); }}
                  >
                    Book Another
                  </Button>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Request an Appointment</h3>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <Label htmlFor="name" className="text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-2">
                        <User size={14} className="text-primary" /> Full Name
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        className="rounded-xl h-12"
                        data-testid="input-name"
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone" className="text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-2">
                        <Phone size={14} className="text-primary" /> Phone Number
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        className="rounded-xl h-12"
                        data-testid="input-phone"
                      />
                    </div>

                    <div>
                      <Label htmlFor="concern" className="text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-2">
                        <MessageSquare size={14} className="text-primary" /> Treatment / Concern
                      </Label>
                      <select
                        id="concern"
                        name="concern"
                        value={form.concern}
                        onChange={handleChange}
                        required
                        className="w-full h-12 rounded-xl border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                        data-testid="select-concern"
                      >
                        <option value="">Select your concern</option>
                        {concerns.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="date" className="text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-2">
                        <Calendar size={14} className="text-primary" /> Preferred Date &amp; Time
                      </Label>
                      <Input
                        id="date"
                        name="date"
                        type="datetime-local"
                        value={form.date}
                        onChange={handleChange}
                        className="rounded-xl h-12"
                        data-testid="input-date"
                      />
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-sm font-medium text-gray-700 mb-1.5">
                        Additional Notes (Optional)
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Any specific concerns or questions..."
                        value={form.message}
                        onChange={handleChange}
                        rows={3}
                        className="rounded-xl resize-none"
                        data-testid="textarea-message"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold shadow-md shadow-primary/20 transition-all"
                      disabled={loading}
                      data-testid="button-submit-appointment"
                    >
                      {loading ? "Submitting..." : "Request Appointment"}
                    </Button>

                    <p className="text-center text-xs text-gray-400">
                      We'll confirm your booking via call or WhatsApp
                    </p>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Appointment;
