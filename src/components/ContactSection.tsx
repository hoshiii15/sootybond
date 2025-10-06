import React from 'react';
import { Instagram, MessageSquare } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const ContactSection: React.FC = () => {
  const { elementRef: sectionRef, isIntersecting } = useIntersectionObserver({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className={`relative py-16 lg:py-24 transition-all duration-700 ${
        isIntersecting ? 'animate-fade-in-up' : 'opacity-0'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0284C7]/5 to-[#2DD4BF]/5 rounded-3xl"></div>
        
        <div className="relative text-center">
          <div className="space-y-6 mb-12">
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Hubungi
              <span className="block text-[#2DD4BF]">Kami</span>
            </h3>
            <div className="w-24 h-1 bg-gradient-to-r from-[#0284C7] to-[#2DD4BF] mx-auto rounded-full"></div>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Tertarik dengan sistem parkir pintar kami? Hubungi tim kami untuk konsultasi dan informasi lebih lanjut.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-md mx-auto">
            <a 
              href="https://www.instagram.com/sootybond?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
              id="instagram-link" 
              aria-label="Instagram" 
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-pink-500 to-pink-600 p-6 text-white font-semibold hover:scale-105 transition-all duration-300 shadow-lg shadow-pink-500/25"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex flex-col items-center space-y-3">
                <div className="p-3 bg-white/20 rounded-xl">
                  <Instagram className="w-6 h-6" />
                </div>
                <span className="text-lg">Instagram</span>
                <span className="text-sm opacity-80">@sootybond</span>
              </div>
            </a>

            <a 
              href="https://wa.me/6285747887662" 
              id="whatsapp-link" 
              aria-label="WhatsApp" 
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-green-500 to-green-600 p-6 text-white font-semibold hover:scale-105 transition-all duration-300 shadow-lg shadow-green-500/25"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex flex-col items-center space-y-3">
                <div className="p-3 bg-white/20 rounded-xl">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <span className="text-lg">WhatsApp</span>
                <span className="text-sm opacity-80">085747887662</span>
              </div>
            </a>
          </div>

          <div className="mt-12 p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 max-w-2xl mx-auto">
            <h4 className="text-xl font-semibold text-white mb-3">SOOTYBOND</h4>
            <p className="text-[#2DD4BF] font-medium mb-2">"Teknologi Parkir Masa Depan"</p>
            <p className="text-gray-300 text-sm">Saatnya beralih ke parkir pintar</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
