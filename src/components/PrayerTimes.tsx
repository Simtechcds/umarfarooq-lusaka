
import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

const PrayerTimes = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [nextPrayer, setNextPrayer] = useState('');
  const [timeUntilNext, setTimeUntilNext] = useState('');

  const prayers = [
    { name: 'Fajr', time: '06:05', hour: 6, minute: 5 },
    { name: 'Dhuhr', time: '13:00', hour: 13, minute: 0 },
    { name: 'Asr', time: '16:55', hour: 16, minute: 55 },
    { name: 'Maghrib', time: '17:50', hour: 17, minute: 50 },
    { name: 'Esha', time: '19:30', hour: 19, minute: 30 }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);
      
      const currentMinutes = now.getHours() * 60 + now.getMinutes();
      
      for (let i = 0; i < prayers.length; i++) {
        const prayerMinutes = prayers[i].hour * 60 + prayers[i].minute;
        if (currentMinutes < prayerMinutes) {
          setNextPrayer(prayers[i].name);
          const diff = prayerMinutes - currentMinutes;
          const hours = Math.floor(diff / 60);
          const minutes = diff % 60;
          setTimeUntilNext(`${hours.toString().padStart(2, '0')}h ${minutes.toString().padStart(2, '0')}m`);
          break;
        }
      }
      
      if (currentMinutes >= prayers[prayers.length - 1].hour * 60 + prayers[prayers.length - 1].minute) {
        setNextPrayer('Fajr');
        const minutesUntilMidnight = 24 * 60 - currentMinutes;
        const minutesUntilFajr = prayers[0].hour * 60 + prayers[0].minute;
        const totalMinutes = minutesUntilMidnight + minutesUntilFajr;
        const hours = Math.floor(totalMinutes / 60);
        const minutes = totalMinutes % 60;
        setTimeUntilNext(`${hours.toString().padStart(2, '0')}h ${minutes.toString().padStart(2, '0')}m`);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const today = new Date();
  const options: Intl.DateTimeFormatOptions = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };

  return (
    <section 
      id="prayers" 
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
        {/* Large Countdown Block */}
        <div className="max-w-4xl mx-auto mb-8 md:mb-12">
          <div className="glass-effect rounded-2xl p-6 md:p-8 shadow-xl border-3 border-hunter-green">
            <div className="flex flex-col sm:flex-row justify-between items-start mb-6 text-sm text-slate-gray">
              <div className="glass-effect-enhanced rounded-lg px-3 py-2 border border-white/30">
                <div className="font-medium font-poppins">Today</div>
                <div className="font-poppins">{today.toLocaleDateString('en-US', { day: 'numeric', month: 'numeric', year: 'numeric' })}</div>
              </div>
              <div className="text-left sm:text-right mt-2 sm:mt-0 glass-effect-enhanced rounded-lg px-3 py-2 border border-white/30">
                <div className="font-medium font-poppins">Hijri</div>
                <div className="font-poppins">15 Rajab 1446</div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center mb-4">
                <Clock className="w-6 md:w-8 h-6 md:h-8 text-hunter-green mr-3" />
                <span className="text-3xl md:text-5xl lg:text-6xl font-bold text-hunter-green font-poppins">
                  {currentTime.toLocaleTimeString('en-US', { 
                    hour12: true, 
                    hour: '2-digit', 
                    minute: '2-digit',
                    second: '2-digit'
                  })}
                </span>
              </div>
              
              <div className="glass-effect-enhanced rounded-xl px-4 py-2 border border-white/30 inline-block">
                <div className="text-xl md:text-2xl lg:text-3xl font-semibold text-amber-700 font-poppins">
                  Next {nextPrayer} in {timeUntilNext}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-hunter-green mb-4 font-poppins">
            Daily Salaah Times
          </h2>
          <p className="text-lg md:text-xl text-slate-gray mb-2 font-poppins">Iqamah Times</p>
          <div className="glass-effect-enhanced rounded-xl px-4 py-2 border border-white/30 inline-block">
            <p className="text-base md:text-lg text-amber-700 font-medium font-poppins">
              Today: {today.toLocaleDateString('en-US', options)} | 25 Dhul Hijjah 1446
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="glass-effect rounded-2xl p-6 md:p-8 shadow-xl border-3 border-hunter-green">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
              {prayers.map((prayer, index) => (
                <div 
                  key={prayer.name}
                  className={`text-center p-4 md:p-6 rounded-xl transition-all duration-300 hover:scale-105 border-3 ${
                    nextPrayer === prayer.name 
                      ? 'bg-warm-gold text-white shadow-lg border-warm-gold' 
                      : 'bg-white/50 hover:bg-white/70 border-hunter-green/20'
                  }`}
                >
                  <h3 className="font-semibold text-base md:text-lg mb-2 font-poppins">{prayer.name}</h3>
                  <p className={`text-xl md:text-2xl font-bold font-poppins ${
                    nextPrayer === prayer.name ? 'text-white' : 'text-hunter-green'
                  }`}>
                    {prayer.time}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrayerTimes;
