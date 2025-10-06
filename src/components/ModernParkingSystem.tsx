import React, { useEffect, useState } from 'react';
import { Car, Clock, TrendingUp, Activity } from 'lucide-react';
import useParkingData from '../hooks/useParkingData';
import { scrollToSectionWithOffset } from '../utils/scrollUtils';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import HomeSection from './HomeSection';
import AboutSection from './AboutSection';
import ContactSection from './ContactSection';

const ModernParkingSystem = () => {
  const { parkingData, loading } = useParkingData();
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const { elementRef: dashboardRef, isIntersecting } = useIntersectionObserver({
    threshold: 0.2,
    triggerOnce: true,
  });
  
  const availableSlots = parkingData?.available ?? 0;
  const occupiedSlots = parkingData?.occupied ?? 0;
  const totalSlots = parkingData?.slots?.length ?? (availableSlots + occupiedSlots);
  const occupancyRate = totalSlots > 0 ? Math.round((occupiedSlots / totalSlots) * 100) : 0;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      
      // Track active section
      const sections = ['home', 'dashboard', 'about', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };
    
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Handle navigation click with smooth scroll
  const handleNavClick = (sectionId: string) => {
    scrollToSectionWithOffset(sectionId, 80);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1F2937] via-[#111827] to-[#1F2937]">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-[#0284C7]/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-[#2DD4BF]/10 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse delay-1000"></div>
      </div>

      {/* Header (sticky, solid background: non-transparent) */}
      <header className={
        `sticky top-0 z-50 transition-shadow duration-300 border-b border-white/10 ${scrolled ? 'bg-[#071428] shadow-xl' : 'bg-[#0f1724]'}`
      }>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center space-x-3">
              <div className="p-0.5 bg-gradient-to-r from-[#1e40af] to-[#059669] rounded-xl shadow-lg shadow-blue-500/20">
                <div className="p-2 bg-slate-800/90 backdrop-blur-sm rounded-lg flex items-center justify-center">
                  <img src="/logo.png" alt="Your Proud logo" className="w-8 h-8 sm:w-10 sm:h-10 object-contain" />
                </div>
              </div>
              <div>
                <h1 className="text-lg sm:text-xl lg:text-2xl font-bold bg-gradient-to-r from-[#0284C7] to-[#2DD4BF] bg-clip-text text-transparent">
                  SootyBond
                </h1>
                <p className="text-xs text-gray-400 hidden sm:block">Parking Management & Real-time Monitoring</p>
              </div>
            </div>
            <nav className="flex space-x-4 sm:space-x-6">
              {[
                { id: 'home', label: 'Home' },
                { id: 'dashboard', label: 'Dashboard' },
                { id: 'about', label: 'About' },
                { id: 'contact', label: 'Contact' }
              ].map(({ id, label }) => (
                <button 
                  key={id}
                  onClick={() => handleNavClick(id)} 
                  className={`relative text-sm sm:text-base font-medium transition-all duration-300 focus:outline-none ${
                    activeSection === id 
                      ? 'text-white scale-105' 
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {label}
                  {activeSection === id && (
                    <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[#0284C7] to-[#2DD4BF] rounded-full animate-fade-in-scale" />
                  )}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <HomeSection />
        
        {/* Dashboard Section */}
        <section 
          id="dashboard" 
          ref={dashboardRef}
          className={`py-8 sm:py-12 transition-all duration-700 ${
            isIntersecting ? 'animate-fade-in-up' : 'opacity-0'
          }`}
        >
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
              Dashboard
              <span className="block text-[#2DD4BF]">Live Parking</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#0284C7] to-[#2DD4BF] mx-auto rounded-full"></div>
          </div>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {/* Available Slots Card */}
          <div className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#2DD4BF]/15 to-[#2DD4BF]/5 backdrop-blur-sm border border-[#2DD4BF]/40 p-5 sm:p-6 hover:scale-105 transition-all duration-300 ${
            isIntersecting ? 'animate-fade-in-scale animate-delay-100' : 'opacity-0'
          }`}>
            <div className="absolute inset-0 bg-gradient-to-br from-[#2DD4BF]/0 to-[#2DD4BF]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 sm:p-3 bg-[#2DD4BF]/30 rounded-xl shadow-lg shadow-[#2DD4BF]/30">
                  <Activity className="w-5 h-5 sm:w-6 sm:h-6 text-[#2DD4BF]" />
                </div>
                <span className="text-xs font-semibold text-[#F0F9FF] bg-[#2DD4BF]/30 px-2 sm:px-3 py-1 rounded-full">Active</span>
              </div>
              <h3 className="text-gray-400 text-sm font-medium mb-2">Available Slots</h3>
              <p className="text-4xl sm:text-5xl font-bold text-white mb-2">{loading ? '—' : availableSlots}</p>
              <div className="flex items-center text-[#2DD4BF] text-xs sm:text-sm">
                <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                <span>Ready to use</span>
              </div>
            </div>
          </div>

          {/* Occupied Slots Card */}
          <div className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0284C7]/15 to-[#0284C7]/5 backdrop-blur-sm border border-[#0284C7]/40 p-5 sm:p-6 hover:scale-105 transition-all duration-300 ${
            isIntersecting ? 'animate-fade-in-scale animate-delay-200' : 'opacity-0'
          }`}>
            <div className="absolute inset-0 bg-gradient-to-br from-[#0284C7]/0 to-[#0284C7]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 sm:p-3 bg-[#0284C7]/30 rounded-xl shadow-lg shadow-[#0284C7]/30">
                  <Car className="w-5 h-5 sm:w-6 sm:h-6 text-[#0284C7]" />
                </div>
                <span className="text-xs font-semibold text-[#F0F9FF] bg-[#0284C7]/30 px-2 sm:px-3 py-1 rounded-full">In Use</span>
              </div>
              <h3 className="text-gray-400 text-sm font-medium mb-2">Occupied Slots</h3>
              <p className="text-4xl sm:text-5xl font-bold text-white mb-2">{loading ? '—' : occupiedSlots}</p>
              <div className="flex items-center text-[#0284C7] text-xs sm:text-sm">
                <Clock className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                <span>Currently parked</span>
              </div>
            </div>
          </div>

          {/* Occupancy Rate Card */}
          <div className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0284C7]/15 to-[#2DD4BF]/10 backdrop-blur-sm border border-[#0284C7]/40 p-5 sm:p-6 hover:scale-105 transition-all duration-300 sm:col-span-2 lg:col-span-1 ${
            isIntersecting ? 'animate-fade-in-scale animate-delay-300' : 'opacity-0'
          }`}>
            <div className="absolute inset-0 bg-gradient-to-br from-[#0284C7]/0 to-[#2DD4BF]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 sm:p-3 bg-gradient-to-br from-[#0284C7]/30 to-[#2DD4BF]/30 rounded-xl shadow-lg shadow-[#0284C7]/30">
                  <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-[#F0F9FF]" />
                </div>
                <span className="text-xs font-semibold text-[#F0F9FF] bg-[#0284C7]/30 px-2 sm:px-3 py-1 rounded-full">Live</span>
              </div>
              <h3 className="text-gray-400 text-sm font-medium mb-2">Occupancy Rate</h3>
              <p className="text-4xl sm:text-5xl font-bold text-white mb-2">{loading ? '—' : `${occupancyRate}%`}</p>
              <div className="flex items-center text-[#2DD4BF] text-xs sm:text-sm">
                <span>{occupiedSlots} of {totalSlots} slots</span>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar Section */}
        <div className={`relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-5 sm:p-6 lg:p-8 ${
          isIntersecting ? 'animate-fade-in-up animate-delay-300' : 'opacity-0'
        }`}>
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">Parking Overview</h2>
          
          <div className="space-y-4 sm:space-y-6">
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm sm:text-base text-gray-400 font-medium">Total Capacity</span>
                <span className="text-sm sm:text-base text-white font-bold">{loading ? '–' : `${occupiedSlots}/${totalSlots}`}</span>
              </div>
              <div className="relative h-3 sm:h-4 bg-[#1F2937] rounded-full overflow-hidden border border-[#0284C7]/30">
                <div 
                  className="absolute h-full bg-gradient-to-r from-[#0284C7] to-[#2DD4BF] rounded-full transition-all duration-500 ease-out shadow-lg shadow-[#0284C7]/50"
                  style={{ width: `${occupancyRate}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-4">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 sm:w-4 sm:h-4 bg-[#2DD4BF] rounded-full flex-shrink-0 shadow-lg shadow-[#2DD4BF]/50"></div>
                <span className="text-sm sm:text-base text-gray-400">Available: <strong className="text-[#2DD4BF]">{loading ? '–' : availableSlots}</strong></span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 sm:w-4 sm:h-4 bg-[#0284C7] rounded-full flex-shrink-0 shadow-lg shadow-[#0284C7]/50"></div>
                <span className="text-sm sm:text-base text-gray-400">Occupied: <strong className="text-[#0284C7]">{loading ? '–' : occupiedSlots}</strong></span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Stats */}
        <div className="mt-6 sm:mt-8 text-center">
          <p className="text-gray-500 text-xs sm:text-sm">Last updated: Just now</p>
        </div>
        </section>

        {/* About & Contact placed after main stats as requested */}
        <AboutSection />
        <ContactSection />
      </main>
    </div>
  );
};

export default ModernParkingSystem;
