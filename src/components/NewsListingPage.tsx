import React, { useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, MapPin, ArrowLeft } from 'lucide-react';
import { VUNG_TAU_NEWS_LIST, VungTauNewsItem } from '../data/vungTauNewsData';
import { TP_HCM_NEWS_LIST, TpHcmNewsItem } from '../data/tpHcmNewsData';

interface NewsListingPageProps {
  location: 'vung-tau' | 'tp-hcm';
  onChangeLocation?: (loc: 'vung-tau' | 'tp-hcm') => void;
  onSelectVungTauNews?: (item: VungTauNewsItem) => void;
  onSelectTpHcmNews?: (item: TpHcmNewsItem) => void;
  onNavigateBack?: () => void;
}

export const NewsListingPage: React.FC<NewsListingPageProps> = ({
  location,
  onChangeLocation,
  onSelectVungTauNews,
  onSelectTpHcmNews,
  onNavigateBack
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  const currentList = location === 'vung-tau' ? VUNG_TAU_NEWS_LIST : TP_HCM_NEWS_LIST;
  const locationTitle = location === 'vung-tau' ? 'Vũng Tàu' : 'TP HCM';
  const categoryHeader = `Tin tức Du lịch ${locationTitle}`;

  const totalPages = Math.ceil(currentList.length / ITEMS_PER_PAGE);
  const paginatedItems = currentList.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleItemClick = (item: VungTauNewsItem | TpHcmNewsItem) => {
    if (location === 'vung-tau' && onSelectVungTauNews) {
      onSelectVungTauNews(item as VungTauNewsItem);
    } else if (location === 'tp-hcm' && onSelectTpHcmNews) {
      onSelectTpHcmNews(item as TpHcmNewsItem);
    }
  };

  const handleLocationSwitch = (newLoc: 'vung-tau' | 'tp-hcm') => {
    if (newLoc !== location) {
      setCurrentPage(1);
      if (onChangeLocation) {
        onChangeLocation(newLoc);
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 font-sans">
      {/* Top Breadcrumb & Destination Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-stone-200">
        <div className="flex items-center space-x-2 text-xs sm:text-sm">
          {onNavigateBack && (
            <button
              onClick={onNavigateBack}
              className="flex items-center space-x-1 text-stone-500 hover:text-red-700 transition cursor-pointer pr-2 border-r border-stone-300"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Quay lại</span>
            </button>
          )}
          <span className="text-stone-400">Chuyên mục:</span>
          <span className="font-bold text-red-700">Tin tức Du lịch</span>
        </div>

        {/* Quick Switcher between Vung Tau and TP HCM */}
        <div className="flex items-center space-x-1.5 bg-stone-100 p-1 rounded-lg border border-stone-200 text-xs">
          <button
            onClick={() => handleLocationSwitch('vung-tau')}
            className={`px-3 py-1.5 rounded-md font-bold transition cursor-pointer ${
              location === 'vung-tau'
                ? 'bg-red-700 text-white shadow-xs'
                : 'text-stone-700 hover:text-stone-900'
            }`}
          >
            Tin Vũng Tàu ({VUNG_TAU_NEWS_LIST.length})
          </button>
          <button
            onClick={() => handleLocationSwitch('tp-hcm')}
            className={`px-3 py-1.5 rounded-md font-bold transition cursor-pointer ${
              location === 'tp-hcm'
                ? 'bg-red-700 text-white shadow-xs'
                : 'text-stone-700 hover:text-stone-900'
            }`}
          >
            Tin TP HCM ({TP_HCM_NEWS_LIST.length})
          </button>
        </div>
      </div>

      {/* Category Header */}
      <div className="mb-6">
        <div className="inline-block relative pb-2 border-b-2 border-red-700">
          <h1 
            className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight"
            style={{ fontFamily: "'Merriweather', serif" }}
          >
            {categoryHeader}
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-stone-500 mt-1 font-medium">
          Cập nhật thông tin điểm đến, trải nghiệm văn hóa, ẩm thực và cẩm nang du lịch mới nhất
        </p>
      </div>

      {/* Listing container */}
      <div className="divide-y divide-stone-200">
        {paginatedItems.map((item) => (
          <article
            key={item.id}
            onClick={() => handleItemClick(item)}
            className="group py-5 first:pt-2 flex flex-col sm:flex-row gap-4 sm:gap-6 items-start cursor-pointer hover:bg-stone-50/50 transition-colors rounded-lg px-2 -mx-2"
          >
            {/* Left Column: Image Thumb with camera icon */}
            <div className="w-full sm:w-72 aspect-16/10 shrink-0 overflow-hidden bg-stone-100 relative rounded-sm">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute bottom-2 left-2 bg-black/60 text-white p-1 rounded-sm backdrop-blur-xs">
                <Camera className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Right Column: Title and Summary only */}
            <div className="flex-1 flex flex-col justify-start min-w-0">
              <h2
                className="text-lg sm:text-xl font-bold text-stone-900 group-hover:text-red-700 transition-colors leading-snug mb-2 line-clamp-2"
                style={{ fontFamily: "'Merriweather', serif" }}
              >
                {item.title}
              </h2>

              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans line-clamp-3">
                {item.summary}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="mt-8 pt-6 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-stone-500 font-medium">
            Trang <span className="font-bold text-stone-900">{currentPage}</span> / <span className="font-bold text-stone-900">{totalPages}</span> (Tổng số {currentList.length} tin bài)
          </div>

          <div className="flex items-center space-x-1 sm:space-x-2">
            <button
              onClick={() => {
                if (currentPage > 1) {
                  setCurrentPage(currentPage - 1);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              disabled={currentPage === 1}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                currentPage === 1
                  ? 'text-stone-300 bg-stone-100 cursor-not-allowed'
                  : 'text-stone-700 bg-stone-100 hover:bg-stone-200'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Trang trước</span>
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                onClick={() => {
                  setCurrentPage(pageNum);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`w-8 h-8 rounded-lg text-xs font-bold transition cursor-pointer flex items-center justify-center ${
                  currentPage === pageNum
                    ? 'bg-red-700 text-white shadow-xs'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                {pageNum}
              </button>
            ))}

            <button
              onClick={() => {
                if (currentPage < totalPages) {
                  setCurrentPage(currentPage + 1);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              disabled={currentPage === totalPages}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                currentPage === totalPages
                  ? 'text-stone-300 bg-stone-100 cursor-not-allowed'
                  : 'text-stone-700 bg-stone-100 hover:bg-stone-200'
              }`}
            >
              <span className="hidden sm:inline">Trang sau</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
