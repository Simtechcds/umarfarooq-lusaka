
import React from 'react';
import Navigation from '../components/Navigation';
import HeroSection from '../components/HeroSection';
import PrayerTimes from '../components/PrayerTimes';
import AboutSection from '../components/AboutSection';
import TaqweemSection from '../components/TaqweemSection';
import LiveStreamSection from '../components/LiveStreamSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <PrayerTimes />
      <AboutSection />
      <TaqweemSection />
      <LiveStreamSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
