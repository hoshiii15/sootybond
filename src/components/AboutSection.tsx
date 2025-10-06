import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const AboutSection: React.FC = () => {
  const { elementRef: sectionRef, isIntersecting } = useIntersectionObserver({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className={`relative py-16 lg:py-24 transition-all duration-700 ${
        isIntersecting ? 'animate-fade-in-up' : 'opacity-0'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Tentang Sistem Palang Parkir
            <span className="block text-[#2DD4BF]">Pintar</span>
          </h3>
          <div className="w-24 h-1 bg-gradient-to-r from-[#0284C7] to-[#2DD4BF] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
              Sistem palang parkir pintar ini dirancang untuk menghadirkan solusi parkir yang cepat, aman, dan terintegrasi.
              Menggunakan kontrol berbasis <span className="text-[#2DD4BF] font-semibold">Raspberry Pi 5</span> dan sensor akurat, 
              sistem ini mendeteksi slot kosong secara real-time, mengendalikan palang otomatis, serta menyediakan data parkir 
              untuk analitik dan integrasi pembayaran digital.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-gradient-to-br from-[#2DD4BF]/10 to-[#0284C7]/5 rounded-xl border border-[#2DD4BF]/20">
                <h4 className="text-[#2DD4BF] font-semibold mb-2">Cepat & Praktis</h4>
                <p className="text-gray-300 text-sm">Mempercepat proses masuk/keluar kendaraan</p>
              </div>
              <div className="p-4 bg-gradient-to-br from-[#0284C7]/10 to-[#2DD4BF]/5 rounded-xl border border-[#0284C7]/20">
                <h4 className="text-[#0284C7] font-semibold mb-2">Aman & Cerdas</h4>
                <p className="text-gray-300 text-sm">Deteksi slot akurat dan kontrol otomatis</p>
              </div>
              <div className="p-4 bg-gradient-to-br from-[#2DD4BF]/10 to-[#0284C7]/5 rounded-xl border border-[#2DD4BF]/20">
                <h4 className="text-[#2DD4BF] font-semibold mb-2">Terintegrasi</h4>
                <p className="text-gray-300 text-sm">Pembayaran digital dan sistem RFID</p>
              </div>
              <div className="p-4 bg-gradient-to-br from-[#0284C7]/10 to-[#2DD4BF]/5 rounded-xl border border-[#0284C7]/20">
                <h4 className="text-[#0284C7] font-semibold mb-2">Data Real-time</h4>
                <p className="text-gray-300 text-sm">Pantau okupansi untuk keputusan optimal</p>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center lg:justify-end">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#0284C7]/20 to-[#2DD4BF]/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
              <div className="relative w-full max-w-lg bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-2xl">
                <img src="/fix-03.png" alt="Palang Parkir Pintar" className="w-full h-auto rounded-xl object-cover shadow-lg" />
                <div className="mt-4 text-center">
                  <p className="text-gray-400 text-sm">Sistem Palang Parkir Berbasis Raspberry Pi 5</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
