
import React from 'react';
import { Calendar, Download } from 'lucide-react';

const TaqweemSection = () => {
  // Function to calculate sunset time (Maghrib minus 3 minutes)
  const calculateSunsetTime = (maghribTime: string): string => {
    const [hours, minutes] = maghribTime.split(':').map(Number);
    const totalMinutes = hours * 60 + minutes - 3;
    const sunsetHours = Math.floor(totalMinutes / 60);
    const sunsetMinutes = totalMinutes % 60;
    return `${sunsetHours.toString().padStart(2, '0')}:${sunsetMinutes.toString().padStart(2, '0')}`;
  };

  // Updated to match the new JSON structure with updated headers
  const taqweemTimes = [
    { event: 'Suhoor Ends', time: '05:12' },
    { event: 'Fajr Starts', time: '05:17' },
    { event: 'Sunrise Starts', time: '06:34' },
    { event: 'Ishraaq', time: '06:46' },
    { event: 'Zawaal Starts', time: '12:08' },
    { event: 'Zuhr Starts', time: '12:14' },
    { event: 'Asr Awwal', time: '16:11' },
    { event: 'Sunset', time: calculateSunsetTime('17:50') },
    { event: 'Maghrib', time: '17:50' },
    { event: 'Esha Awwal', time: '19:04' }
  ];

  const handleDownload = (fileName: string) => {
    const link = document.createElement('a');
    link.href = `/PDF/${fileName}`;
    link.download = fileName;
    link.click();
  };

  return (
    <section 
      id="taqweem" 
      className="py-12 md:py-20 relative"
      style={{
        backgroundImage: `url('/lovable-uploads/287be8ef-ecb1-45b3-99a6-fd753a4702c8.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'repeat'
      }}
    >
      
      <div 
        className="absolute inset-0" 
        style={{
          backgroundColor: 'rgba(249, 250, 251, 0.5)'
        }}
      />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-8 md:mb-12">
          <div className="flex items-center justify-center mb-4">
            <Calendar className="w-6 md:w-8 h-6 md:h-8 text-hunter-green mr-3" />
            <h2 className="text-3xl md:text-4xl font-bold text-hunter-green font-poppins">
              Taqweem Timetable – Lusaka
            </h2>
          </div>
          <p className="text-lg md:text-xl text-slate-gray font-poppins">For Spiritual Awareness & Fasting Guidance</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="glass-effect rounded-2xl p-6 md:p-8 shadow-xl mb-6 md:mb-8 border-3 border-hunter-green">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {taqweemTimes.map((item, index) => (
                <div 
                  key={index}
                  className="flex justify-between items-center p-3 md:p-4 bg-white/50 rounded-xl hover:bg-white/70 transition-all duration-200 border-3 border-hunter-green/10"
                >
                  <span className="font-medium text-slate-gray font-poppins text-sm md:text-base">{item.event}</span>
                  <span className="font-bold text-lg md:text-xl text-hunter-green font-poppins">{item.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => handleDownload('Lusaka Times.pdf')}
                className="bg-dark-gold text-white px-6 md:px-8 py-3 md:py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border-3 border-dark-gold font-poppins flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Yearly PDF Lusaka Taqweem
              </button>
              
              <button 
                onClick={() => handleDownload('MASJID-E-UMAR.pdf')}
                className="bg-hunter-green text-white px-6 md:px-8 py-3 md:py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border-3 border-hunter-green font-poppins flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Yearly PDF Musjid Times
              </button>
            </div>
            
            <p className="text-xs md:text-sm text-slate-gray bg-white/70 backdrop-blur-sm rounded-lg p-4 inline-block font-poppins">
              <strong>Note:</strong> For exact prayer times, follow masjid Iqamah timings.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TaqweemSection;
