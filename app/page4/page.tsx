"use client";

import React, { useState } from 'react';

// Kategoriyalar (Figma skrinshotidan olingan dizayn elementini saqlab qolamiz)
const categories = [
  { id: '1', title: 'Beton va qorishmalar', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
  { id: '2', title: 'Kabel mahsulotlari', icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z' },
  { id: '3', title: "To'ldiruvchilar", icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2' },
  { id: '4', title: 'Metall buyumlar', icon: 'M3 10h18M7 15h1m4 0h1m4 0h1' },
  { id: '5', title: "Yog'och material va buyumlar", icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14' },
];

// Demo mahsulotlar
const mahsulotlar = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  code: `02.02.01-100${i}`,
  image: [
    "https://decorexpro.com/images/article/orig/2018/02/portlandcement-m500-tehnicheskie-harakteristiki-i-pravila-hraneniya-11.jpg",
    "https://housedesign.techinfus.com/images/article/orig/2018/04/cement-m500-osobennosti-i-harakteristiki-33.jpg",
    "https://decorexpro.com/images/article/orig/2018/02/portlandcement-m500-tehnicheskie-harakteristiki-i-pravila-hraneniya.jpg",
    "https://cem-cement.ru/wp-content/uploads/2020/03/5f0ee24a3d03a_e21e5d11f5897c5c9a3e7905a5efaf35-1200x900.png",
    "https://housedesign.techinfus.com/images/article/orig/2018/05/portlandcement-m500-svojstva-i-sfera-primeneniya-17.jpg",
    "https://decorexpro.com/images/article/orig/2018/02/portlandcement-m500-tehnicheskie-harakteristiki-i-pravila-hraneniya-13.jpg",
    "https://iden.com.ua/wp-content/uploads/2023/05/portlandczement-pcz-i-500r-n-zagalne-foto-25-ta-50kg.png",
    "https://decorexpro.com/images/article/orig/2018/03/kak-pravilno-razvodit-cement-1.jpeg",
  ][i % 8],
  name: "Glinobetonitovaya / Beton qorishmasi / Hermetizatsiya / Armirovka / ...",
  description: "Udalyaemyj germetiziruyushchij kompaund dlya povtornogo sochineniya kabelja",
}));

const MaterialsTab: React.FC = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [search, setSearch] = useState("");

  const filtered = mahsulotlar.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.code.includes(search)
  );

  return (
    <div className="flex flex-col h-full bg-gray-50 overflow-y-auto">
      {/* Navbar ixchamlashtirildi */}
      <nav className="bg-white border-b border-gray-200 px-8 py-3 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
            </div>
            <span className="font-bold text-slate-800 tracking-tight">STROY MARKET</span>
        </div>
        <div className="flex gap-8 text-[13px] font-semibold text-gray-500">
          <button className="text-blue-600">Kategoriyalar</button>
          <button className="hover:text-blue-600 transition-colors">Yangiliklar</button>
          <button className="hover:text-blue-600 transition-colors">Aloqa</button>
          <button className="hover:text-blue-600 transition-colors">Biz haqimizda</button>
        </div>
      </nav>

      <div className="max-w-[1200px] mx-auto w-full px-4 py-8 space-y-8">
        
        {/* Kategoriyalar Gridi (Ixcham) */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {categories.map((cat) => (
            <button key={cat.id} className="bg-white p-4 rounded-xl border border-gray-200 flex items-center gap-3 text-left hover:shadow-sm transition-all">
              <div className="p-2 bg-slate-50 text-slate-400 rounded-lg shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d={cat.icon} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
              <span className="font-bold text-slate-700 text-[11px] leading-tight">{cat.title}</span>
            </button>
          ))}
        </div>

        {/* Tanlov maydonlari - Siz yuborgan vertikal struktura */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
          <div className="p-8 lg:p-12">
            <h1 className="text-4xl md:text-5xl font-bold text-[#0f1d46] text-center mb-12 border-b-4 border-blue-600 pb-6 uppercase">
              QURILISH MATERIALLARI
            </h1>

            <div className="space-y-12 max-w-4xl mx-auto">
              <div>
                <label className="block text-xl font-semibold text-gray-800 mb-3">Tanlangan mahsulot turi</label>
                <select className="w-full px-6 py-5 border border-gray-300 rounded-xl text-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm">
                  <option>Materiallar</option>
                  <option>Mashina mexanizmlari</option>
                  <option>Qurilish ishlari</option>
                </select>
              </div>

              <div>
                <label className="block text-xl font-semibold text-gray-800 mb-3">Tanlangan bo'lim</label>
                <select className="w-full px-6 py-5 border border-gray-300 rounded-xl text-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm">
                  <option>Barcha bo'limlar</option>
                  <option>Beton qorishmalari</option>
                  <option>G'isht va bloklar</option>
                </select>
              </div>

              <div>
                <label className="block text-xl font-semibold text-gray-800 mb-3">Tanlangan kategoriya</label>
                <select className="w-full px-6 py-5 border border-gray-300 rounded-xl text-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm">
                  <option>Beton qorishmalari</option>
                  <option>Gips va tsement</option>
                </select>
              </div>

              <div>
                <label className="block text-xl font-semibold text-gray-800 mb-3">Tanlangan guruh</label>
                <select className="w-full px-6 py-5 border border-gray-300 rounded-xl text-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm">
                  <option>Barcha guruhlar</option>
                  <option>Germetizatsiya</option>
                  <option>Armirovka</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Mahsulotlar ro'yxati */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
          <div className="p-6 border-b">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <h2 className="text-3xl font-bold text-[#0f1d46]">MAHSULOTLAR</h2>
              <div className="flex items-center gap-6">
                <div className="text-lg text-gray-700 font-medium">2548 natija topildi</div>
                <div className="flex gap-4">
                  <select className="px-5 py-3 border border-gray-300 rounded-lg bg-white min-w-[180px]">
                    <option>Shahar / viloyat - Barchasi</option>
                    <option>Toshkent</option>
                  </select>
                  <select className="px-5 py-3 border border-gray-300 rounded-lg bg-white min-w-[160px]">
                    <option>Tuman - Barchasi</option>
                    <option>Chilonzor</option>
                  </select>
                </div>
                <div className="flex border border-gray-300 rounded-lg overflow-hidden shrink-0">
                  <button onClick={() => setViewMode("grid")} className={`p-3 ${viewMode === "grid" ? "bg-blue-600 text-white" : "bg-white text-gray-700"}`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                  </button>
                  <button onClick={() => setViewMode("list")} className={`p-3 ${viewMode === "list" ? "bg-blue-600 text-white" : "bg-white text-gray-700"}`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className={`p-6 ${viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "space-y-6"}`}>
            {filtered.map((item) => (
              <div key={item.id} className={`bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition ${viewMode === "list" ? "flex items-center gap-6 p-4" : ""}`}>
                <div className={`${viewMode === "list" ? "w-32 h-32 flex-shrink-0" : "aspect-square"} relative overflow-hidden bg-gray-50`}>
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className={`${viewMode === "list" ? "flex-1" : "p-5"}`}>
                  <div className="text-sm text-blue-600 font-medium mb-2">{item.code}</div>
                  <h3 className="font-semibold text-gray-900 mb-3 line-clamp-2 text-sm">{item.name}</h3>
                  <div className="flex gap-4 mt-4">
                    <button className="flex-1 bg-blue-600 text-white py-2.5 px-4 rounded-lg hover:bg-blue-700 transition text-sm font-medium flex items-center justify-center gap-2 uppercase tracking-tight">
                      <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                      Ko'rish
                    </button>
                    <button className="flex-1 border border-gray-300 py-2.5 px-4 rounded-lg hover:bg-gray-50 transition text-sm font-medium flex items-center justify-center gap-2 uppercase tracking-tight">
                      <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>
                      Saqlash
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 border-t bg-gray-50 flex items-center justify-between">
            <div className="text-gray-600">1–12 / {filtered.length}</div>
            <div className="flex gap-2">
              <button className="px-4 py-2 border rounded bg-white hover:bg-gray-100 disabled:opacity-50" disabled>Oldingi</button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded">1</button>
              <button className="px-4 py-2 border bg-white rounded hover:bg-gray-100">2</button>
              <button className="px-4 py-2 border bg-white rounded hover:bg-gray-100">Keyingi</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaterialsTab;
