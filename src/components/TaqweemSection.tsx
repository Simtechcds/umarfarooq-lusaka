
import React from 'react';

const TaqweemSection = () => {
  const taqweemTimes = [
    { event: 'Sehri Ends', time: '05:12' },
    { event: 'Subah Sadiq', time: '05:17' },
    { event: 'Sunrise', time: '06:34' },
    { event: 'Ishraaq', time: '06:46' },
    { event: 'Zawaal Start', time: '12:08' },
    { event: 'Zawaal End', time: '12:14' },
    { event: 'Asr Awwal', time: '16:11' },
    { event: 'Sunset', time: '17:47' },
    { event: 'Maghrib/Iftar', time: '17:50' },
    { event: 'Esha Awwal', time: '19:04' }
  ];

  return (
    <section id="taqweem" className="py-20 bg-gradient-to-b from-gray-50 to-soft-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-hunter-green mb-4">
            🌙 Taqweem Timetable – Lusaka
          </h2>
          <p className="text-xl text-slate-gray">For Spiritual Awareness & Fasting Guidance</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="glass-effect rounded-2xl p-8 shadow-xl mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {taqweemTimes.map((item, index) => (
                <div 
                  key={index}
                  className="flex justify-between items-center p-4 bg-white/50 rounded-xl hover:bg-white/70 transition-all duration-200"
                >
                  <span className="font-medium text-slate-gray">{item.event}</span>
                  <span className="font-bold text-xl text-hunter-green">{item.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center space-y-4">
            <button className="bg-gradient-to-r from-hunter-green to-warm-gold text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              🔗 Download Monthly PDF Taqweem
            </button>
            
            <p className="text-sm text-slate-gray bg-white/70 backdrop-blur-sm rounded-lg p-4 inline-block">
              🕋 <strong>Note:</strong> For exact prayer times, follow masjid Jama'ah timings.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TaqweemSection;
