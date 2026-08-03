import React from 'react';
import { ChevronRight, MapPin } from 'lucide-react';
import { DestinationHierarchy } from '../types';

interface DestinationSubNavProps {
  hierarchy: DestinationHierarchy;
  currentView?: 'article' | 'tuy-hoa-guide';
  activeTab?: string;
  onSelectTab?: (tabId: string) => void;
  onNavigateToTuyHoaGuide?: () => void;
  onNavigateToArticle?: () => void;
}

export const NAV_TABS = [
  { id: 'cam-nang', label: 'Cẩm nang' },
  { id: 'vui-choi', label: 'Vui chơi' },
  { id: 'luu-tru', label: 'Lưu trú' },
  { id: 'am-thuc', label: 'Ẩm thực' },
  { id: 'check-in', label: 'Check-in' },
  { id: 'lich-trinh-24h', label: 'Lịch trình 24h' },
  { id: 'tour-trai-nghiem', label: 'Tour & Trải nghiệm' }
];

export const DestinationSubNav: React.FC<DestinationSubNavProps> = ({
  hierarchy,
  currentView = 'article',
  activeTab = 'cam-nang',
  onSelectTab,
  onNavigateToTuyHoaGuide,
  onNavigateToArticle,
}) => {
  const handleTabClick = (tabId: string) => {
    if (onSelectTab) {
      onSelectTab(tabId);
    } else {
      if (tabId === 'cam-nang' && onNavigateToTuyHoaGuide) {
        onNavigateToTuyHoaGuide();
      } else if (tabId === 'vui-choi' && onNavigateToArticle) {
        onNavigateToArticle();
      }
    }
  };

  const handleTuyHoaClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onSelectTab) {
      onSelectTab('cam-nang');
    } else if (onNavigateToTuyHoaGuide) {
      onNavigateToTuyHoaGuide();
    }
  };

  const handleProvinceClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigateToArticle) {
      onNavigateToArticle();
    }
  };

  return (
    <section 
      aria-label="Hệ thống menu Điểm đến và Thư mục con"
      className="w-full bg-[#F2F0E8] border-b border-stone-200 shadow-md sticky top-0 z-40 transition-all"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Single Row: Đăk Lăk > Tuy Hoà | Cẩm nang (mặc định) • Vui chơi • Lưu trú • Ẩm thực • Check-in • Lịch trình 24h • Tour & Trải nghiệm */}
        <div className="py-2 flex items-center space-x-2 overflow-x-auto scrollbar-none whitespace-nowrap text-xs sm:text-sm">
          {/* 1. Tỉnh/Thành: Đăk Lăk */}
          <button
            onClick={handleProvinceClick}
            className={`font-extrabold shrink-0 transition cursor-pointer ${
              currentView === 'article' ? 'text-red-700' : 'text-stone-900 hover:text-red-700'
            }`}
            title="Xem bài viết gốc Đắk Lắk"
          >
            {hierarchy.province.name}
          </button>

          <ChevronRight className="w-3.5 h-3.5 text-stone-400 shrink-0" />

          {/* 2. Khu vực: Tuy Hoà */}
          <button
            onClick={handleTuyHoaClick}
            className={`font-extrabold shrink-0 inline-flex items-center space-x-1 transition cursor-pointer px-1.5 py-0.5 rounded ${
              currentView === 'tuy-hoa-guide'
                ? 'text-red-700 bg-red-50 border border-red-200'
                : 'text-stone-900 hover:text-red-700'
            }`}
            title="Đến Trang Du lịch Tuy Hoà"
          >
            <MapPin className="w-3.5 h-3.5 text-red-700 shrink-0" />
            <span>{hierarchy.region.name}</span>
          </button>

          <span className="text-stone-300 shrink-0 mx-1 font-light">|</span>

          {/* 3 -> 9. Sub-categories: Cẩm nang (Mặc định active) • Vui chơi • Lưu trú • Ẩm thực • Check-in • Lịch trình 24h • Tour & Trải nghiệm */}
          <div className="flex items-center space-x-1.5 shrink-0">
            {NAV_TABS.map((tab) => {
              const isTabActive = currentView === 'tuy-hoa-guide' && activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition flex items-center space-x-1 shrink-0 cursor-pointer ${
                    isTabActive
                      ? 'bg-red-700 text-white shadow-xs'
                      : 'bg-white/80 text-stone-700 hover:bg-white border border-stone-200 hover:border-red-700 hover:text-red-700'
                  }`}
                >
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};


