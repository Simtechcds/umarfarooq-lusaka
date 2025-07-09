
import React, { useState, useEffect } from 'react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Salaah Times', id: 'prayers' },
    { label: 'Taqweem', id: 'taqweem' },
    { label: 'Contact', id: 'contact' }
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'glass-effect shadow-lg' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 md:px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 md:w-10 h-8 md:h-10 bg-yellow-500 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-hunter-green font-bold text-base md:text-lg">M</span>
            </div>
            <div className="text-hunter-green font-semibold text-base md:text-lg font-poppins">
              Masjid E Umar al-Farooq
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-hunter-green hover:text-warm-gold transition-colors duration-200 font-medium relative group font-poppins"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-warm-gold transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
