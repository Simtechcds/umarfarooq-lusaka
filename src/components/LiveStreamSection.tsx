
import React, { useState, useEffect, useRef } from 'react';
import { Radio, ExternalLink, Volume2, VolumeX } from 'lucide-react';

const LiveStreamSection = () => {
  const [isLive, setIsLive] = useState(false);
  const [autoplay, setAutoplay] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const streamUrl = "https://relay.livemasjid.com:8443/umarzambia.mp3";
  const sourcePageUrl = "https://www.livemasjid.com/umarzambia";

  // Check if stream is available
  useEffect(() => {
    const checkStreamAvailability = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(streamUrl, { 
          method: 'HEAD',
          mode: 'no-cors' // Handle CORS issues
        });
        setIsLive(true); // Assume live if no error (no-cors doesn't give us status)
      } catch (error) {
        console.log('Stream check error:', error);
        setIsLive(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkStreamAvailability();
  }, []);

  // Handle autoplay toggle
  const handleAutoplayToggle = () => {
    const newAutoplay = !autoplay;
    setAutoplay(newAutoplay);
    
    if (newAutoplay && audioRef.current && isLive) {
      audioRef.current.play().catch((error) => {
        console.warn("Autoplay blocked by browser:", error);
      });
    } else if (!newAutoplay && audioRef.current) {
      audioRef.current.pause();
    }

    // Save preference
    localStorage.setItem('audioAutoplay', newAutoplay.toString());
  };

  // Load autoplay preference
  useEffect(() => {
    const savedAutoplay = localStorage.getItem('audioAutoplay') === 'true';
    setAutoplay(savedAutoplay);
  }, []);

  // Handle audio events
  const handlePlay = () => setIsPlaying(true);
  const handlePause = () => setIsPlaying(false);

  return (
    <section 
      id="live-stream" 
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
            <Radio className="w-6 md:w-8 h-6 md:h-8 text-hunter-green mr-3" />
            <h2 className="text-3xl md:text-4xl font-bold text-hunter-green font-poppins">
              Live Masjid Audio Stream
            </h2>
          </div>
          <p className="text-lg md:text-xl text-slate-gray font-poppins">Listen to Live Prayers & Programs</p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="glass-effect rounded-2xl p-6 md:p-8 shadow-xl border-3 border-hunter-green">
            {/* Live Status and Controls */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                {isLoading ? (
                  <div className="h-3 w-3 rounded-full bg-gray-400 animate-pulse"></div>
                ) : (
                  <span 
                    className={`h-3 w-3 rounded-full ${
                      isLive ? 'bg-red-500 animate-pulse' : 'bg-gray-500'
                    }`}
                  ></span>
                )}
                <span className="text-slate-gray font-medium font-poppins text-sm md:text-base">
                  {isLoading ? 'Checking...' : isLive ? 'Live Audio' : 'Offline'}
                </span>
                {isPlaying && (
                  <Volume2 className="w-4 h-4 text-hunter-green animate-pulse" />
                )}
              </div>
              
              <label className="flex items-center space-x-2 text-slate-gray text-sm font-poppins">
                <span>Autoplay</span>
                <input
                  type="checkbox"
                  checked={autoplay}
                  onChange={handleAutoplayToggle}
                  className="form-checkbox h-4 w-4 text-hunter-green border-2 border-hunter-green/30 rounded focus:ring-hunter-green"
                />
              </label>
            </div>

            {/* Audio Player */}
            {isLive ? (
              <div className="w-full mb-4">
                <audio
                  ref={audioRef}
                  controls
                  className="w-full rounded-xl bg-white/50 border-2 border-hunter-green/20"
                  preload="none"
                  crossOrigin="anonymous"
                  onPlay={handlePlay}
                  onPause={handlePause}
                  style={{
                    height: '48px',
                    outline: 'none'
                  }}
                >
                  <source src={streamUrl} type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>
              </div>
            ) : (
              <div className="text-center py-8">
                <VolumeX className="w-12 h-12 text-slate-gray/50 mx-auto mb-4" />
                <p className="text-slate-gray font-poppins mb-4">
                  Stream is currently offline. Please check back later.
                </p>
              </div>
            )}

            {/* Source Page Link */}
            <div className="text-center">
              <a
                href={sourcePageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-hunter-green text-white px-4 md:px-6 py-3 rounded-xl font-semibold hover:bg-opacity-90 transition-all duration-300 hover:scale-105 border-3 border-hunter-green font-poppins text-sm md:text-base"
              >
                <ExternalLink className="w-4 h-4" />
                Visit Live Masjid Page
              </a>
            </div>

            <p className="text-xs md:text-sm text-slate-gray bg-white/70 backdrop-blur-sm rounded-lg p-4 mt-4 text-center font-poppins">
              <strong>Note:</strong> Live stream availability depends on mosque activities. 
              Visit the source page for schedules and recordings.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveStreamSection;
