
import React from 'react';

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/lovable-uploads/959c4b38-dd93-422f-9abe-900e137f1e8f.png')`,
          opacity: 0.5
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/20" />
      </div>
      
      <div className="relative z-10 text-center text-white px-4 md:px-6 animate-fade-in">
        <div className="border-3 border-white/30 rounded-3xl p-6 md:p-8 mb-6 glass-effect-enhanced">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 text-shadow font-poppins">
            MASJID E UMAR AL-FAROOQ
          </h1>
        </div>
        <div className="glass-effect-enhanced rounded-2xl px-6 md:px-8 py-4 mb-8 border-3 border-dark-yellow inline-block">
          <p className="text-lg md:text-xl lg:text-2xl font-light text-dark-yellow font-poppins">
            Illuminating Lusaka Since 1997
          </p>
        </div>
        <div className="flex items-center justify-center space-x-2 text-base md:text-lg font-poppins">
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
