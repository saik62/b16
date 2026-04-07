import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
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

  const navLinks = [
    { name: "About", id: "about" },
    { name: "Services", id: "services" },
    { name: "Testimonials", id: "testimonials" },
    { name: "Instagram", id: "instagram" },
    { name: "Location", id: "location" }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          data-testid="header-logo"
        >
          <div className="bg-[#2D2D2D] rounded-lg p-2 mr-3">
            <img
              src="/clinic-logo.png"
              alt="Dr. Pooja's B18 Skin Clinic"
              className="h-8 md:h-10 w-auto object-contain"
            />
          </div>
          <div className={`hidden md:block flex-col ${isScrolled ? 'text-gray-900' : 'text-gray-900'}`}>
            <span className="font-bold text-lg leading-none block text-primary">Dr. Pooja's B18</span>
            <span className="text-xs font-medium tracking-wider uppercase text-gray-500">Skin Clinic</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollTo(link.id)}
              className="text-sm font-medium text-gray-700 hover:text-primary transition-colors"
              data-testid={`nav-link-${link.id}`}
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <Button
            onClick={() => scrollTo("appointment")}
            className="hidden md:flex bg-primary hover:bg-primary/90 text-white rounded-full px-6 shadow-md hover:shadow-lg transition-all"
            data-testid="header-book-btn"
          >
            Book Appointment
          </Button>

          <button
            className="md:hidden text-gray-800 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t shadow-lg py-4 px-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollTo(link.id)}
              className="text-left text-lg font-medium text-gray-800 py-2 border-b border-gray-100"
            >
              {link.name}
            </button>
          ))}
          <Button
            onClick={() => scrollTo("appointment")}
            className="w-full mt-2 bg-primary text-white rounded-full py-6 text-lg"
          >
            Book Appointment
          </Button>
        </div>
      )}
    </header>
  );
};

export default Header;
