
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-hunter-green text-white py-8 border-t-3 border-hunter-green">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-warm-gold rounded-full flex items-center justify-center">
              <span className="text-hunter-green font-bold">M</span>
            </div>
            <span className="text-xl font-semibold font-poppins">Masjid E Umar al-Farooq</span>
          </div>
          
          <p className="text-gray-300 font-poppins">
            © 1997–2025 Masjid E Umar al-Farooq – Lusaka, Zambia
          </p>
          
          <div className="pt-4 border-t border-gray-600">
            <p className="text-gray-400 text-sm font-poppins">
              Made with ❤️ for the Ummah
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
