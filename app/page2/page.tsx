
"use client";

import React, { useState, useMemo } from 'react';

/** 
 * ICONS SECTION
 * Consolidated here to avoid "Module Not Found" errors in various environments.
 */
const DocumentIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
  </svg>
);

const EyeIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

const BookmarkIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
  </svg>
);

const ChevronLeft = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"></polyline>
  </svg>
);

const ChevronRight = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const DownloadIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);

/**
 * TYPES
 */
interface ProductItem {
  id: number;
  image: string;
  name: string;
  code: string;
  views: number;
  price: string;
  oldPrice?: string;
  company: string;
  phone: string;
  quantity: number;
  date: string;
}

interface AgencyData {
  title: string;
  stats: { label: string; value: string | number }[];
  emptyMessage?: string;
  colorClass: string;
}

/**
 * DATA
 */
const PRODUCTS: ProductItem[] = [
  {
    id: 1,
    image: "https://decorexpro.com/images/article/orig/2018/02/portlandcement-m500-tehnicheskie-harakteristiki-i-pravila-hraneniya-11.jpg",
    name: "Portlant sement M500 D0 (TsEM I 42,5N)",
    code: "03.2.01.01-0003-0000",
    views: 365,
    price: "500 000 so'm",
    oldPrice: "510 000 so'm",
    company: `"O'zbekiston sement" aksiyadorlik jamiyati`,
    phone: "+998 90 900 00 00",
    quantity: 5000,
    date: "23.01.2023 10:44",
  },
  {
    id: 2,
    image: "https://decorexpro.com/images/article/orig/2018/02/portlandcement-m500-tehnicheskie-harakteristiki-i-pravila-hraneniya-12.jpg",
    name: "Portlant sement M500 D0 (TsEM I 42,5N)",
    code: "03.2.01.01-0003-0001",
    views: 412,
    price: "505 000 so'm",
    company: `"O'zbekiston sement" aksiyadorlik jamiyati`,
    phone: "+998 90 900 00 00",
    quantity: 4900,
    date: "23.01.2023 11:02",
  },
  {
    id: 3,
    image: "https://housedesign.techinfus.com/images/article/orig/2018/04/cement-m500-osobennosti-i-harakteristiki-33.jpg",
    name: "Portlant sement M500 D0 (TsEM I 42,5N)",
    code: "03.2.01.01-0003-0002",
    views: 289,
    price: "510 000 so'm",
    company: `"O'zbekiston sement" aksiyadorlik jamiyati`,
    phone: "+998 90 900 00 00",
    quantity: 4800,
    date: "23.01.2023 12:15",
  },
  {
    id: 4,
    image: "https://decorexpro.com/images/article/orig/2018/02/portlandcement-m500-tehnicheskie-harakteristiki-i-pravila-hraneniya.jpg",
    name: "Portlant sement M500 D0 (TsEM I 42,5N)",
    code: "03.2.01.01-0003-0003",
    views: 520,
    price: "515 000 so'm",
    company: `"O'zbekiston sement" aksiyadorlik jamiyati`,
    phone: "+998 90 900 00 00",
    quantity: 4700,
    date: "24.01.2023 09:30",
  },
  {
    id: 5,
    image: "https://cem-cement.ru/wp-content/uploads/2020/03/5f0ee24a3d03a_e21e5d11f5897c5c9a3e7905a5efaf35-1200x900.png",
    name: "Portlant sement M500 D0 (TsEM I 42,5N)",
    code: "03.2.01.01-0003-0004",
    views: 311,
    price: "520 000 so'm",
    company: `"O'zbekiston sement" aksiyadorlik jamiyati`,
    phone: "+998 90 900 00 00",
    quantity: 4600,
    date: "24.01.2023 10:15",
  },
  {
    id: 6,
    image: "https://housedesign.techinfus.com/images/article/orig/2018/05/portlandcement-m500-svojstva-i-sfera-primeneniya-17.jpg",
    name: "Portlant sement M500 D0 (TsEM I 42,5N)",
    code: "03.2.01.01-0003-0005",
    views: 198,
    price: "525 000 so'm",
    company: `"O'zbekiston sement" aksiyadorlik jamiyati`,
    phone: "+998 90 900 00 00",
    quantity: 4500,
    date: "25.01.2023 08:00",
  },
  {
    id: 7,
    image: "https://decorexpro.com/images/article/orig/2018/02/portlandcement-m500-tehnicheskie-harakteristiki-i-pravila-hraneniya-13.jpg",
    name: "Portlant sement M500 D0 (TsEM I 42,5N)",
    code: "03.2.01.01-0003-0006",
    views: 455,
    price: "530 000 so'm",
    company: `"O'zbekiston sement" aksiyadorlik jamiyati`,
    phone: "+998 90 900 00 00",
    quantity: 4400,
    date: "25.01.2023 14:20",
  },
  {
    id: 8,
    image: "https://housedesign.techinfus.com/images/article/orig/2018/05/portlandcement-m500-svojstva-i-sfera-primeneniya-1.jpg",
    name: "Portlant sement M500 D0 (TsEM I 42,5N)",
    code: "03.2.01.01-0003-0007",
    views: 632,
    price: "535 000 so'm",
    company: `"O'zbekiston sement" aksiyadorlik jamiyati`,
    phone: "+998 90 900 00 00",
    quantity: 4300,
    date: "26.01.2023 09:10",
  },
  {
    id: 9,
    image: "https://iden.com.ua/wp-content/uploads/2023/05/portlandczement-pcz-i-500r-n-zagalne-foto-25-ta-50kg.png",
    name: "Portlant sement M500 D0 (TsEM I 42,5N)",
    code: "03.2.01.01-0003-0008",
    views: 712,
    price: "540 000 so'm",
    company: `"O'zbekiston sement" aksiyadorlik jamiyati`,
    phone: "+998 90 900 00 00",
    quantity: 4200,
    date: "26.01.2023 11:45",
  },
  {
    id: 10,
    image: "https://decorexpro.com/images/article/orig/2018/03/kak-pravilno-razvodit-cement-1.jpeg",
    name: "Portlant sement M500 D0 (TsEM I 42,5N)",
    code: "03.2.01.01-0003-0009",
    views: 245,
    price: "545 000 so'm",
    company: `"O'zbekiston sement" aksiyadorlik jamiyati`,
    phone: "+998 90 900 00 00",
    quantity: 4100,
    date: "27.01.2023 16:30",
  }
];

