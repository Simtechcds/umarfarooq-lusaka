
import React from 'react';
import { Users, Heart, BookOpen } from 'lucide-react';

const AboutSection = () => {
  return (
    <section id="about" className="py-12 md:py-20 bg-gradient-to-b from-soft-white to-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-hunter-green mb-4 font-poppins">
              About the Masjid
            </h2>
            <p className="text-lg md:text-xl text-slate-gray mb-2 font-poppins">Our History & Legacy</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start mb-8 md:mb-12">
            <div className="glass-effect rounded-2xl p-6 md:p-8 shadow-xl border-3 border-hunter-green">
              <h3 className="text-2xl md:text-3xl font-bold text-hunter-green mb-4 font-poppins">
                Foundation Story
              </h3>
              <p className="text-base md:text-lg text-slate-gray leading-relaxed font-poppins mb-4">
                Masjid E Umar was inaugurated on <span className="text-dark-yellow font-semibold">26th December 1997</span>, built with sincere efforts and guided by esteemed scholars.
              </p>
              <p className="text-base md:text-lg text-slate-gray leading-relaxed font-poppins">
                Our masjid stands as a beacon of faith, serving the community with dedication and providing spiritual guidance for over two decades.
              </p>
            </div>

            <div className="flex justify-center">
              <img 
                src="/lovable-uploads/0ee83bf6-cb70-4d01-99a7-a2ceccdf1d99.png" 
                alt="Masjid Interior" 
                className="rounded-2xl shadow-xl w-full max-w-md object-cover border-3 border-hunter-green"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-8 md:mb-12">
            <div className="glass-effect rounded-2xl p-6 md:p-8 shadow-xl border-3 border-hunter-green">
              <h3 className="text-xl md:text-2xl font-bold text-hunter-green mb-4 font-poppins">
                Foundation Laid By:
              </h3>
              <p className="text-base md:text-lg text-slate-gray font-poppins mb-4">
                Qari Siddeeq Baandwi (رحمة الله)
              </p>
              
              <h4 className="text-lg md:text-xl font-bold text-hunter-green mb-3 font-poppins">
                Opening Duas By:
              </h4>
              <ul className="space-y-2">
                <li className="text-base md:text-lg text-slate-gray font-poppins flex items-start">
                  <span className="w-2 h-2 bg-warm-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Moulana Zulfiqar Saheb (India, رحمة الله)
                </li>
                <li className="text-base md:text-lg text-slate-gray font-poppins flex items-start">
                  <span className="w-2 h-2 bg-warm-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Moulana AbdurRahim Motala (Chipata, رحمة الله)
                </li>
                <li className="text-base md:text-lg text-slate-gray font-poppins flex items-start">
                  <span className="w-2 h-2 bg-warm-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Moulana Abdullah Kapodrawi (رحمة الله)
                </li>
              </ul>
            </div>

            <div className="glass-effect rounded-2xl p-6 md:p-8 shadow-xl border-3 border-hunter-green">
              <h3 className="text-xl md:text-2xl font-bold text-hunter-green mb-4 font-poppins">
                Founding Contributors:
              </h3>
              <ul className="space-y-3">
                <li className="text-base md:text-lg text-slate-gray font-poppins flex items-start">
                  <span className="w-2 h-2 bg-warm-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Haji Ibrahim Umar
                </li>
                <li className="text-base md:text-lg text-slate-gray font-poppins flex items-start">
                  <span className="w-2 h-2 bg-warm-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Haji Muhammad Patel (Bhaigora)
                </li>
                <li className="text-base md:text-lg text-slate-gray font-poppins flex items-start">
                  <span className="w-2 h-2 bg-warm-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Shabbir Badat
                </li>
              </ul>
              
              <div className="mt-6">
                <div className="bg-dark-yellow text-white px-4 md:px-6 py-2 md:py-3 rounded-full text-sm md:text-base font-medium font-poppins inline-block">
                  Serving the Ummah Since 1997
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="text-center p-4 md:p-6 glass-effect rounded-xl hover:bg-white/70 transition-all duration-300 border-3 border-hunter-green/20">
              <Users className="w-8 md:w-12 h-8 md:h-12 text-warm-gold mx-auto mb-3 md:mb-4" />
              <h3 className="font-semibold text-base md:text-lg mb-2 text-hunter-green font-poppins">Community Hub</h3>
              <p className="text-sm md:text-base text-slate-gray font-poppins">
                Bringing together Muslims from diverse backgrounds in worship and fellowship
              </p>
            </div>

            <div className="text-center p-4 md:p-6 glass-effect rounded-xl hover:bg-white/70 transition-all duration-300 border-3 border-hunter-green/20">
              <Heart className="w-8 md:w-12 h-8 md:h-12 text-warm-gold mx-auto mb-3 md:mb-4" />
              <h3 className="font-semibold text-base md:text-lg mb-2 text-hunter-green font-poppins">Social Services</h3>
              <p className="text-sm md:text-base text-slate-gray font-poppins">
                Supporting the less fortunate through charity drives and community outreach
              </p>
            </div>

            <div className="text-center p-4 md:p-6 glass-effect rounded-xl hover:bg-white/70 transition-all duration-300 border-3 border-hunter-green/20">
              <BookOpen className="w-8 md:w-12 h-8 md:h-12 text-warm-gold mx-auto mb-3 md:mb-4" />
              <h3 className="font-semibold text-base md:text-lg mb-2 text-hunter-green font-poppins">Islamic Education</h3>
              <p className="text-sm md:text-base text-slate-gray font-poppins">
                Providing Quranic studies and Islamic knowledge for all ages
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
