"use client";

import React, { useState } from 'react';

// Yangi kategoriyalar (Mashina-mexanizmlar skrinshotidan)
const machineCategories = [
  { id: '1', title: 'Qazish mashinalari', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
  { id: '2', title: 'Qoziq va truba ishlari uchun mashinalar va agregatlar', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2' },
  { id: '3', title: 'Tunnel va kon qazish mashinalari', icon: 'M9 3v2m6-2v2M9 19v2m6-2v2' },
  { id: '4', title: "Burg'ulash mashinalari va agregatlari", icon: 'M3 10h18M7 15h1m4 0h1' },
  { id: '5', title: 'Kranlar', icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16' },
  { id: '6', title: "Yuk ko'tarish va tashish mashinalari", icon: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5' },
  { id: '7', title: 'Beton qorishmani tayyorlash, uzatish va yotqizish mashinalari', icon: 'M4 6h16M4 10h16M4 14h16' },
  { id: '8', title: "Yo'l va aerodrom qurilishi uchun mashinalar", icon: 'M5 10v10a1 1 0 001 1h3m10' },
  { id: '9', title: "Temir yo'l qurilishi mashinalari", icon: 'M7 21h10a2 2 0 002-2V7' },
  { id: '10', title: 'Magistral quvurlarni qurish uchun mashinalar', icon: 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9' },
  { id: '11', title: 'Aloqa liniyalari va elektr uzatish inshootlari uchun mashinalar', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
  { id: '12', title: "Suv xo'jaligi qurilishi uchun mashinalar", icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5' },
];

// Mashinalar mahsulotlari (Skrinshot 2 dagi kabi)
const machines = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  code: `91.01.01-${(100 + i).toString().padStart(3, '0')}`,
  image: [
    "https://img.freepik.com/free-photo/excavator-loader-machine-work-construction-site_1150-18456.jpg",
    "https://img.freepik.com/free-photo/yellow-excavator-working-construction-site_181624-41135.jpg",
    "https://img.freepik.com/free-photo/heavy-machinery-drilling-construction-site_181624-42841.jpg",
    "https://img.freepik.com/free-photo/road-roller-working-asphalt-pavement-road_181624-40548.jpg"
  ][i % 4],
  name: i % 2 === 0 
    ? "Buldozeri v sostave kabeleyukladnochnyh kolonn, moshchnost 128.7 kVt (175 l.s.)" 
    : "Ustanovki koprovye na baze traktora, moshchnost do 110 kVt (150 l.s.)",
}));

const MaterialsTab: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'dense'>('grid');

  return (
    <div className="flex flex-col h-full bg-[#f4f7f9] overflow-y-auto">
      {/* Tizim bo'llama - Vertical label from screenshot */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-20 hidden lg:block">
        <div className="bg-[#007bff] text-white py-3 px-1 rounded-l-md font-bold text-[10px] uppercase [writing-mode:vertical-lr] tracking-widest shadow-lg">
          Tizim bo'llami
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto w-full px-4 py-8 space-y-10">
        
        {/* 1. MACHINE CATEGORIES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {machineCategories.map((cat) => (
            <button
              key={cat.id}
              className="bg-white p-4 rounded-lg border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow group text-left min-h-[84px]"
            >
              <div className="shrink-0 text-[#0f1d46] group-hover:text-blue-500 transition-colors">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d={cat.icon} />
                </svg>
              </div>
              <span className="text-[12px] font-semibold text-[#0f1d46] leading-tight">
                {cat.title}
              </span>
            </button>
          ))}
        </div>

        {/* 2. MAIN CONTENT (Products Section from Screenshot 2) */}
        <div className="space-y-6">
          <div className="flex justify-between items-end border-b border-gray-200 pb-2">
            <h2 className="text-xl font-bold text-[#0f1d46] relative inline-block uppercase tracking-wide">
              KO'P KO'RILGANLAR
              <div className="absolute bottom-[-10px] left-0 w-full h-[3px] bg-blue-500"></div>
            </h2>

            {/* View Mode Switcher - Exactly like Screenshot 2 */}
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setViewMode('list')}
                className={`p-1 transition-all ${viewMode === 'list' ? 'text-blue-500' : 'text-[#0f1d46]'}`}
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
              </button>
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-1 transition-all rounded-md ${viewMode === 'grid' ? 'bg-blue-500 text-white shadow-sm' : 'text-blue-500'}`}
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button 
                onClick={() => setViewMode('dense')}
                className={`p-1 transition-all ${viewMode === 'dense' ? 'text-blue-500' : 'text-[#0f1d46]'}`}
              >
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4 4h4v4H4V4zm6 0h4v4h4V4zM4 10h4v4H4v-4zm6 0h4v4h4v-4zm-6 6h4v4H4v-4zm6 0h4v4h4v-4z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Product Listing - Layout depends on viewMode */}
          <div className={`grid gap-5 transition-all duration-300 ${
            viewMode === 'list' ? 'grid-cols-1' : 
            viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' : 
            'grid-cols-2 sm:grid-cols-4 lg:grid-cols-6'
          }`}>
            {machines.map((item) => (
              <div 
                key={item.id} 
                className={`bg-white rounded-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all flex flex-col ${
                  viewMode === 'list' ? 'flex-row h-40' : ''
                }`}
              >
                {/* Image Section */}
                <div className={`${viewMode === 'list' ? 'w-56 h-full' : 'w-full aspect-[4/3]'} bg-gray-100 relative overflow-hidden`}>
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>

                {/* Content Section */}
                <div className={`p-4 flex flex-col flex-1`}>
                  {/* Code and Bookmark Row */}
                  <div className="flex justify-between items-start mb-2">
                    <div className="bg-[#eaf4ff] text-[#2c7be5] text-[10px] font-bold px-2.5 py-1.5 rounded uppercase tracking-wide">
                      #{item.code}
                    </div>
                    <button className="text-[#0f1d46] hover:text-blue-600 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                      </svg>
                    </button>
                  </div>

                  {/* Name */}
                  <h3 className={`font-bold text-[#0f1d46] leading-snug mb-4 line-clamp-3 ${
                    viewMode === 'dense' ? 'text-[11px]' : 'text-[12.5px]'
                  }`}>
                    {item.name}
                  </h3>

                  {/* Action Buttons - Exactly like Screenshot 2 */}
                  {viewMode !== 'dense' && (
                    <div className="mt-auto flex gap-2">
                      <button className="flex-1 bg-[#007bff] text-white py-2 rounded-md text-[13px] font-bold hover:bg-blue-600 transition-colors">
                        Ko'rish
                      </button>
                      <button className="px-3 border border-gray-200 rounded-md text-[#0f1d46] hover:bg-gray-50 transition-all">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaterialsTab;
