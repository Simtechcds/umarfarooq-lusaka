
import React, { useState } from 'react';
import { MapPin, Calendar, Phone, ChevronDown, ChevronUp, Mail, MessageCircle } from 'lucide-react';

const ContactSection = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="contact" className="py-12 md:py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-8 md:mb-12">
          <div className="flex items-center justify-center mb-4">
            <Phone className="w-6 md:w-8 h-6 md:h-8 text-hunter-green mr-3" />
            <h2 className="text-3xl md:text-4xl font-bold text-hunter-green font-poppins">
              Visit & Contact
            </h2>
          </div>
          <p className="text-lg md:text-xl text-slate-gray font-poppins">Let's Stay Connected</p>
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="mt-4 flex items-center justify-center mx-auto bg-hunter-green text-white px-6 py-2 rounded-xl font-semibold hover:bg-opacity-90 transition-all duration-200 border-3 border-hunter-green font-poppins"
          >
            {isOpen ? (
              <>
                Hide Details <ChevronUp className="ml-2 w-4 h-4" />
              </>
            ) : (
              <>
                Show Details <ChevronDown className="ml-2 w-4 h-4" />
              </>
            )}
          </button>
        </div>

        <div className={`transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="max-w-6xl mx-auto border-3 border-hunter-green rounded-2xl p-3 sm:p-4 md:p-8 glass-effect">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-12">
              <div className="space-y-4 sm:space-y-6 md:space-y-8">
                <div className="glass-effect rounded-xl p-3 sm:p-4 md:p-6 shadow-lg border-3 border-hunter-green/20">
                  <h3 className="text-lg md:text-2xl font-semibold text-hunter-green mb-3 sm:mb-4 md:mb-6 font-poppins">
                    Location & Details
                  </h3>
                  
                  <div className="space-y-3 md:space-y-4">
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-4 md:w-6 h-4 md:h-6 text-warm-gold mt-1 flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-slate-gray font-poppins text-sm md:text-base">Address:</p>
                        <p className="text-slate-gray font-poppins text-sm md:text-base break-words">Chakwala Rd, Lusaka</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-4 md:w-6 h-4 md:h-6 text-warm-gold mt-1 flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-slate-gray font-poppins text-sm md:text-base">Plus Code:</p>
                        <p className="text-slate-gray font-poppins text-sm md:text-base">H7GQ+4C8</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <Calendar className="w-4 md:w-6 h-4 md:h-6 text-warm-gold mt-1 flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-slate-gray font-poppins text-sm md:text-base">Established:</p>
                        <p className="text-slate-gray font-poppins text-sm md:text-base">December 26, 1997</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 sm:mt-4 md:mt-6 pt-3 sm:pt-4 md:pt-6 border-t border-gray-200">
                    <button className="w-full bg-hunter-green text-white py-2 md:py-3 rounded-xl font-semibold hover:bg-opacity-90 transition-all duration-200 border-3 border-hunter-green font-poppins text-sm md:text-base">
                      View on Google Maps
                    </button>
                  </div>
                </div>
              </div>

              <div className="glass-effect rounded-xl p-3 sm:p-4 md:p-6 shadow-lg border-3 border-hunter-green/20">
                <h3 className="text-lg md:text-2xl font-semibold text-hunter-green mb-3 sm:mb-4 md:mb-6 font-poppins">
                  Contact Information
                </h3>
                
                <div className="space-y-3 sm:space-y-4 md:space-y-6">
                  <div className="flex items-start space-x-3">
                    <Mail className="w-5 md:w-6 h-5 md:h-6 text-warm-gold mt-1 flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-slate-gray font-poppins mb-1 text-sm md:text-base">Email</p>
                      <p className="text-slate-gray font-poppins text-xs sm:text-sm md:text-base break-words">alkahafpublications@gmail.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Phone className="w-5 md:w-6 h-5 md:h-6 text-warm-gold mt-1 flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-slate-gray font-poppins mb-1 text-sm md:text-base">Phone</p>
                      <p className="text-slate-gray font-poppins text-sm md:text-base">+260: 777 542 408</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <MessageCircle className="w-5 md:w-6 h-5 md:h-6 text-warm-gold mt-1 flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-slate-gray font-poppins mb-1 text-sm md:text-base">WhatsApp</p>
                      <p className="text-slate-gray font-poppins text-sm md:text-base">+260: 777 542 408</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 md:w-6 h-5 md:h-6 text-warm-gold mt-1 flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-slate-gray font-poppins mb-1 text-sm md:text-base">Location</p>
                      <p className="text-slate-gray font-poppins text-sm md:text-base">Lusaka, Zambia</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 sm:mt-6 md:mt-8 pt-3 sm:pt-4 md:pt-6 border-t border-gray-200">
                  <div className="flex flex-col gap-2 sm:gap-3">
                    <a 
                      href="mailto:alkahafpublications@gmail.com"
                      className="bg-hunter-green text-white py-2 sm:py-2.5 md:py-3 px-2 sm:px-3 md:px-4 rounded-xl font-semibold hover:bg-opacity-90 transition-all duration-200 border-3 border-hunter-green font-poppins text-center text-xs sm:text-sm md:text-base"
                    >
                      Send Email
                    </a>
                    <a 
                      href="https://wa.me/260777542408"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-green-600 text-white py-2 sm:py-2.5 md:py-3 px-2 sm:px-3 md:px-4 rounded-xl font-semibold hover:bg-green-700 transition-all duration-200 border-3 border-green-600 font-poppins text-center text-xs sm:text-sm md:text-base"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
