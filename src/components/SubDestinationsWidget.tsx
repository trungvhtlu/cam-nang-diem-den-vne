import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Camera, MessageSquare } from 'lucide-react';
import { SubDestinationItem } from '../types';

interface SubDestinationsWidgetProps {
  title?: string;
  items: SubDestinationItem[];
  onSelectItem?: (itemId: string) => void;
}

export const SubDestinationsWidget: React.FC<SubDestinationsWidgetProps> = ({
  title = 'Gợi ý điểm đến du lịch nổi bật',
  items,
  onSelectItem
}) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Detect screen size to determine items per page (4 on desktop, 2 on mobile)
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const itemsPerPage = isMobile ? 2 : 4;
  const totalPages = Math.ceil(items.length / itemsPerPage);

  // Ensure current page doesn't exceed total pages on window resize
  useEffect(() => {
    if (currentPage >= totalPages && totalPages > 0) {
      setCurrentPage(totalPages - 1);
    }
  }, [itemsPerPage, totalPages, currentPage]);

  const handlePrev = () => {
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : totalPages - 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => (prev < totalPages - 1 ? prev + 1 : 0));
  };

  if (!items || items.length === 0) return null;

  // Calculate slice of items to show for current page
  const startIndex = currentPage * itemsPerPage;
  const visibleItems = items.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="my-8 pt-3 pb-4 border-t border-b border-stone-200/90 font-sans">
      {/* Header Row with Red Dot, Title & Prev/Next Carousel Navigation Buttons */}
      <div className="flex items-center justify-between mb-3.5">
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-700 shrink-0"></span>
          <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-red-700">
            {title}
          </h4>
        </div>

        {/* Carousel Navigation Buttons */}
        {totalPages > 1 && (
          <div className="flex items-center space-x-1">
            <button
              onClick={handlePrev}
              type="button"
              className="p-1 rounded-full border border-stone-300 bg-white text-stone-700 hover:text-red-700 hover:border-red-600 transition-colors shadow-2xs active:scale-95 cursor-pointer"
              title="Trang trước"
              aria-label="Trang trước"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-[11px] text-stone-500 px-1 font-medium select-none">
              {currentPage + 1}/{totalPages}
            </span>
            <button
              onClick={handleNext}
              type="button"
              className="p-1 rounded-full border border-stone-300 bg-white text-stone-700 hover:text-red-700 hover:border-red-600 transition-colors shadow-2xs active:scale-95 cursor-pointer"
              title="Trang tiếp"
              aria-label="Trang tiếp"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Grid of Sub-destination Items (2 items on mobile, 4 items on PC) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4 transition-all duration-300">
        {visibleItems.map((item) => (
          <a
            key={item.id}
            href={item.url || '#'}
            onClick={(e) => {
              if (onSelectItem) {
                e.preventDefault();
                onSelectItem(item.id);
              }
            }}
            className="group flex flex-col space-y-2 cursor-pointer"
          >
            {/* Image Thumbnail with Optional Camera Icon Badge */}
            <div className="relative w-full aspect-[16/10] bg-stone-100 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
              {item.hasCameraIcon && (
                <div className="absolute bottom-1.5 left-1.5 bg-black/70 backdrop-blur-xs text-white p-1 rounded-xs flex items-center justify-center">
                  <Camera className="w-3.5 h-3.5 text-white fill-white/20" />
                </div>
              )}
            </div>

            {/* Headline Title & Comments */}
            <div className="flex-1">
              <h5
                className="text-stone-900 group-hover:text-red-700 font-bold text-sm sm:text-[15px] leading-snug transition-colors"
                style={{ fontFamily: "'Merriweather', Georgia, serif" }}
              >
                {item.title}
                {item.commentsCount !== undefined && (
                  <span className="inline-flex items-center space-x-1 text-xs font-normal text-stone-500 ml-1.5 whitespace-nowrap">
                    <MessageSquare className="w-3.5 h-3.5 text-stone-400 fill-stone-300 inline" />
                    <span>{item.commentsCount}</span>
                  </span>
                )}
              </h5>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};
