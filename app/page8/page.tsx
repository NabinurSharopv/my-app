"use client";

import React, { useState } from 'react';

// Skrinshotdagi 10 ta asosiy kategoriya
const mainCategories = [
  { id: '1', title: 'Beton va qorishmalar', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
  { id: '2', title: 'Kabel mahsulotlari', icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z' },
  { id: '3', title: "To'ldiruvchilar", icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2' },
  { id: '4', title: 'Metall prokat buyumlar', icon: 'M3 10h18M7 15h1m4 0h1m4 0h1' },
  { id: '5', title: "Yog'och material va buyumlar", icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14' },
  { id: '6', title: 'Plastmassalar', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
  { id: '7', title: 'Keramika materiallari va buyumlar', icon: 'M4 6h16M4 10h16M4 14h16M4 18h16' },
  { id: '8', title: 'Issiqlik izolyatsiyasi va akustik materiallar', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { id: '9', title: 'Tom yopish va gidroizolyatsiya materiallari', icon: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z' },
  { id: '10', title: 'Qoplamali va yopishtiruvchi materiallar va buyumlar', icon: 'M7 21h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z' },
];

// Tekstli mahsulotlar (Skrinshot 2 dagi kabi)
const textProducts = Array.from({ length: 18 }, (_, i) => ({
  id: i + 1,
  code: `02.02.02.01-1000`,
  name: i % 2 === 0 
    ? "Udalyayemyj germetiziruyushchij kompaund dlya povtornogo srashchivaniya kabelya" 
    : "Izdelia s armiruyushchimi materialami na osnove steklotkani, prishitimi k stekloizolyatsionnomu sloyu marki",
}));

const MaterialsTab: React.FC = () => {
  const [viewMode, setViewMode] = useState<'list' | 'grid' | 'dense'>('list');

  return (
    <div className="flex flex-col h-full bg-[#f4f7f9] overflow-y-auto">
      {/* Tizim bo'yicha qo'llanma - Skrinshotdagi vertikal tab */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-20 hidden lg:block">
        <div className="bg-[#007bff] text-white py-4 px-1 rounded-l-md font-bold text-[10px] uppercase [writing-mode:vertical-lr] tracking-widest shadow-lg">
          Tizim bo'yicha qo'llanma
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto w-full px-4 py-8 space-y-10">
        
        {/* 1. KATEGORIYALAR GRIDI */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pr-0 xl:pr-40">
            {mainCategories.map((cat) => (
              <button
                key={cat.id}
                className="bg-white p-4 rounded-lg border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow group text-left min-h-[80px]"
              >
                <div className="shrink-0 text-[#0f1d46] group-hover:text-blue-500 transition-colors opacity-70">
                  <svg className="w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d={cat.icon} />
                  </svg>
                </div>
                <span className="text-[12px] font-semibold text-[#445070] leading-tight">
                  {cat.title}
                </span>
              </button>
            ))}
          </div>

          {/* Floating Menu - Screenshot 1 dagi kabi */}
          <div className="absolute top-0 right-0 hidden xl:block">
            <div className="bg-white rounded-lg shadow-xl border border-gray-100 p-4 w-40 space-y-4">
              <button className="block w-full text-left text-[14px] font-semibold text-[#007bff] hover:text-blue-600">Yangiliklar</button>
              <button className="block w-full text-left text-[14px] font-semibold text-[#445070] hover:text-blue-500">Aloqa</button>
              <button className="block w-full text-left text-[14px] font-semibold text-[#445070] hover:text-blue-500">Biz haqimizda</button>
            </div>
          </div>
        </div>

        {/* 2. MAHSULOTLAR BO'LIMI */}
        <div className="space-y-6 pt-10">
          <div className="flex justify-between items-center border-b border-gray-100 pb-3">
            <h2 className="text-2xl font-bold text-[#0f1d46] tracking-tight">
              <span className="border-b-4 border-[#007bff] pb-3">KO'P KO'</span>RILGANLAR
            </h2>

            {/* View Mode Tugmalari - Skrinshot 2 dagi kabi aniq */}
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setViewMode('list')}
                className={`p-2 transition-all rounded-md ${viewMode === 'list' ? 'bg-[#007bff] text-white shadow-md' : 'text-[#0f1d46] hover:bg-gray-100'}`}
              >
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-2 transition-all rounded-md ${viewMode === 'grid' ? 'bg-[#007bff] text-white shadow-md' : 'text-[#0f1d46] hover:bg-gray-100'}`}
              >
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button 
                onClick={() => setViewMode('dense')}
                className={`p-2 transition-all rounded-md ${viewMode === 'dense' ? 'bg-[#007bff] text-white shadow-md' : 'text-[#0f1d46] hover:bg-gray-100'}`}
              >
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4 4h4v4H4V4zm6 0h4v4h4V4zM4 10h4v4H4v-4zm6 0h4v4h4v-4zm-6 6h4v4H4v-4zm6 0h4v4h4v-4z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Mahsulotlar Ro'yxati */}
          <div className={`grid gap-4 transition-all duration-300 ${
            viewMode === 'list' ? 'grid-cols-1 md:grid-cols-2' : 
            viewMode === 'grid' ? 'grid-cols-2 md:grid-cols-4' : 
            'grid-cols-2 md:grid-cols-6'
          }`}>
            {textProducts.map((item) => (
              <div 
                key={item.id} 
                className="bg-white rounded-lg border border-gray-100 p-5 relative hover:shadow-lg transition-all flex flex-col min-h-[140px]"
              >
                {/* Kod va Bookmark */}
                <div className="flex justify-between items-start mb-3">
                  <div className="bg-[#eaf4ff] text-[#2c7be5] text-[11px] font-bold px-3 py-1.5 rounded uppercase tracking-wider">
                    #{item.code}
                  </div>
                  <button className="text-[#0f1d46] hover:text-blue-600 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                  </button>
                </div>

                {/* Nomi */}
                <h3 className={`font-bold text-[#0f1d46] leading-snug mb-2 line-clamp-4 ${
                  viewMode === 'dense' ? 'text-[11px]' : 'text-[12.5px]'
                }`}>
                  {item.name}
                </h3>
              </div>
            ))}
          </div>

          {/* Footer Link - Screenshot 2 dagi kabi */}
          <div className="text-center pt-8">
            <button className="text-[#007bff] font-bold text-sm border-b border-[#007bff] pb-1 hover:text-blue-700 transition-colors">
              Barcha mahsulotlarni ko'rish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaterialsTab;
