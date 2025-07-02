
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
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-hunter-green mb-4">
            📜 About the Masjid
          </h2>
          <p className="text-xl text-slate-gray">Our History & Legacy</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="glass-effect rounded-xl p-8 shadow-lg">
                <h3 className="text-2xl font-semibold text-hunter-green mb-4">
                  Foundation Story
                </h3>
                <p className="text-slate-gray leading-relaxed mb-4">
                  Masjid E Umar was inaugurated on <span className="font-semibold text-warm-gold">26th December 1997</span>, 
                  built with sincere efforts and guided by esteemed scholars.
                </p>
                <p className="text-slate-gray leading-relaxed">
                  Our masjid stands as a beacon of faith, serving the community with dedication 
                  and providing spiritual guidance for over two decades.
                </p>
              </div>

              <div className="glass-effect rounded-xl p-8 shadow-lg">
                <h4 className="text-lg font-semibold text-hunter-green mb-3">
                  Foundation Laid By:
                </h4>
                <p className="text-slate-gray mb-4">Qari Siddeeq Baandwi (رحمه الله)</p>
                
                <h4 className="text-lg font-semibold text-hunter-green mb-3">
                  Opening Duas By:
                </h4>
                <ul className="space-y-2 text-slate-gray">
                  {founders.slice(1).map((founder, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-warm-gold mr-2">•</span>
                      {founder}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-xl overflow-hidden shadow-xl">
                <img 
                  src="/lovable-uploads/6568fb0c-a14b-4acb-9dfe-802b8ec3bf70.png"
                  alt="Masjid Interior"
                  className="w-full h-64 object-cover"
                />
              </div>

              <div className="glass-effect rounded-xl p-8 shadow-lg">
                <h4 className="text-lg font-semibold text-hunter-green mb-4">
                  Founding Contributors:
                </h4>
                <div className="space-y-3">
                  {contributors.map((contributor, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-2 h-2 bg-warm-gold rounded-full mr-3" />
                      <span className="text-slate-gray font-medium">{contributor}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-center">
                <div className="inline-flex items-center bg-gradient-to-r from-hunter-green to-warm-gold text-white px-6 py-3 rounded-full font-semibold shadow-lg">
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
