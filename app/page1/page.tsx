"use client";

import { useState } from "react";
import { Search, ChevronDown, ChevronRight, Eye } from "lucide-react";

const categories = [
  "Kategoriya 01 — Materialy dlya stroitel'nykh i dorozhnykh rabot",
  "Kategoriya 02 — Shcheben', graviy, pesok, shlak, smesi, gliny, grunty",
  "Kategoriya 03 — Tsementy, gips, izvest'",
  "Kategoriya 04 — Smesi betonnye, rastvory, smesi stroitel'nye i asfal'tobetonnye",
  "Kategoriya 05 — Izdeliya iz betona, tsementa i gipsa",
  "Kategoriya 06 — Izdeliya keramicheskie stroitel'nye",
  "Kategoriya 07 — Metallokonstruktsii stroitel'nye i chasti iz chernykh metallov",
  "Kategoriya 08 — Izdeliya metallicheskie, metalloprokat, kanaty",
  "Kategoriya 09 — Metallokonstruktsii stroitel'nye iz alyuminiya",
  "Kategoriya 10 — Izdeliya prokatno-tyanutye iz tsvetnykh metallov i splavov",
  "Kategoriya 11 — Izdeliya i konstruktsii iz dereva",
  "Kategoriya 12 — Materialy i izdeliya krovel'nye, gidroizolyatsionnye...",
  "Kategoriya 13 — Izdeliya iz prirodnogo kamnya",
  "Kategoriya 14 — Materialy lakokrasochnye, antikorrozionnye...",
  "Kategoriya 16 — Materialy dlya sadovo-parkovogo i zelenogo stroitel'stva",
  "Kategoriya 17 — Materialy i izdeliya",
  // Sizning matnda ko'rsatilgan qolganlarni qo'shishingiz mumkin
];

const demoData = Array.from({ length: 20 }, (_, i) => ({
  no: "1",
  code: `01.07.10.0${i+1}-000${i+1}`,
  name: i % 2 === 0 ? "Glina press-poroshok" : "Glina skul'pturnaya",
  unit: i % 3 === 0 ? "panel'" : "10 rulo'nov",
}));

export default function Klassifikator() {
  const [search, setSearch] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [page, setPage] = useState(1);

  const filtered = demoData.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.code.includes(search)
  );

  const itemsPerPage = 15;
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Sarlavha */}
        <h1 className="text-3xl font-bold text-[#0f1d46] flex items-center justify-center mb-9">
          QURILISH RESURSLARI KLASSIFIKATORI
        </h1>
        <p className="text-gray-600 mb-6">
          Gidiruv topildi *{filtered.length} natija topildi
        </p>

        {/* Qidiruv */}
        <div className="mb-8 max-w-2xl">
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Kerakli mahsulot nomini yozing"
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 text-gray-700"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Chap taraf - Kategoriyalar (accordion style) */}
          <div className="lg:col-span-4 xl:col-span-3 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-[#0f1d46] text-white px-5 py-3 font-semibold text-lg">
              Kategoriyalar
            </div>
            <div className="divide-y divide-gray-200">
              {categories.map((cat, idx) => (
                <div key={idx}>
                  <button
                    onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                    className={`w-full text-left px-5 py-3.5 flex items-center gap-3 hover:bg-blue-50 transition-colors ${
                      openIndex === idx ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-800"
                    }`}
                  >
                    {openIndex === idx ? (
                      <ChevronDown size={18} className="text-blue-600 flex-shrink-0" />
                    ) : (
                      <ChevronRight size={18} className="text-gray-500 flex-shrink-0" />
                    )}
                    <span className="text-sm leading-tight">{cat}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* O'ng taraf - Jadval */}
          <div className="lg:col-span-8 xl:col-span-9 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-12">
                      №
                    </th>
                    <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Resurs kodi
                    </th>
                    <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Resurs nomi
                    </th>
                    <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-32">
                      O'lchov birligi
                    </th>
                    <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-28">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {paginated.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.no}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-800">{item.code}</td>
                      <td className="px-6 py-4 text-sm text-gray-800">{item.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{item.unit}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button className="text-blue-600 hover:text-blue-800 flex items-center gap-1.5 text-sm font-medium">
                          <Eye size={16} />
                          Ko'rish
                        </button>
                      </td>
                    </tr>
                  ))}

                  {paginated.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-16 text-center text-gray-500">
                        Hech qanday natija topilmadi
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination (pastki qism) */}
            {totalPages > 1 && (
              <div className="px-6 py-4 border-t flex items-center justify-between bg-gray-50">
                <div className="text-sm text-gray-600">
                  {filtered.length} ta natija
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="px-3 py-1.5 border rounded text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100"
                  >
                    Oldingi
                  </button>

                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    const pageNum = page <= 3 ? i + 1 : page + i - 2;
                    if (pageNum > totalPages) return null;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setPage(pageNum)}
                        className={`px-3 py-1.5 border rounded text-sm ${
                          page === pageNum
                            ? "bg-blue-600 text-white border-blue-600"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}

                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="px-3 py-1.5 border rounded text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100"
                  >
                    Keyingi
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}