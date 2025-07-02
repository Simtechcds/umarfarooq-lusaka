
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-hunter-green text-white py-8">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-warm-gold rounded-full flex items-center justify-center">
              <span className="text-hunter-green font-bold">🕌</span>
            </div>
            <span className="text-xl font-semibold">Masjid E Umar al-Farooq</span>
          </div>
          
          <p className="text-gray-300">
            © 1997–2025 Masjid E Umar al-Farooq – Lusaka, Zambia
          </p>
          
          <div className="flex items-center justify-center space-x-6 pt-4">
            <button className="text-green-400 hover:text-green-300 transition-colors">
              💬 WhatsApp
            </button>
            <button className="text-red-400 hover:text-red-300 transition-colors">
              📺 YouTube
            </button>
            <button className="text-blue-400 hover:text-blue-300 transition-colors">
              📘 Facebook
            </button>
          </div>
          
          <div className="pt-4 border-t border-gray-600">
            <p className="text-gray-400 text-sm">
              Made with ❤️ for the Ummah
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
