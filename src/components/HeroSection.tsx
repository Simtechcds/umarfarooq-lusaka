
import React from 'react';

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/lovable-uploads/7c71a141-def9-4f05-a3f2-a0d5617d9d39.png')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/40" />
      </div>
      
      <div className="relative z-10 text-center text-white px-6 animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-shadow font-poppins">
          MASJID E UMAR AL-FAROOQ
        </h1>
        <div className="glass-effect rounded-2xl px-8 py-4 mb-8 border-3 border-white/30 inline-block">
          <p className="text-xl md:text-2xl font-light text-warm-gold font-poppins">
            Illuminating Lusaka Since 1997
          </p>
        </div>
        <div className="flex items-center justify-center space-x-2 text-lg font-poppins">
          <span>Chakwala Rd, Lusaka – Plus Code: H7GQ+4C8</span>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
