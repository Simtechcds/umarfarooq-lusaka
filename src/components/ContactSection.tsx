
import React, { useState } from 'react';
import { MapPin, Calendar, Phone, ChevronDown, ChevronUp } from 'lucide-react';

const ContactSection = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', message: '' });
  };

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
          
          {/* Toggle Button */}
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

        {/* Collapsible Content */}
        <div className={`transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="max-w-6xl mx-auto border-3 border-hunter-green rounded-2xl p-6 md:p-8 glass-effect">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
              <div className="space-y-8">
                <div className="glass-effect rounded-xl p-6 md:p-8 shadow-lg border-3 border-hunter-green/20">
                  <h3 className="text-xl md:text-2xl font-semibold text-hunter-green mb-6 font-poppins">
                    Location & Details
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 md:w-6 h-5 md:h-6 text-warm-gold mt-1" />
                      <div>
                        <p className="font-semibold text-slate-gray font-poppins">Address:</p>
                        <p className="text-slate-gray font-poppins">Chakwala Rd, Lusaka</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 md:w-6 h-5 md:h-6 text-warm-gold mt-1" />
                      <div>
                        <p className="font-semibold text-slate-gray font-poppins">Plus Code:</p>
                        <p className="text-slate-gray font-poppins">H7GQ+4C8</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <Calendar className="w-5 md:w-6 h-5 md:h-6 text-warm-gold mt-1" />
                      <div>
                        <p className="font-semibold text-slate-gray font-poppins">Established:</p>
                        <p className="text-slate-gray font-poppins">December 26, 1997</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <button className="w-full bg-hunter-green text-white py-3 rounded-xl font-semibold hover:bg-opacity-90 transition-all duration-200 border-3 border-hunter-green font-poppins">
                      View on Google Maps
                    </button>
                  </div>
                </div>
              </div>

              <div className="glass-effect rounded-xl p-6 md:p-8 shadow-lg border-3 border-hunter-green/20">
                <h3 className="text-xl md:text-2xl font-semibold text-hunter-green mb-6 font-poppins">
                  Send Us a Message
                </h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full p-3 md:p-4 border-3 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-warm-gold focus:border-warm-gold transition-all duration-200 font-poppins"
                      required
                    />
                  </div>
                  
                  <div>
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full p-3 md:p-4 border-3 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-warm-gold focus:border-warm-gold transition-all duration-200 font-poppins"
                      required
                    />
                  </div>
                  
                  <div>
                    <textarea
                      name="message"
                      placeholder="Your Message"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full p-3 md:p-4 border-3 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-warm-gold focus:border-warm-gold transition-all duration-200 resize-none font-poppins"
                      required
                    />
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-hunter-green text-white py-3 md:py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border-3 border-hunter-green font-poppins"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
