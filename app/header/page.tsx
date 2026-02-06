// components/Header.tsx

"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Search,
  User,
  MapPin,
  ChevronDown,
  BookOpen,
  Calendar,
  Menu,     // ← hamburger uchun
  X,        // ← yopish uchun
} from "lucide-react";

const navItems = [
  { href: "/page1", label: "Materiallar" },
  { href: "/page2", label: "Mashina mexanizmlari" },
  { href: "/page3", label: "Qurilish ishlari" },
  { href: "/page4", label: "Kichik mexanizatsiya" },
  { href: "/page5", label: "Uskuna va qurilmalar" },
  { href: "/page6", label: "Buyumlar" },
  { href: "/page7", label: "Ma’lumotlar" },
  { href: "/page8", label: "Aloqa" },
];

const Header = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <header className="bg-[#0f1d46] text-white">
      {/* Yuqori qism: Toshkent, Yo‘riqnoma, til */}
      <div className="bg-[#0a1635] px-4 py-1.5 text-sm flex items-center justify-between">
        <div className="flex items-center gap-6">
          <button className="flex items-center gap-1 hover:text-gray-300 transition-colors">
            <MapPin size={16} />
            Toshkent
            <ChevronDown size={14} />
          </button>

          <button className="flex items-center gap-1 hover:text-gray-300 transition-colors">
            <BookOpen size={16} />
            Yo‘riqnoma
          </button>
        </div>

        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1 hover:text-gray-300 transition-colors">
            uz
            <ChevronDown size={14} />
          </button>
        </div>
      </div>

      {/* Asosiy header */}
      <div className="px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between border-b border-blue-900/50">
        {/* Logo + matn */}
        <div className="flex items-center gap-4">
          <div className="text-3xl font-bold text-blue-400">◊</div>
          <div className="hidden sm:block">
            <h1 className="text-lg font-semibold leading-tight">
              Qurilishda texnik me'yorlash
              <br />
              va standartlashtirish
            </h1>
            <p className="text-sm text-gray-300">
              ilmiy-tadqiqot instituti
            </p>
          </div>
        </div>

        {/* Desktop ikonlar + kirish */}
        <div className="hidden md:flex items-center gap-6">
          <button className="hover:text-blue-300 transition-colors relative">
            <Search size={22} />
          </button>
          <button className="hover:text-blue-300 transition-colors relative">
            <Bell size={22} />
            <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-[10px] rounded-full w-5 h-5 flex items-center justify-center">
              3
            </span>
          </button>
          <button className="hover:text-blue-300 transition-colors relative">
            <Calendar size={22} />
            <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-[10px] rounded-full w-5 h-5 flex items-center justify-center">
              4
            </span>
          </button>

          <div className="flex items-center gap-3 border-l border-blue-800 pl-6">
            <button className="flex items-center gap-2 hover:text-blue-300 transition-colors">
              <User size={22} />
              <span>Kirish</span>
            </button>
            <span className="text-gray-500">|</span>
            <button className="hover:text-blue-300 transition-colors">
              Ro‘yxatdan o‘tish
            </button>
          </div>
        </div>

        {/* Hamburger tugma (mobil uchun) */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobil menyuni ochish */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0f1d46] px-4 py-3 border-t border-blue-900/30">
          <nav>
            <ul className="flex flex-col gap-4 text-sm font-medium">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block py-2 px-3 rounded hover:bg-blue-800/50 transition-colors ${
                      pathname === item.href || pathname.startsWith(item.href)
                        ? "text-blue-300 bg-blue-900/30"
                        : ""
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)} // menyuni yopish
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Mobil uchun ikonlar va kirish */}
            <div className="mt-6 pt-4 border-t border-blue-800 flex flex-wrap gap-6 justify-center">
              <button className="hover:text-blue-300 transition-colors relative">
                <Search size={22} />
              </button>
              <button className="hover:text-blue-300 transition-colors relative">
                <Bell size={22} />
                <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  3
                </span>
              </button>
              <button className="hover:text-blue-300 transition-colors relative">
                <Calendar size={22} />
                <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  4
                </span>
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-3 items-center">
              <button className="flex items-center gap-2 hover:text-blue-300 transition-colors">
                <User size={22} />
                <span>Kirish</span>
              </button>
              <button className="hover:text-blue-300 transition-colors">
                Ro‘yxatdan o‘tish
              </button>
            </div>
          </nav>
        </div>
      )}

      {/* Desktop pastki navigatsiya */}
      <nav className="hidden md:block bg-[#0f1d46] px-6 py-3 border-t border-blue-900/30">
        <ul className="flex items-center justify-center gap-6 lg:gap-8 text-sm font-medium flex-wrap">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`hover:text-blue-300 transition-colors pb-1 ${
                  pathname === item.href || pathname.startsWith(item.href)
                    ? "text-blue-300 border-b-2 border-blue-300"
                    : ""
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;