"use client";

import { useState } from "react";
import { Search } from "lucide-react";

export default function QidiruvPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [productType, setProductType] = useState("Materiallar");
  const [region, setRegion] = useState("Barchasi");
  const [district, setDistrict] = useState("Barchasi");

  // Demo uchun: natija yo'q deb hisoblaymiz
  const hasResults = false; // realda bu API dan keladi

  return (
    <div className="min-h-screen bg-gray-50 py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Asosiy qidiruv blok */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 mb-12">
          <div className="p-8 lg:p-12">

            {/* Sarlavha */}
            <h1 className="text-4xl md:text-5xl font-bold text-[#0f1d46] text-center mb-10">
              QIDIRUV
            </h1>

            {/* Qidiruv maydoni */}
            <div className="mb-10">
              <label className="block text-lg font-medium text-gray-700 mb-3">
                Qidiruv maydoni
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Knauf beton..."
                  className="w-full pl-12 pr-5 py-4 border border-gray-300 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={24} />
              </div>
            </div>

            {/* Tanlangan mahsulot turi */}
            <div className="mb-12">
              <label className="block text-lg font-medium text-gray-700 mb-3">
                Tanlangan mahsulot turi
              </label>
              <select
                value={productType}
                onChange={(e) => setProductType(e.target.value)}
                className="w-full px-5 py-4 border border-gray-300 rounded-xl text-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
              >
                <option>Materiallar</option>
                <option>Mashina mexanizmlari</option>
                <option>Qurilish ishlari</option>
                <option>Kichik mexanizatsiya</option>
                <option>Uskuna va qurilmalar</option>
                {/* Qo'shimcha variantlar qo'shishingiz mumkin */}
              </select>
            </div>

            {/* Qidiruv natijalari bo'limi */}
            <div className="mt-16">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-[#0f1d46]">
                  QIDIRUV NATIJALARI
                </h2>

                <div className="flex gap-4">
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="px-5 py-3 border border-gray-300 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[180px]"
                  >
                    <option>Shahar / viloyat - Barchasi</option>
                    <option>Toshkent</option>
                    <option>Samarqand</option>
                    <option>Farg'ona</option>
                    <option>Andijon</option>
                  </select>

                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="px-5 py-3 border border-gray-300 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[160px]"
                  >
                    <option>Tuman - Barchasi</option>
                    <option>Chilonzor</option>
                    <option>Yunusobod</option>
                    <option>Mirzo Ulug'bek</option>
                  </select>
                </div>
              </div>

              {/* Natija yo'q holati */}
              <div>
                <p className="text-gray-700 text-xl md:text-2xl font-medium">
                  Sizning so'rovingizga mos natija topilmadi
                </p>
               
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}