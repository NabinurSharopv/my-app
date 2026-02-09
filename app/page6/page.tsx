"use client";

import React, { useState } from 'react';

// Kategoriyalar (Skrinshotdan olingan 10 ta kategoriya)
const categories = [
  { id: '1', title: 'Beton va qorishmalar', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
  { id: '2', title: 'Kabel mahsulotlari', icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z' },
  { id: '3', title: "To'ldiruvchilar", icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2' },
  { id: '4', title: 'Metall buyumlar', icon: 'M3 10h18M7 15h1m4 0h1m4 0h1' },
  { id: '5', title: "Yog'och material va buyumlar", icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14' },
  { id: '6', title: 'Plastmassalar', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
  { id: '7', title: 'Keramika materiallari va buyumlar', icon: 'M4 6h16M4 10h16M4 14h16M4 18h16' },
  { id: '8', title: 'Issiqlik izolyatsiyasi va akustik materiallar', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { id: '9', title: 'Tom yopish va gidroizolyatsiya materiallari', icon: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z' },
  { id: '10', title: 'Qoplamali va yopishtiruvchi materiallar', icon: 'M7 21h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z' },
];

// Demo mahsulotlar (Skrinshotdagi kartalar uslubida)
const mahsulotlar = Array.from({ length: 24 }, (_, i) => ({
  id: i + 1,
  code: `02.02.01-1000`,
  name: i % 3 === 0 
    ? "Izdelia s armiruyushchimi materialami na osnove steklotkani, prishitimi k stekloizolyatsionnomu sloyu marki" 
    : "Udalyayemyj germetiziruyushchij kompaund dlya povtornogo srashchivaniya kabelya",
}));

const MaterialsTab: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'dense'>('dense');

  return (
    <div className="flex flex-col h-full bg-[#f4f7f9] overflow-y-auto">
      <div className="max-w-[1200px] mx-auto w-full px-4 py-8 space-y-12">
        
        {/* 1. TOP SECTION (Categories Grid & Menu) */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className="bg-white p-5 rounded-lg border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow group text-left"
              >
                <div className="shrink-0 text-slate-400 group-hover:text-blue-500 transition-colors">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d={cat.icon} />
                  </svg>
                </div>
                <span className="text-[13px] font-semibold text-slate-700 leading-tight">
                  {cat.title}
                </span>
              </button>
            ))}
          </div>

          {/* Floating Menu from Screenshot 1 */}
          <div className="absolute top-0 right-[-40px] hidden xl:block">
            <div className="bg-white rounded-lg shadow-xl border border-gray-100 p-4 w-40 space-y-3">
              <button className="block w-full text-left text-[13px] font-bold text-blue-500 hover:text-blue-600">Yangiliklar</button>
              <button className="block w-full text-left text-[13px] font-bold text-slate-700 hover:text-blue-500">Aloqa</button>
              <button className="block w-full text-left text-[13px] font-bold text-slate-700 hover:text-blue-500">Biz haqimizda</button>
            </div>
          </div>
        </div>

        {/* 2. MAIN CONTENT (Products Section from Screenshot 2) */}
        <div className="space-y-6">
          <div className="flex justify-between items-end border-b border-gray-200 pb-2">
            <h2 className="text-xl font-bold text-[#0f1d46] relative inline-block uppercase tracking-wide">
              KO'P KO'RILGANLAR
              <div className="absolute bottom-[-10px] left-0 w-full h-[3px] bg-blue-500"></div>
            </h2>

            {/* View Mode Switcher */}
            <div className="flex items-center gap-2">
              <button 
                title="List View"
                onClick={() => setViewMode('list')}
                className={`p-2 transition-all rounded-md ${viewMode === 'list' ? 'bg-blue-500 text-white shadow-md' : 'text-[#0f1d46] hover:bg-gray-100'}`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <button 
                title="Grid View"
                onClick={() => setViewMode('grid')}
                className={`p-2 transition-all rounded-md ${viewMode === 'grid' ? 'bg-blue-500 text-white shadow-md' : 'text-[#0f1d46] hover:bg-gray-100'}`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button 
                title="Dense View"
                onClick={() => setViewMode('dense')}
                className={`p-2 transition-all rounded-md ${viewMode === 'dense' ? 'bg-blue-500 text-white shadow-md' : 'text-[#0f1d46] hover:bg-gray-100'}`}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4 4h4v4H4V4zm6 0h4v4h4V4zM4 10h4v4H4v-4zm6 0h4v4h4v-4zm-6 6h4v4H4v-4zm6 0h4v4h4v-4z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Product Listing */}
          <div className={`grid gap-4 transition-all duration-300 ${
            viewMode === 'list' ? 'grid-cols-1' : 
            viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' : 
            'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6'
          }`}>
            {mahsulotlar.map((item) => (
              <div 
                key={item.id} 
                className={`bg-white rounded-md border border-gray-100 p-4 relative hover:shadow-lg transition-all flex flex-col ${
                  viewMode === 'list' ? 'min-h-[100px] !flex-row items-center gap-6' : 'min-h-[160px]'
                }`}
              >
                {/* Top Row: Code and Bookmark (Hidden or repositioned in list mode) */}
                <div className={`${viewMode === 'list' ? 'flex flex-col gap-2 shrink-0 w-32' : 'flex justify-between items-start mb-3'}`}>
                  <div className="bg-[#eaf4ff] text-[#2c7be5] text-[10px] font-bold px-2 py-1 rounded w-fit">
                    #{item.code}
                  </div>
                  {viewMode !== 'list' && (
                    <button className="text-slate-400 hover:text-blue-500 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                      </svg>
                    </button>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className={`font-bold text-[#0f1d46] leading-snug ${
                    viewMode === 'dense' ? 'text-[11px] line-clamp-3' : 'text-[13px] line-clamp-4'
                  }`}>
                    {item.name}
                  </h3>
                </div>

                {viewMode === 'list' && (
                   <button className="text-slate-400 hover:text-blue-500 transition-colors shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaterialsTab;
