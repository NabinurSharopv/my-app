"use client";

import React, { useState } from 'react';

// Kategoriyalar (Figma skrinshotidan olingan)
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

// Demo mahsulotlar
const initialProducts = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  code: `02.02.01-100${i}`,
  image: [
    "https://decorexpro.com/images/article/orig/2018/02/portlandcement-m500-tehnicheskie-harakteristiki-i-pravila-hraneniya-11.jpg",
    "https://housedesign.techinfus.com/images/article/orig/2018/04/cement-m500-osobennosti-i-harakteristiki-33.jpg",
    "https://decorexpro.com/images/article/orig/2018/02/portlandcement-m500-tehnicheskie-harakteristiki-i-pravila-hraneniya.jpg",
    "https://cem-cement.ru/wp-content/uploads/2020/03/5f0ee24a3d03a_e21e5d11f5897c5c9a3e7905a5efaf35-1200x900.png",
  ][i % 4],
  name: "Glinobetonitovaya / Beton qorishmasi / Hermetizatsiya / Armirovka",
  description: "Udalyaemyj germetiziruyushchij kompaund dlya povtornogo sochineniya kabelja",
}));

const MaterialsTab: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <div className="flex flex-col h-full bg-[#f4f7fa] overflow-y-auto">
      {/* 1. TOP NAVBAR (Figma design style) */}
     

      <div className="p-8 space-y-8 max-w-[1200px] m-auto">
        {/* 2. QUICK CATEGORIES (Figma Grid) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.title)}
              className={`bg-white p-4 rounded-xl border flex items-center gap-3 text-left transition-all duration-300 hover:shadow-md ${
                selectedCategory === cat.title ? 'border-blue-500 ring-2 ring-blue-50 shadow-sm' : 'border-gray-100'
              }`}
            >
              <div className={`p-2 rounded-lg flex-shrink-0 ${selectedCategory === cat.title ? 'bg-blue-600 text-white' : 'bg-slate-50 text-slate-400'}`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={cat.icon} />
                </svg>
              </div>
              <span className="font-bold text-slate-700 text-[12px] leading-tight">{cat.title}</span>
            </button>
          ))}
        </div>

     

        {/* 4. PRODUCTS LISTING */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <h2 className="text-xl font-bold text-[#0f1d46]">MAHSULOTLAR</h2>
            <div className="flex items-center gap-4">
              <span className="text-sm text-slate-500 font-medium">2,548 natija topildi</span>
              <div className="flex bg-slate-100 rounded-lg p-1">
                <button onClick={() => setViewMode('grid')} className={`p-2 rounded-md ${viewMode === 'grid' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-400'}`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                </button>
                <button onClick={() => setViewMode('list')} className={`p-2 rounded-md ${viewMode === 'list' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-400'}`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
                </button>
              </div>
            </div>
          </div>

          <div className={`p-6 ${viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6' : 'space-y-4'}`}>
            {initialProducts.map((p) => (
              <div key={p.id} className={`bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 group ${viewMode === 'list' ? 'flex gap-6 p-4' : ''}`}>
                <div className={`${viewMode === 'list' ? 'w-40 h-40 flex-shrink-0' : 'aspect-square'} overflow-hidden bg-slate-100 relative`}>
                  <img src={p.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className={`flex-1 flex flex-col ${viewMode === 'grid' ? 'p-5' : 'py-2 pr-4'}`}>
                  <span className="text-[10px] font-bold text-blue-500 mb-1 tracking-wider">{p.code}</span>
                  <h3 className="text-sm font-bold text-slate-800 line-clamp-2 mb-2 leading-tight">{p.name}</h3>
                  <p className="text-[11px] text-slate-500 line-clamp-2 mb-4">{p.description}</p>
                  <div className="mt-auto flex gap-2">
                    <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-xs font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-1.5">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                      Ko'rish
                    </button>
                    <button className="px-2.5 border border-gray-200 rounded-lg text-slate-400 hover:text-blue-500 hover:border-blue-500 transition-all">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>
                    </button>
                  </div>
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
