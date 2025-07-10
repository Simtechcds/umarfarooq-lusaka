
import React, { useState, useEffect } from 'react';
import { Calendar, Download } from 'lucide-react';

interface TaqweemData {
  "Suhoor Ends": string;
  "Fajr": string;
  "Sunrise Starts": string;
  "Ishraaq": string;
  "Salaatud Dhuha": string;
  "Zawaal Starts": string;
  "Zuhr Starts": string;
  "Asr (S)": string;
  "Asr (H)": string;
  "Maghrib": string;
  "Isha (S)": string;
  "Isha (H)": string;
}

interface MasjidPrayerTime {
  DAY: number;
  MONTH: string;
  Fajr: string;
  Dhuhr: string;
  Asr: string;
  Esha: string;
  "Area / Region": string;
  City: string;
  Province: string;
}

const TaqweemSection = () => {
  const [taqweemTimes, setTaqweemTimes] = useState([
    { event: 'Suhoor Ends', time: '05:12' },
    { event: 'Fajr Starts', time: '05:17' },
    { event: 'Sunrise Starts', time: '06:34' },
    { event: 'Ishraaq', time: '06:46' },
    { event: 'Zawaal Starts', time: '12:08' },
    { event: 'Zuhr Starts', time: '12:14' },
    { event: 'Asr Awwal', time: '16:11' },
    { event: 'Sunset', time: '17:47' },
    { event: 'Maghrib', time: '17:50' },
    { event: 'Esha Awwal', time: '19:04' }
  ]);

  const calculateSunsetTime = (maghribTime: string): string => {
    const [hours, minutes] = maghribTime.split(':').map(Number);
    const totalMinutes = hours * 60 + minutes - 3;
    const sunsetHours = Math.floor(totalMinutes / 60);
    const sunsetMinutes = totalMinutes % 60;
    return `${sunsetHours.toString().padStart(2, '0')}:${sunsetMinutes.toString().padStart(2, '0')}`;
  };

  const loadDailyTimes = async () => {
    const today = new Date();
    const currentDay = today.getDate();
    const currentMonth = today.toLocaleString('en-US', { month: 'long' }).toUpperCase();
    const cacheKey = `taqweem_times_${today.getFullYear()}_${today.getMonth()}_${today.getDate()}`;
    
    console.log(`Today is: ${currentDay} ${currentMonth} ${today.getFullYear()}`);
    
    // Check if we already have today's data cached
    const cachedData = localStorage.getItem(cacheKey);
    if (cachedData) {
      const cached = JSON.parse(cachedData);
      setTaqweemTimes(cached);
      console.log('Using cached times for today:', cached);
      return;
    }

    try {
      // Load static taqweem data
      const taqweemResponse = await fetch('/data/taqweem-times.json');
      const taqweemData: TaqweemData = await taqweemResponse.json();
      console.log('Loaded taqweem data:', taqweemData);

      // Load masjid prayer times to find today's data
      const masjidResponse = await fetch('/data/masjid-prayer-times.json');
      const masjidData: MasjidPrayerTime[] = await masjidResponse.json();
      console.log('Loaded masjid data:', masjidData);

      // Find today's masjid times
      const todayMasjidTimes = masjidData.find(entry => 
        entry.DAY === currentDay && entry.MONTH === currentMonth
      );
      
      console.log('Today\'s masjid times:', todayMasjidTimes);

      // Use masjid times if available, otherwise fall back to taqweem data
      const maghribTime = todayMasjidTimes ? '17:50' : taqweemData.Maghrib;
      const sunsetTime = calculateSunsetTime(maghribTime);

      const updatedTimes = [
        { event: 'Suhoor Ends', time: taqweemData["Suhoor Ends"] },
        { event: 'Fajr Starts', time: todayMasjidTimes?.Fajr || taqweemData.Fajr },
        { event: 'Sunrise Starts', time: taqweemData["Sunrise Starts"] },
        { event: 'Ishraaq', time: taqweemData.Ishraaq },
        { event: 'Zawaal Starts', time: taqweemData["Zawaal Starts"] },
        { event: 'Zuhr Starts', time: todayMasjidTimes?.Dhuhr || taqweemData["Zuhr Starts"] },
        { event: 'Asr Awwal', time: todayMasjidTimes?.Asr || taqweemData["Asr (H)"] },
        { event: 'Sunset', time: sunsetTime },
        { event: 'Maghrib', time: maghribTime },
        { event: 'Esha Awwal', time: todayMasjidTimes?.Esha || taqweemData["Isha (H)"] }
      ];

      console.log('Final updated times for today:', updatedTimes);
      setTaqweemTimes(updatedTimes);
      
      // Cache today's data
      localStorage.setItem(cacheKey, JSON.stringify(updatedTimes));
      
      // Clean old cache entries
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('taqweem_times_') && key !== cacheKey) {
          localStorage.removeItem(key);
        }
      }
    } catch (error) {
      console.error('Error loading daily times:', error);
    }
  };

  useEffect(() => {
    loadDailyTimes();
  }, []);

  const handleDownload = (fileName: string) => {
    // Check if PDF file exists
    const link = document.createElement('a');
    link.href = `/PDF/${fileName}`;
    link.download = fileName;
    
    // Add error handling for PDF downloads
    link.onclick = (e) => {
      // Test if the file exists by making a HEAD request
      fetch(`/PDF/${fileName}`, { method: 'HEAD' })
        .then(response => {
          if (!response.ok) {
            e.preventDefault();
            alert(`Sorry, ${fileName} is not available for download. Please contact us for the latest timetable.`);
          }
        })
        .catch(() => {
          e.preventDefault();
          alert(`Sorry, ${fileName} is not available for download. Please contact us for the latest timetable.`);
        });
    };
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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
          <p className="text-sm md:text-base text-slate-gray font-poppins mt-2">
            Today: {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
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
                className="bg-dark-gold text-white px-4 md:px-6 py-3 md:py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border-3 border-dark-gold font-poppins flex items-center justify-center gap-2 text-sm md:text-base"
              >
                <Download className="w-4 h-4" />
                Yearly PDF Lusaka Taqweem
              </button>
              
              <button 
                onClick={() => handleDownload('MASJID-E-UMAR.pdf')}
                className="bg-hunter-green text-white px-4 md:px-6 py-3 md:py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border-3 border-hunter-green font-poppins flex items-center justify-center gap-2 text-sm md:text-base"
              >
                <Download className="w-4 h-4" />
                Yearly PDF Musjid Times
              </button>
            </div>
            
            <p className="text-xs md:text-sm text-slate-gray bg-white/70 backdrop-blur-sm rounded-lg p-4 inline-block font-poppins">
              <strong>Note:</strong> For exact prayer times, follow masjid Iqamah timings. PDF downloads require internet connection.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TaqweemSection;