const AGENCY_DATA: AgencyData[] = [
  {
    title: "Davlat soliq qo'mitasi",
    stats: [
      { label: "O'tgan oydagi savdolar hajmi:", value: "10" },
      { label: "O'rtacha narx:", value: "25" }
    ],
    colorClass: "bg-blue-50 border-blue-100"
  },
  {
    title: "Tovar xom-ashyo birjasi",
    stats: [
      { label: "O'tgan oydagi savdolar hajmi (4 hafta):", value: "10" },
      { label: "O'rtacha narx:", value: "25" }
    ],
    colorClass: "bg-emerald-50 border-emerald-100"
  },
  {
    title: "Statistika agentligi",
    stats: [],
    emptyMessage: "Mavjud emas",
    colorClass: "bg-amber-50 border-amber-100"
  }
];

const App: React.FC = () => {
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<ProductItem>(PRODUCTS[0]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(search.toLowerCase()) || 
      p.code.includes(search) ||
      p.company.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="min-h-screen bg-[#fcfdfe] py-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* SECTION 1: Product Detail View (The "Featured" Area) */}
        <section className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-slate-100 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 p-8 md:p-12">
            
            {/* Image Gallery */}
            <div className="relative group">
              <div className="bg-slate-50 rounded-2xl flex items-center justify-center p-8 min-h-[450px] border border-slate-100">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name}
                  className="max-h-96 w-full object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Navigation Arrows */}
              <button className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur shadow-lg p-3 rounded-full text-slate-700 hover:bg-blue-500 hover:text-white transition-all">
                <ChevronLeft />
              </button>
              <button className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur shadow-lg p-3 rounded-full text-slate-700 hover:bg-blue-500 hover:text-white transition-all">
                <ChevronRight />
              </button>

              {/* Pagination Dots */}
              <div className="flex justify-center gap-3 mt-8">
                {[1, 2, 3, 4, 5].map((n) => (
                  <div key={n} className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${n === 1 ? 'bg-blue-600 w-8' : 'bg-slate-200'}`} />
                ))}
              </div>
            </div>

            {/* Information Section */}
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg font-mono font-semibold text-sm">
                  <DocumentIcon />
                  <span>#{selectedProduct.code}</span>
                </div>
                <div className="flex items-center gap-6">
                   <div className="flex items-center gap-2 text-slate-400 font-medium">
                    <EyeIcon size={18} />
                    <span>{selectedProduct.views}</span>
                  </div>
                  <button className="flex items-center gap-2 text-slate-400 hover:text-blue-500 transition-colors font-medium">
                    <BookmarkIcon />
                    <span>saqlash</span>
                  </button>
                </div>
              </div>

              <h1 className="text-3xl font-extrabold text-[#1a365d] leading-tight">
                {selectedProduct.name}
              </h1>

              <div className="flex items-baseline gap-4">
                <span className="text-4xl font-black text-blue-600 tracking-tight">{selectedProduct.price}</span>
                {selectedProduct.oldPrice && (
                  <span className="text-xl text-slate-300 line-through font-medium">{selectedProduct.oldPrice}</span>
                )}
              </div>

              <div className="text-slate-600 leading-relaxed text-base space-y-4 border-l-4 border-blue-500/20 pl-6 bg-slate-50/50 py-4 rounded-r-xl italic">
                <p>
                  Primenenie tsementa TsEM I 42,5N. Tsement M500 DO prednaznachen dlya izgotovleniya stroitel'nykh smesey i betonov. Tsementnyy rastvor otlichno podkhodit dlya vozvedeniya dvukh- i bolee etazhnykh zdaniy. Dannaya informatsiya vzyata s sayta kompanii.
                </p>
              </div>

              {/* Agency Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                {AGENCY_DATA.map((agency, idx) => (
                  <div key={idx} className={`${agency.colorClass} p-5 rounded-xl border flex flex-col gap-3 transition-transform hover:-translate-y-1 duration-300`}>
                    <h3 className="text-[#1a365d] font-bold text-sm uppercase tracking-wider opacity-80">
                      {agency.title}
                    </h3>
                    <div className="flex flex-col gap-2">
                      {agency.stats.length > 0 ? (
                        agency.stats.map((s, si) => (
                          <div key={si} className="flex justify-between items-center text-xs">
                            <span className="text-slate-600 font-medium">{s.label}</span>
                            <span className="text-[#1a365d] font-bold">{s.value}</span>
                          </div>
                        ))
                      ) : (
                        <div className="text-slate-400 text-xs italic">{agency.emptyMessage}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Filter & List View */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          {/* Header & Search */}
          <div className="p-6 border-b border-slate-100 bg-slate-50/50">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="relative flex-1 w-full">
                <input 
                  type="text"
                  placeholder="Mahsulot nomi yoki kodini kiriting..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-700"
                />
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <SearchIcon />
                </div>
              </div>

              <div className="flex gap-3 w-full md:w-auto">
                <select className="px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20 min-w-[160px]">
                  <option>Barcha viloyatlar</option>
                  <option>Toshkent</option>
                  <option>Samarqand</option>
                </select>
                <select className="px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20 min-w-[140px]">
                  <option>Barcha tumanlar</option>
                  <option>Chilonzor</option>
                  <option>Yunusobod</option>
                </select>
              </div>
            </div>
          </div>

          {/* Product Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-[11px] font-bold uppercase tracking-widest border-b border-slate-100">
                  <th className="px-6 py-4">№</th>
                  <th className="px-6 py-4">Rasm</th>
                  <th className="px-6 py-4">Kompaniya nomi</th>
                  <th className="px-6 py-4">E'lon tavsifi</th>
                  <th className="px-6 py-4">Ser. № / Narxi</th>
                  <th className="px-6 py-4">Telefon</th>
                  <th className="px-6 py-4">Miqdori kg</th>
                  <th className="px-6 py-4">Joylashgan vaqt</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredProducts.map((product) => (
                  <tr 
                    key={product.id} 
                    className={`hover:bg-blue-50/50 transition-colors cursor-pointer group ${selectedProduct.id === product.id ? 'bg-blue-50/70' : ''}`}
                    onClick={() => setSelectedProduct(product)}
                  >
                    <td className="px-6 py-5 text-sm font-medium text-slate-400">{product.id}</td>
                    <td className="px-6 py-5">
                      <div className="w-14 h-14 bg-white rounded-lg border border-slate-100 p-1 flex items-center justify-center overflow-hidden shadow-sm group-hover:shadow-md transition-shadow">
                        <img src={product.image} alt={product.name} className="max-w-full max-h-full object-cover rounded" />
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="text-sm font-bold text-slate-800 line-clamp-1 max-w-[180px]">
                        {product.company}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="text-sm text-slate-600 line-clamp-2 max-w-[250px] group-hover:text-blue-700 transition-colors">
                        {product.name}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-col">
                        <div className="flex items-center gap-1.5 text-blue-700 font-bold text-sm">
                          <DownloadIcon size={14} />
                          <span>{product.price}</span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono mt-1">
                          #{product.code.split('-').pop()}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-sm text-slate-600 font-medium whitespace-nowrap">{product.phone}</td>
                    <td className="px-6 py-5">
                       <span className="px-2 py-1 bg-slate-100 rounded text-xs font-bold text-slate-700">
                        {product.quantity.toLocaleString()}
                       </span>
                    </td>
                    <td className="px-6 py-5 text-xs text-slate-400 font-medium whitespace-nowrap">{product.date}</td>
                    <td className="px-6 py-5">
                      <button className="p-2 text-slate-300 group-hover:text-blue-500 transition-colors">
                        <EyeIcon size={20} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Footer */}
          <div className="px-6 py-6 border-t border-slate-100 bg-slate-50/50 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-slate-500 font-medium">
              1–{filteredProducts.length} / {filteredProducts.length}
            </div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-2 border border-slate-200 rounded-lg text-slate-400 hover:text-blue-600 disabled:opacity-30 text-sm font-medium" disabled>
                Oldingi
              </button>
              <button className="w-9 h-9 flex items-center justify-center bg-blue-600 text-white rounded-lg font-bold text-sm shadow-md shadow-blue-500/20">1</button>
              <button className="w-9 h-9 flex items-center justify-center text-slate-600 hover:bg-slate-200 rounded-lg font-bold text-sm border border-slate-200">2</button>
              <button className="px-3 py-2 border border-slate-200 rounded-lg text-slate-600 hover:text-blue-600 text-sm font-medium">
                Keyingi
              </button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default App;
