
import React, { useState, useEffect } from 'react';
import { Clock, Calendar, MapPin } from 'lucide-react';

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
    <section id="prayers" className="py-20 bg-gradient-to-b from-soft-white to-gray-50">
      <div className="container mx-auto px-6">
        {/* Large Countdown Block */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="glass-effect rounded-2xl p-8 shadow-xl border-4 border-hunter-green/20">
            <div className="flex justify-between items-start mb-6 text-sm text-slate-gray">
              <div>
                <div className="font-medium">Today</div>
                <div>{today.toLocaleDateString('en-US', { day: 'numeric', month: 'numeric', year: 'numeric' })}</div>
              </div>
              <div className="text-right">
                <div className="font-medium">Hijri</div>
                <div>15 Rajab 1446</div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center mb-4">
                <Clock className="w-8 h-8 text-hunter-green mr-3" />
                <span className="text-5xl md:text-6xl font-bold text-hunter-green font-poppins">
                  {currentTime.toLocaleTimeString('en-US', { 
                    hour12: true, 
                    hour: '2-digit', 
                    minute: '2-digit',
                    second: '2-digit'
                  })}
                </span>
              </div>
              
              <div className="text-2xl md:text-3xl font-semibold text-warm-gold font-poppins mb-6">
                Next {nextPrayer} in {timeUntilNext}
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="flex items-center justify-center space-x-2 bg-hunter-green text-white py-3 px-6 rounded-xl font-medium hover:bg-hunter-green/90 transition-colors border-3 border-hunter-green">
                  <MapPin className="w-5 h-5" />
                  <span>View Location</span>
                </button>
                <button className="flex items-center justify-center space-x-2 bg-hunter-green text-white py-3 px-6 rounded-xl font-medium hover:bg-hunter-green/90 transition-colors border-3 border-hunter-green">
                  <Calendar className="w-5 h-5" />
                  <span>Today's Prayer Times</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-hunter-green mb-4 font-poppins">
            Daily Salaah Times
          </h2>
          <p className="text-xl text-slate-gray mb-2">Jama'ah Schedule</p>
          <p className="text-lg text-warm-gold font-medium font-poppins">
            Today: {today.toLocaleDateString('en-US', options)} | 25 Dhul Hijjah 1446
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="glass-effect rounded-2xl p-8 shadow-xl border-3 border-hunter-green/20">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {prayers.map((prayer, index) => (
                <div 
                  key={prayer.name}
                  className={`text-center p-6 rounded-xl transition-all duration-300 hover:scale-105 border-3 ${
                    nextPrayer === prayer.name 
                      ? 'bg-warm-gold text-white shadow-lg border-warm-gold' 
                      : 'bg-white/50 hover:bg-white/70 border-hunter-green/20'
                  }`}
                >
                  <h3 className="font-semibold text-lg mb-2 font-poppins">{prayer.name}</h3>
                  <p className={`text-2xl font-bold font-poppins ${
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
