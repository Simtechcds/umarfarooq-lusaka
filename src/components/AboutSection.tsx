
import React from 'react';
import { Users, Heart, BookOpen } from 'lucide-react';

const AboutSection = () => {
  return (
    <section id="about" className="py-12 md:py-20 bg-gradient-to-b from-soft-white to-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="glass-effect rounded-2xl p-6 md:p-8 shadow-xl border-3 border-hunter-green mb-8 md:mb-12">
            <div className="text-center mb-8 md:mb-12">
              <div className="inline-block bg-dark-yellow text-white px-4 md:px-6 py-2 md:py-3 rounded-full text-sm md:text-base font-medium mb-4 md:mb-6 font-poppins border-3 border-dark-yellow">
                Serving the Ummah Since 1997
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-hunter-green mb-4 md:mb-6 font-poppins">
                About Masjid E Umar al-Farooq
              </h2>
              <p className="text-base md:text-lg text-slate-gray leading-relaxed font-poppins">
                Located in the heart of Lusaka, Masjid E Umar al-Farooq has been a beacon of faith and 
                community service for over two decades. Named after the second Caliph of Islam, 
                Umar ibn al-Khattab (RA), our masjid stands as a testament to Islamic values of 
                justice, compassion, and unity.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              <div className="text-center p-4 md:p-6 bg-white/50 rounded-xl hover:bg-white/70 transition-all duration-300 border-3 border-hunter-green/20">
                <Users className="w-8 md:w-12 h-8 md:h-12 text-warm-gold mx-auto mb-3 md:mb-4" />
                <h3 className="font-semibold text-base md:text-lg mb-2 text-hunter-green font-poppins">Community Hub</h3>
                <p className="text-sm md:text-base text-slate-gray font-poppins">
                  Bringing together Muslims from diverse backgrounds in worship and fellowship
                </p>
              </div>

              <div className="text-center p-4 md:p-6 bg-white/50 rounded-xl hover:bg-white/70 transition-all duration-300 border-3 border-hunter-green/20">
                <Heart className="w-8 md:w-12 h-8 md:h-12 text-warm-gold mx-auto mb-3 md:mb-4" />
                <h3 className="font-semibold text-base md:text-lg mb-2 text-hunter-green font-poppins">Social Services</h3>
                <p className="text-sm md:text-base text-slate-gray font-poppins">
                  Supporting the less fortunate through charity drives and community outreach
                </p>
              </div>

              <div className="text-center p-4 md:p-6 bg-white/50 rounded-xl hover:bg-white/70 transition-all duration-300 border-3 border-hunter-green/20">
                <BookOpen className="w-8 md:w-12 h-8 md:h-12 text-warm-gold mx-auto mb-3 md:mb-4" />
                <h3 className="font-semibold text-base md:text-lg mb-2 text-hunter-green font-poppins">Islamic Education</h3>
                <p className="text-sm md:text-base text-slate-gray font-poppins">
                  Providing Quranic studies and Islamic knowledge for all ages
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
