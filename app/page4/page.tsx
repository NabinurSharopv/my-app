"use client";

import { useState } from "react";
import { Search, Grid, List, Eye, Bookmark } from "lucide-react";

// Demo mahsulotlar (rasmlar realdan olingan, kartalar uchun)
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

export default function QurilishMateriallari() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid"); // grid yoki list
  const [search, setSearch] = useState("");

  const filtered = mahsulotlar.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.code.includes(search)
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">


<div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 mb-12">
  <div className="p-8 lg:p-12">

    {/* Sarlavha – o'zgarmadi */}
    <h1 className="text-4xl md:text-5xl font-bold text-[#0f1d46] text-center mb-12 border-b-4 border-blue-600 pb-6">
      QURILISH MATERIALlARI
    </h1>

    {/* Yangi tanlov maydonlari – tagma-tag, sizning rasmga mos */}
    <div className="space-y-12 max-w-4xl mx-auto">
      
      {/* 1. Tanlangan mahsulot turi */}
      <div>
        <label className="block text-xl font-semibold text-gray-800 mb-3">
          Tanlangan mahsulot turi
        </label>
        <select className="w-full px-6 py-5 border border-gray-300 rounded-xl text-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm">
          <option>Materiallar</option>
          <option>Mashina mexanizmlari</option>
          <option>Qurilish ishlari</option>
          <option>Kichik mexanizatsiya</option>
        </select>
      </div>

      {/* 2. Tanlangan bo'lim */}
      <div>
        <label className="block text-xl font-semibold text-gray-800 mb-3">
          Tanlangan bo'lim
        </label>
        <select className="w-full px-6 py-5 border border-gray-300 rounded-xl text-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm">
          <option>Barcha bo'limlar</option>
          <option>Beton qorishmalari</option>
          <option>G'isht va bloklar</option>
          <option>Armatura va metall</option>
        </select>
      </div>

      {/* 3. Tanlangan kategoriya */}
      <div>
        <label className="block text-xl font-semibold text-gray-800 mb-3">
          Tanlangan kategoriya
        </label>
        <select className="w-full px-6 py-5 border border-gray-300 rounded-xl text-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm">
          <option>Beton qorishmalari</option>
          <option>Gips va tsement</option>
          <option>Metall konstruktsiyalar</option>
          <option>Germetizatsiya materiallari</option>
        </select>
      </div>

      {/* 4. Tanlangan guruh */}
      <div>
        <label className="block text-xl font-semibold text-gray-800 mb-3">
          Tanlangan guruh
        </label>
        <select className="w-full px-6 py-5 border border-gray-300 rounded-xl text-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm">
          <option>Barcha guruhlar</option>
          <option>Germetizatsiya</option>
          <option>Armirovka</option>
          <option>Issiqlik izolyatsiyasi</option>
        </select>
      </div>
    </div>
  </div>
</div>

// ... qolgan qism (Mahsulotlar bo'limi, kartalar, pagination) o'zgarmadi, avvalgi holatda qoladi

        {/* Mahsulotlar ro'yxati */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
          <div className="p-6 border-b">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <h2 className="text-3xl font-bold text-[#0f1d46]">
                MAHSULOTLAR
              </h2>

              <div className="flex items-center gap-6">
                <div className="text-lg text-gray-700 font-medium">
                  2548 natija topildi
                </div>

                <div className="flex gap-4">
                  <select className="px-5 py-3 border border-gray-300 rounded-lg bg-white min-w-[180px]">
                    <option>Shahar / viloyat - Barchasi</option>
                    <option>Toshkent</option>
                    <option>Samarqand</option>
                  </select>

                  <select className="px-5 py-3 border border-gray-300 rounded-lg bg-white min-w-[160px]">
                    <option>Tuman - Barchasi</option>
                    <option>Chilonzor</option>
                    <option>Yunusobod</option>
                  </select>
                </div>

                {/* Grid / List toggle */}
                <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-3 ${viewMode === "grid" ? "bg-blue-600 text-white" : "bg-white text-gray-700"}`}
                  >
                    <Grid size={24} />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-3 ${viewMode === "list" ? "bg-blue-600 text-white" : "bg-white text-gray-700"}`}
                  >
                    <List size={24} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Kartalar ro'yxati */}
          <div className={`p-6 ${viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "space-y-6"}`}>
            {filtered.map((item) => (
              <div
                key={item.id}
                className={`bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition ${viewMode === "list" ? "flex items-center gap-6 p-4" : ""}`}
              >
                {/* Rasm */}
                <div className={`${viewMode === "list" ? "w-32 h-32 flex-shrink-0" : "aspect-square"} relative`}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Matn */}
                <div className={`${viewMode === "list" ? "flex-1" : "p-5"}`}>
                  <div className="text-sm text-blue-600 font-medium mb-2">
                    {item.code}
                  </div>

                  <h3 className="font-semibold text-gray-900 mb-3 line-clamp-2">
                    {item.name}
                  </h3>

                  <div className="flex gap-4 mt-4">
                    <button className="flex-1 bg-blue-600 text-white py-2.5 px-4 rounded-lg hover:bg-blue-700 transition text-sm font-medium flex items-center justify-center gap-2">
                      <Eye size={18} />
                      Ko'rish
                    </button>

                    <button className="flex-1 border border-gray-300 py-2.5 px-4 rounded-lg hover:bg-gray-50 transition text-sm font-medium flex items-center justify-center gap-2">
                      <Bookmark size={18} />
                      Saqlash
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination (demo) */}
          <div className="p-6 border-t bg-gray-50 flex items-center justify-between">
            <div className="text-gray-600">
              1–12 / {filtered.length}
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 border rounded hover:bg-gray-100" disabled>Oldingi</button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded">1</button>
              <button className="px-4 py-2 border rounded hover:bg-gray-100">2</button>
              <button className="px-4 py-2 border rounded hover:bg-gray-100">Keyingi</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}