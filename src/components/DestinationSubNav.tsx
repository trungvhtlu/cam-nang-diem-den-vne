import React from 'react';
import { ChevronRight, MapPin, Newspaper } from 'lucide-react';
import { DestinationHierarchy } from '../types';

interface DestinationSubNavProps {
  hierarchy: DestinationHierarchy;
  currentView?: 'article' | 'vung-tau-guide' | 'tp-hcm-guide' | 'news-listing' | 'tuy-hoa-guide' | 'dak-lak-guide';
  activeTab?: string;
  activeLocation?: 'vung-tau' | 'tp-hcm';
  onSelectTab?: (tabId: string) => void;
  onNavigateToVungTauGuide?: () => void;
  onNavigateToTpHcmGuide?: () => void;
  onNavigateToArticle?: () => void;
  onNavigateToNews?: (loc: 'vung-tau' | 'tp-hcm') => void;
  onSelectLocation?: (loc: 'vung-tau' | 'tp-hcm') => void;
}

export const NAV_TABS = [
  { id: 'vui-choi', label: 'Vui chơi' },
  { id: 'luu-tru', label: 'Lưu trú' },
  { id: 'am-thuc', label: 'Ẩm thực' },
  { id: 'tin-tuc', label: 'Tin tức' }
];

export const DestinationSubNav: React.FC<DestinationSubNavProps> = ({
  hierarchy,
  currentView = 'article',
  activeTab = '',
  activeLocation = 'vung-tau',
  onSelectTab,
  onNavigateToVungTauGuide,
  onNavigateToTpHcmGuide,
  onNavigateToArticle,
  onNavigateToNews,
  onSelectLocation,
}) => {
  const handleTabClick = (tabId: string) => {
    if (tabId === 'tin-tuc') {
      if (onNavigateToNews) {
        onNavigateToNews(activeLocation);
      }
      return;
    }
    if (onSelectTab) {
      onSelectTab(tabId);
    } else if (activeLocation === 'tp-hcm' && onNavigateToTpHcmGuide) {
      onNavigateToTpHcmGuide();
    } else if (onNavigateToVungTauGuide) {
      onNavigateToVungTauGuide();
    }
  };

  const handleVungTauClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onSelectLocation) {
      onSelectLocation('vung-tau');
    }
    if (currentView === 'news-listing') {
      if (onNavigateToNews) onNavigateToNews('vung-tau');
    } else {
      if (onNavigateToVungTauGuide) {
        onNavigateToVungTauGuide();
      } else if (onSelectTab) {
        onSelectTab('');
      }
    }
  };

  const handleProvinceClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onSelectLocation) {
      onSelectLocation('tp-hcm');
    }
    if (currentView === 'news-listing') {
      if (onNavigateToNews) onNavigateToNews('tp-hcm');
    } else {
      if (onNavigateToTpHcmGuide) {
        onNavigateToTpHcmGuide();
      } else if (onNavigateToArticle) {
        onNavigateToArticle();
      }
    }
  };

  const isVungTauActive = activeLocation === 'vung-tau';
  const isTpHcmActive = activeLocation === 'tp-hcm';

  return (
    <div 
      id="destination-sticky-subnav"
      className="w-full bg-[#F2F0E8] border-b border-stone-300 shadow-xs sticky top-0 z-50 backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Single Row: TP HCM > Vũng Tàu | Vui chơi • Lưu trú • Ẩm thực • Tin tức */}
        <div className="py-2.5 flex items-center space-x-2.5 overflow-x-auto scrollbar-none whitespace-nowrap text-xs sm:text-sm">
          {/* 1. Tỉnh/Thành: TP HCM */}
          <button
            onClick={handleProvinceClick}
            className={`font-black tracking-tight shrink-0 transition cursor-pointer px-2.5 py-1 rounded-md text-sm ${
              isTpHcmActive
                ? 'text-red-700 bg-red-50/90 border border-red-200 shadow-xs'
                : 'text-stone-900 hover:text-red-700 hover:bg-stone-200/50'
            }`}
            title="Đến Trang chủ Du lịch TP HCM"
          >
            {hierarchy.province.name || 'TP HCM'}
          </button>

          {/* 2. Khu vực con: Chỉ hiển thị khi đang ở Vũng Tàu (ẩn khi ở TP HCM) */}
          {isVungTauActive && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              <button
                onClick={handleVungTauClick}
                className="font-black tracking-tight shrink-0 inline-flex items-center space-x-1.5 transition cursor-pointer px-3 py-1 rounded-md text-sm text-red-700 bg-red-50 border border-red-200 shadow-xs ring-1 ring-red-100"
                title="Đến Trang Du lịch Vũng Tàu"
              >
                <MapPin className="w-3.5 h-3.5 text-red-700 shrink-0" />
                <span>Vũng Tàu</span>
              </button>
            </>
          )}

          <span className="text-stone-300 shrink-0 mx-1 font-light text-base">|</span>

          {/* 3 -> Sub-categories: Vui chơi • Lưu trú • Ẩm thực • Tin tức */}
          <div className="flex items-center space-x-2 shrink-0">
            {NAV_TABS.map((tab) => {
              const isTabActive = 
                (tab.id === 'tin-tuc' && currentView === 'news-listing') ||
                ((currentView === 'vung-tau-guide' || currentView === 'tp-hcm-guide') && activeTab === tab.id);

              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`px-3.5 py-1 rounded-full text-xs font-bold transition flex items-center space-x-1.5 shrink-0 cursor-pointer ${
                    isTabActive
                      ? 'bg-red-700 text-white shadow-xs'
                      : 'bg-white text-stone-700 hover:bg-stone-50 border border-stone-200 hover:border-red-700 hover:text-red-700'
                  }`}
                >
                  {tab.id === 'tin-tuc' && <Newspaper className="w-3.5 h-3.5" />}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
