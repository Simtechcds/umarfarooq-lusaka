
import React from 'react';

const AboutSection = () => {
  const founders = [
    'Qari Siddeeq Baandwi (رحمه الله)',
    'Moulana Zulfiqar Saheb (India, رحمه الله)',
    'Moulana AbdurRahim Motala (Chipata, رحمه الله)',
    'Moulana Abdullah Kapodrawi (رحمه الله)'
  ];

  const contributors = [
    'Haji Ibrahim Umar',
    'Haji Muhammad Patel (Bhaigora)',
    'Shabbir Badat'
  ];

  return (
    <section id="about" className="py-12 md:py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-hunter-green mb-4 font-poppins">
            About the Masjid
          </h2>
          <p className="text-lg md:text-xl text-slate-gray font-poppins">Our History & Legacy</p>
        </div>

        <div className="max-w-4xl mx-auto border-3 border-hunter-green rounded-2xl p-6 md:p-8 glass-effect">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-6">
              <div className="glass-effect rounded-xl p-6 md:p-8 shadow-lg border-3 border-hunter-green/20">
                <h3 className="text-xl md:text-2xl font-semibold text-hunter-green mb-4 font-poppins">
                  Foundation Story
                </h3>
                <p className="text-slate-gray leading-relaxed mb-4 font-poppins">
                  Masjid E Umar was inaugurated on <span className="font-semibold text-warm-gold">26th December 1997</span>, 
                  built with sincere efforts and guided by esteemed scholars.
                </p>
                <p className="text-slate-gray leading-relaxed font-poppins">
                  Our masjid stands as a beacon of faith, serving the community with dedication 
                  and providing spiritual guidance for over two decades.
                </p>
              </div>

              <div className="glass-effect rounded-xl p-6 md:p-8 shadow-lg border-3 border-hunter-green/20">
                <h4 className="text-base md:text-lg font-semibold text-hunter-green mb-3 font-poppins">
                  Foundation Laid By:
                </h4>
                <p className="text-slate-gray mb-4 font-poppins">Qari Siddeeq Baandwi (رحمه الله)</p>
                
                <h4 className="text-base md:text-lg font-semibold text-hunter-green mb-3 font-poppins">
                  Opening Duas By:
                </h4>
                <ul className="space-y-2 text-slate-gray">
                  {founders.slice(1).map((founder, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-warm-gold mr-2">•</span>
                      <span className="font-poppins">{founder}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-xl overflow-hidden shadow-xl border-3 border-hunter-green/20">
                <img 
                  src="/lovable-uploads/6568fb0c-a14b-4acb-9dfe-802b8ec3bf70.png"
                  alt="Masjid Interior"
                  className="w-full h-48 md:h-64 object-cover"
                />
              </div>

              <div className="glass-effect rounded-xl p-6 md:p-8 shadow-lg border-3 border-hunter-green/20">
                <h4 className="text-base md:text-lg font-semibold text-hunter-green mb-4 font-poppins">
                  Founding Contributors:
                </h4>
                <div className="space-y-3">
                  {contributors.map((contributor, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-2 h-2 bg-warm-gold rounded-full mr-3" />
                      <span className="text-slate-gray font-medium font-poppins">{contributor}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-center">
                <div className="inline-flex items-center bg-dark-gold text-white px-4 md:px-6 py-3 rounded-full font-semibold shadow-lg font-poppins">
                  <span className="mr-2">🕌</span>
                  Serving the Ummah Since 1997
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
