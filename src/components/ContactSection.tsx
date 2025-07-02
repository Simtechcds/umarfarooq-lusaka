
import React, { useState } from 'react';

const ContactSection = () => {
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
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-hunter-green mb-4">
            📞 Visit & Contact
          </h2>
          <p className="text-xl text-slate-gray">Let's Stay Connected</p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="glass-effect rounded-xl p-8 shadow-lg">
                <h3 className="text-2xl font-semibold text-hunter-green mb-6">
                  Location & Details
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <span className="text-warm-gold text-xl">📍</span>
                    <div>
                      <p className="font-semibold text-slate-gray">Address:</p>
                      <p className="text-slate-gray">Chakwala Rd, Lusaka</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <span className="text-warm-gold text-xl">📌</span>
                    <div>
                      <p className="font-semibold text-slate-gray">Plus Code:</p>
                      <p className="text-slate-gray">H7GQ+4C8</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <span className="text-warm-gold text-xl">🕌</span>
                    <div>
                      <p className="font-semibold text-slate-gray">Established:</p>
                      <p className="text-slate-gray">December 26, 1997</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <button className="w-full bg-hunter-green text-white py-3 rounded-xl font-semibold hover:bg-opacity-90 transition-all duration-200">
                    🗺️ View on Google Maps
                  </button>
                </div>
              </div>

              <div className="glass-effect rounded-xl p-8 shadow-lg">
                <h3 className="text-xl font-semibold text-hunter-green mb-4">
                  Connect With Us
                </h3>
                <div className="space-y-3">
                  <button className="w-full flex items-center justify-center space-x-3 bg-green-500 text-white py-3 rounded-xl font-medium hover:bg-green-600 transition-colors">
                    <span>💬</span>
                    <span>WhatsApp Group</span>
                  </button>
                  <button className="w-full flex items-center justify-center space-x-3 bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors">
                    <span>📘</span>
                    <span>Facebook</span>
                  </button>
                  <button className="w-full flex items-center justify-center space-x-3 bg-red-600 text-white py-3 rounded-xl font-medium hover:bg-red-700 transition-colors">
                    <span>📺</span>
                    <span>YouTube</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="glass-effect rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-semibold text-hunter-green mb-6">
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
                    className="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-warm-gold transition-all duration-200"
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
                    className="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-warm-gold transition-all duration-200"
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
                    className="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-warm-gold transition-all duration-200 resize-none"
                    required
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-hunter-green to-warm-gold text-white py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
