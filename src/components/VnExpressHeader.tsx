import React, { useState } from 'react';
import { Search, Clock, User, Menu, X, Globe, MapPin, ChevronDown } from 'lucide-react';
import { VNEXPRESS_HEADER_CATEGORIES } from '../data/articleData';

interface VnExpressHeaderProps {
  onSearch?: (query: string) => void;
}

export const VnExpressHeader: React.FC<VnExpressHeaderProps> = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [edition, setEdition] = useState<'hanoi' | 'hcm' | 'intl'>('hanoi');

  const currentDate = new Date().toLocaleDateString('vi-VN', {
    weekday: 'long',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric'
  });

  return (
    <header className="w-full bg-white border-b border-stone-200">
      {/* Top Utility Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between py-3">
          {/* Left: Logo & Edition Selector */}
          <div className="flex items-center space-x-6">
            <a href="#vnexpress-home" className="flex items-center space-x-2 group">
              <span className="text-2xl sm:text-3xl font-bold tracking-tighter text-red-700 font-serif italic group-hover:opacity-90">
                VnExpress
              </span>
            </a>

            {/* Edition badge / date */}
            <div className="hidden lg:flex items-center text-xs text-stone-500 space-x-4 border-l border-stone-300 pl-4">
              <span className="font-medium text-stone-600 capitalize">{currentDate}</span>
              <div className="flex items-center space-x-1 bg-stone-100 rounded-full px-2.5 py-1">
                <MapPin className="w-3 h-3 text-red-700" />
                <select
                  value={edition}
                  onChange={(e) => setEdition(e.target.value as any)}
                  className="bg-transparent text-xs font-semibold text-stone-700 focus:outline-hidden cursor-pointer"
                  aria-label="Chọn phiên bản theo địa phương"
                >
                  <option value="hanoi">Hà Nội</option>
                  <option value="hcm">TP. Hồ Chí Minh</option>
                  <option value="intl">Quốc tế</option>
                </select>
              </div>
            </div>
          </div>

          {/* Right: Search, Latest News & User Profile */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            <a
              href="#latest-news"
              className="hidden sm:flex items-center space-x-1 text-xs font-semibold text-stone-700 hover:text-red-700 transition px-2.5 py-1.5 rounded-md border border-stone-200 hover:border-stone-300"
            >
              <Clock className="w-3.5 h-3.5 text-red-700" />
              <span>Mới nhất</span>
            </a>

            <a
              href="#international"
              className="hidden md:flex items-center space-x-1 text-xs font-semibold text-stone-700 hover:text-red-700 transition px-2.5 py-1.5 rounded-md border border-stone-200 hover:border-stone-300"
            >
              <Globe className="w-3.5 h-3.5 text-stone-600" />
              <span>International</span>
            </a>

            {/* Search Input Box */}
            <div className="relative hidden md:block">
              <input
                type="text"
                placeholder="Tìm kiếm bài viết..."
                className="w-48 lg:w-60 bg-stone-100 text-xs text-stone-700 rounded-full pl-3.5 pr-8 py-1.5 focus:outline-hidden focus:ring-1 focus:ring-red-700 focus:bg-white transition"
              />
              <Search className="w-4 h-4 text-stone-400 absolute right-2.5 top-1.5 pointer-events-none" />
            </div>

            <button
              aria-label="Đăng nhập"
              className="flex items-center space-x-1.5 text-xs font-semibold text-stone-700 hover:text-red-700 px-3 py-1.5 rounded-full bg-stone-100 hover:bg-stone-200 transition"
            >
              <User className="w-3.5 h-3.5 text-stone-600" />
              <span className="hidden sm:inline">Đăng nhập</span>
            </button>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-1.5 rounded-md text-stone-700 hover:bg-stone-100"
              aria-label="Mở menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Main VnExpress Horizontal Categories Bar (PC / Desktop) */}
      <nav className="bg-white border-t border-stone-200 hidden lg:block overflow-x-auto scrollbar-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ul
            className="flex items-center justify-between space-x-1 py-0 whitespace-nowrap"
            style={{ font: '400 15px Arial, sans-serif' }}
          >
            {VNEXPRESS_HEADER_CATEGORIES.map((cat) => {
              const isDuLich = cat.id === 'du-lich';
              return (
                <li key={cat.id} className="inline-flex">
                  <a
                    href={cat.href}
                    className={`py-2.5 px-2 transition border-b-2 ${
                      isDuLich
                        ? 'text-red-700 border-red-700 font-bold bg-stone-50/60'
                        : 'text-stone-600 border-transparent hover:text-red-700'
                    }`}
                  >
                    {cat.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-stone-200 py-3 px-4 shadow-lg max-h-[80vh] overflow-y-auto">
          <div className="mb-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Tìm kiếm bài báo..."
                className="w-full bg-stone-100 text-sm text-stone-700 rounded-lg pl-4 pr-10 py-2 focus:outline-hidden focus:ring-1 focus:ring-red-700"
              />
              <Search className="w-4 h-4 text-stone-400 absolute right-3 top-3 pointer-events-none" />
            </div>
          </div>
          <div className="text-xs text-stone-500 mb-3 font-medium capitalize">{currentDate}</div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {VNEXPRESS_HEADER_CATEGORIES.map((cat) => {
              const isDuLich = cat.id === 'du-lich';
              return (
                <a
                  key={cat.id}
                  href={cat.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded-md text-sm font-semibold flex items-center justify-between ${
                    isDuLich
                      ? 'bg-red-700 text-white'
                      : 'bg-stone-50 text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  <span>{cat.label}</span>
                  {isDuLich && <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded-sm">Đang xem</span>}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
