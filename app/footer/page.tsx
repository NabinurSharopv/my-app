// components/Footer.tsx

import Link from "next/link";
import { Facebook, Send, Youtube, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0f1d46] text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Chap qism: Logo + matn */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="text-4xl font-bold text-blue-400">◊</div> {/* Logo o'rniga */}
              {/* yoki haqiqiy logo: <Image src="/logo-white.svg" alt="Logo" width={50} height={50} /> */}
            </div>

            <h3 className="text-xl font-semibold mb-2">
              Qurilishda texnik me'yorlash va standartlashtirish ilmiy-tadqiqot instituti
            </h3>

            <p className="text-gray-300 text-sm mb-4">
              Qurilish materialari, mashina va mexanizmlari, ish turlari elektron portali
            </p>

            <p className="text-gray-400 text-sm">
              Bizni ijtimoiy tarmoqlarda kuzating:
            </p>

            <div className="flex gap-4 mt-3">
              <a href="#" className="text-gray-300 hover:text-blue-300 transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-gray-300 hover:text-blue-300 transition-colors">
                <Send size={24} /> {/* Telegram */}
              </a>
              <a href="#" className="text-gray-300 hover:text-blue-300 transition-colors">
                <Youtube size={24} />
              </a>
              <a href="#" className="text-gray-300 hover:text-blue-300 transition-colors">
                <Instagram size={24} />
              </a>
            </div>
          </div>

          {/* O'rta qism: Menu */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Menu</h4>
            <ul className="space-y-3 text-gray-300 text-sm">
              <li>
                <Link href="/materiallar" className="hover:text-blue-300 transition-colors">
                  Qurilish materiallari
                </Link>
              </li>
              <li>
                <Link href="/mexanizmlar" className="hover:text-blue-300 transition-colors">
                  Mashina mexanizmlari
                </Link>
              </li>
              <li>
                <Link href="/qurilish" className="hover:text-blue-300 transition-colors">
                  Qurilish ishlari
                </Link>
              </li>
              <li>
                <Link href="/korxonalar" className="hover:text-blue-300 transition-colors">
                  Korxonalar
                </Link>
              </li>
              <li>
                <Link href="/klassifikator" className="hover:text-blue-300 transition-colors">
                  Klassifikator
                </Link>
              </li>
              <li>
                <Link href="/yangiliklar" className="hover:text-blue-300 transition-colors">
                  Yangiliklar
                </Link>
              </li>
              <li>
                <Link href="/aloqa" className="hover:text-blue-300 transition-colors">
                  Aloqa
                </Link>
              </li>
            </ul>
          </div>

          {/* O'ng qism: Yangiliklarga obuna */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Yangiliklarga obuna bo'ling!</h4>
            <p className="text-gray-300 text-sm mb-4">
              Tezkor yangiliklar e-mail orqali
            </p>

            <div className="space-y-4">
              <input
                type="email"
                placeholder="Email kiriting"
                className="w-full px-4 py-3 bg-[#1a2b5e] border border-blue-800 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button className="w-full bg-blue-600 hover:bg-blue-700 transition-colors text-white font-medium py-3 px-6 rounded-md">
                Obuna bo'lish
              </button>
            </div>

            <p className="text-gray-500 text-xs mt-6">
              All rights reserved © {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}