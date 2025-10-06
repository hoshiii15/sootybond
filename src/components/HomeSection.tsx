import React from 'react';
import { scrollToSectionWithOffset } from '../utils/scrollUtils';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const HomeSection: React.FC = () => {
  const { elementRef: sectionRef, isIntersecting } = useIntersectionObserver({
    threshold: 0.2,
    triggerOnce: true,
  });

  const handleNavClick = (sectionId: string) => {
    scrollToSectionWithOffset(sectionId, 80);
  };

  return (
    <section 
      id="home" 
      ref={sectionRef}
      className={`relative pt-16 pb-20 lg:pt-24 lg:pb-32 transition-all duration-700 ${
        isIntersecting ? 'animate-fade-in-up' : 'opacity-0'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
              <span className="block">Parking</span>
              <span className="block bg-gradient-to-r from-[#0284C7] to-[#2DD4BF] bg-clip-text text-transparent">
                Management
              </span>
            </h2>
            
            <div className="space-y-3">
              <p className="text-xl sm:text-2xl text-[#2DD4BF] font-semibold tracking-wide">
                Teknologi Parkir Masa Depan
              </p>
              <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
                Saatnya Beralih ke Parkir Pintar dengan Sistem Terintegrasi dan Real-time Monitoring
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
            <button 
              onClick={() => handleNavClick('about')} 
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-gradient-to-r from-[#0284C7] to-[#2DD4BF] text-white font-semibold text-lg shadow-2xl shadow-[#0284C7]/25 hover:scale-105 hover:shadow-[#0284C7]/40 transition-all duration-300 focus:outline-none"
            >
              Pelajari Lebih Lanjut
            </button>
            <button 
              onClick={() => handleNavClick('contact')} 
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white/10 backdrop-blur-sm text-white font-semibold text-lg border border-white/20 hover:bg-white/20 hover:scale-105 transition-all duration-300 focus:outline-none"
            >
              Kontak Kami
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeSection;
