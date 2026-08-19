import React, { useState } from 'react';
import { 
  MapPin, 
  Clock, 
  Tag, 
  ArrowRight, 
  Sparkles,
  Info,
  Compass,
  Newspaper,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  User
} from 'lucide-react';
import { SubCategoryData, SubCategoryItem, VUNG_TAU_FAMOUS_DESTINATIONS_8 } from '../data/vungTauCategoriesData';
import { TP_HCM_FAMOUS_DESTINATIONS_8 } from '../data/tpHcmCategoriesData';
import { VUNG_TAU_NEWS_LIST, VungTauNewsItem } from '../data/vungTauNewsData';
import { TP_HCM_NEWS_LIST, TpHcmNewsItem } from '../data/tpHcmNewsData';

interface SubCategoryListingPageProps {
  categoryData: SubCategoryData;
  destinationName?: string;
  onSelectSubItem?: (item: SubCategoryItem) => void;
  onNavigateToGuidePage?: () => void;
  onNavigateToNews?: (location?: 'vung-tau' | 'tp-hcm') => void;
  onSelectVungTauNews?: (item: VungTauNewsItem) => void;
  onSelectTpHcmNews?: (item: TpHcmNewsItem) => void;
}

export const SubCategoryListingPage: React.FC<SubCategoryListingPageProps> = ({
  categoryData,
  destinationName = 'TP HCM',
  onSelectSubItem,
  onNavigateToGuidePage,
  onNavigateToNews,
  onSelectVungTauNews,
  onSelectTpHcmNews
}) => {
  const isVungTau = destinationName === 'Vũng Tàu' || categoryData.id.includes('vung-tau');
  const isVuiChoi = categoryData.id === 'vui-choi';
  
  // Destination spots: 8 items for Vui Choi (Vung Tau or TP HCM)
  let displayItems: SubCategoryItem[];
  if (isVuiChoi) {
    if (isVungTau) {
      displayItems = VUNG_TAU_FAMOUS_DESTINATIONS_8.slice(0, 8);
    } else {
      displayItems = TP_HCM_FAMOUS_DESTINATIONS_8.slice(0, 8);
    }
  } else {
    displayItems = categoryData.items;
  }

  // News list: max 10 news items
  const allNewsList = isVungTau ? VUNG_TAU_NEWS_LIST : TP_HCM_NEWS_LIST;
  const max10News = allNewsList.slice(0, 10);

  // Pagination for news (5 items per page => 2 pages for 10 items)
  const itemsPerPage = 5;
  const [currentPage, setCurrentPage] = useState<number>(1);
  const totalPages = Math.ceil(max10News.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentNewsItems = max10News.slice(startIndex, startIndex + itemsPerPage);

  const handleNewsHeaderClick = () => {
    if (onNavigateToNews) {
      onNavigateToNews(isVungTau ? 'vung-tau' : 'tp-hcm');
    }
  };

  const handleNewsItemClick = (newsItem: VungTauNewsItem | TpHcmNewsItem) => {
    if (isVungTau && onSelectVungTauNews) {
      onSelectVungTauNews(newsItem as VungTauNewsItem);
    } else if (!isVungTau && onSelectTpHcmNews) {
      onSelectTpHcmNews(newsItem as TpHcmNewsItem);
    } else if (onSelectSubItem) {
      onSelectSubItem({
        id: newsItem.id,
        title: newsItem.title,
        image: newsItem.image,
        summary: newsItem.summary,
        categoryTag: newsItem.category,
        readTime: newsItem.readTime
      });
    }
  };

  // Section title logic:
  // In Vui Choi: "Các điểm đến TP HCM" or "Các điểm đến Vũng Tàu"
  const getSectionTitle = () => {
    if (isVuiChoi) {
      return isVungTau ? 'Các điểm đến Vũng Tàu' : 'Các điểm đến TP HCM';
    }
    return `Danh sách địa điểm & Bài viết chi tiết (${displayItems.length})`;
  };

  const getSectionSubtitle = () => {
    if (isVuiChoi) {
      return isVungTau 
        ? 'Top 8 địa điểm vui chơi, tham quan biểu tượng và danh thắng nổi tiếng nhất Vũng Tàu'
        : 'Top 8 địa điểm vui chơi, di tích lịch sử và danh thắng nổi tiếng nhất TP HCM';
    }
    return undefined;
  };

  return (
    <div className="w-full text-stone-900 leading-relaxed font-sans bg-[#FDFCF8]">
      {/* 1. RICH OVERVIEW SECTION (VNEXPRESS EDITORIAL STYLE) */}
      <section className="bg-[#FDFCF8] border-b border-stone-200/80 py-6 sm:py-10 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Header Title & Breadcrumb */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2 border-b border-stone-200/80 pb-3 text-xs text-stone-500 font-sans">
              <span className="font-bold text-red-700 uppercase tracking-wider">
                {categoryData.title}
              </span>
              <span>•</span>
              <span className="font-medium text-stone-600">Du lịch {destinationName}</span>
            </div>

            <h1 
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#111111] leading-tight pt-1"
              style={{ fontFamily: "'Merriweather', Georgia, serif" }}
            >
              {categoryData.overviewTitle}
            </h1>
          </div>

          {/* EDITORIAL NARRATIVE FLOW */}
          <div className="space-y-6 text-[#222222]" style={{ font: '400 18px/1.7 Arial, sans-serif' }}>
            {/* Paragraph 1 */}
            {categoryData.overviewParagraphs && categoryData.overviewParagraphs.length > 0 ? (
              <p className="text-[17px] sm:text-[18px] leading-[1.7] text-justify text-[#222222]">
                {categoryData.overviewParagraphs[0]}
              </p>
            ) : (
              <p className="text-[17px] sm:text-[18px] leading-[1.7] text-justify text-[#222222]">
                {categoryData.overviewText}
              </p>
            )}

            {/* Main Illustration Photo */}
            {categoryData.overviewCoverImage && (
              <figure className="my-6">
                <div className="overflow-hidden bg-stone-100 border border-stone-200/80 rounded-xl">
                  <img
                    src={categoryData.overviewCoverImage}
                    alt={categoryData.overviewTitle}
                    className="w-full h-auto object-cover max-h-[540px]"
                    loading="lazy"
                  />
                </div>
                <figcaption 
                  className="mt-2.5 text-sm sm:text-[15px] text-[#555555] leading-relaxed font-sans text-left"
                  style={{ font: '400 15px/1.5 Arial, sans-serif' }}
                >
                  {(() => {
                    const cap = categoryData.overviewCoverCaption || `${categoryData.overviewTitle}. Ảnh: VnExpress`;
                    if (cap.includes('Ảnh:')) {
                      const [text, credit] = cap.split('Ảnh:');
                      return (
                        <span>
                          {text.trim()} Ảnh: <span className="italic">{credit.trim()}</span>
                        </span>
                      );
                    }
                    return cap;
                  })()}
                </figcaption>
              </figure>
            )}

            {/* Subsequent Paragraphs */}
            {categoryData.overviewParagraphs && categoryData.overviewParagraphs.length > 1 && (
              <div className="space-y-5">
                {categoryData.overviewParagraphs.slice(1).map((para, index) => (
                  <p 
                    key={index} 
                    className="text-[17px] sm:text-[18px] leading-[1.7] text-justify text-[#222222]"
                  >
                    {para}
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* SECTION: WHY VISIT */}
          {categoryData.whyVisitPoints && categoryData.whyVisitPoints.length > 0 && (
            <div className="pt-6 border-t border-stone-200/80 space-y-8">
              <h2 
                className="text-xl sm:text-2xl font-bold text-[#111111] pb-2 border-b border-red-700/80 inline-block"
                style={{ fontFamily: "'Merriweather', Georgia, serif" }}
              >
                Vì sao nên trải nghiệm {categoryData.title} tại {destinationName}?
              </h2>

              <div className="space-y-8">
                {categoryData.whyVisitPoints.map((point, idx) => (
                  <div key={idx} className="space-y-4">
                    <h3 
                      className="text-lg sm:text-xl font-bold text-[#111111] flex items-center space-x-2"
                      style={{ fontFamily: "'Merriweather', Georgia, serif" }}
                    >
                      <span className="text-red-700">{idx + 1}.</span>
                      <span>{point.title}</span>
                    </h3>
                    
                    <p 
                      className="text-[17px] sm:text-[18px] leading-[1.7] text-justify text-[#222222]"
                      style={{ font: '400 18px/1.7 Arial, sans-serif' }}
                    >
                      {point.description}
                    </p>

                    {point.image && (
                      <figure className="my-5">
                        <div className="w-full overflow-hidden bg-stone-100 border border-stone-200/80 rounded-xl">
                          <img
                            src={point.image}
                            alt={point.title}
                            className="w-full h-auto object-cover max-h-[500px]"
                            loading="lazy"
                          />
                        </div>
                        {point.imageCaption && (
                          <figcaption 
                            className="mt-2.5 text-sm sm:text-[15px] text-[#555555] leading-relaxed font-sans text-left"
                            style={{ font: '400 15px/1.5 Arial, sans-serif' }}
                          >
                            {(() => {
                              const cap = point.imageCaption;
                              if (cap.includes('Ảnh:')) {
                                const [text, credit] = cap.split('Ảnh:');
                                return (
                                  <span>
                                    {text.trim()} Ảnh: <span className="italic">{credit.trim()}</span>
                                  </span>
                                );
                              }
                              return cap;
                            })()}
                          </figcaption>
                        )}
                      </figure>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION: AUDIENCE GUIDE */}
          {categoryData.audienceGuide && categoryData.audienceGuide.length > 0 && (
            <div className="pt-6 border-t border-stone-200/80 space-y-8">
              <h2 
                className="text-xl sm:text-2xl font-bold text-[#111111] pb-2 border-b border-red-700/80 inline-block"
                style={{ fontFamily: "'Merriweather', Georgia, serif" }}
              >
                Phù hợp với từng đối tượng du khách như thế nào?
              </h2>

              <div className="space-y-8">
                {categoryData.audienceGuide.map((aud, idx) => (
                  <div key={idx} className="space-y-4">
                    <h3 
                      className="text-lg sm:text-xl font-bold text-[#111111]"
                      style={{ fontFamily: "'Merriweather', Georgia, serif" }}
                    >
                      Dành cho {aud.target}
                    </h3>

                    <p 
                      className="text-[17px] sm:text-[18px] leading-[1.7] text-justify text-[#222222]"
                      style={{ font: '400 18px/1.7 Arial, sans-serif' }}
                    >
                      {aud.recommendation}
                    </p>

                    <div className="bg-[#F5F3EB] border-l-4 border-red-700 p-4 text-sm sm:text-base text-stone-800 rounded-r-xl">
                      <span className="font-bold text-red-800">Gợi ý điểm đến tiêu biểu: </span>
                      <span>{aud.suitableDestinations}</span>
                    </div>

                    {aud.image && (
                      <figure className="my-5">
                        <div className="w-full overflow-hidden bg-stone-100 border border-stone-200/80 rounded-xl">
                          <img
                            src={aud.image}
                            alt={aud.target}
                            className="w-full h-auto object-cover max-h-[500px]"
                            loading="lazy"
                          />
                        </div>
                        {aud.imageCaption && (
                          <figcaption 
                            className="mt-2.5 text-sm sm:text-[15px] text-[#555555] leading-relaxed font-sans text-left"
                            style={{ font: '400 15px/1.5 Arial, sans-serif' }}
                          >
                            {(() => {
                              const cap = aud.imageCaption;
                              if (cap.includes('Ảnh:')) {
                                const [text, credit] = cap.split('Ảnh:');
                                return (
                                  <span>
                                    {text.trim()} Ảnh: <span className="italic">{credit.trim()}</span>
                                  </span>
                                );
                              }
                              return cap;
                            })()}
                          </figcaption>
                        )}
                      </figure>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </section>

      {/* 2. BLOCK: CÁC ĐIỂM ĐẾN (TP HCM / VŨNG TÀU - TỐI ĐA 8 ITEM NỔI TIẾNG NHẤT) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-300">
          <div className="flex items-center space-x-2.5">
            <Compass className="w-6 h-6 text-red-700 shrink-0" />
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
                {getSectionTitle()}
              </h2>
              {getSectionSubtitle() && (
                <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
                  {getSectionSubtitle()}
                </p>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold bg-red-50 text-red-800 border border-red-200 px-3 py-1 rounded-full">
              {displayItems.length} điểm đến nổi bật
            </span>
          </div>
        </div>

        {/* Grid of up to 8 items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {displayItems.map((item, idx) => (
            <article 
              key={item.id}
              onClick={() => {
                if (onSelectSubItem) {
                  onSelectSubItem(item);
                }
              }}
              className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col group cursor-pointer hover:border-red-300"
            >
              {/* Item Thumbnail */}
              <div className="relative w-full h-44 overflow-hidden bg-stone-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-2.5 left-2.5 bg-red-700 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                  {item.categoryTag}
                </span>
                <span className="absolute bottom-2.5 right-2.5 bg-black/60 backdrop-blur-xs text-white text-[10px] font-medium px-2 py-0.5 rounded-md flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>{item.readTime}</span>
                </span>
              </div>

              {/* Item Content */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-stone-500">
                    <span className="font-bold text-red-700">#{idx + 1} Điểm đến</span>
                    {item.price && (
                      <span className="font-semibold text-stone-600 bg-stone-100 text-[10px] px-1.5 py-0.5 rounded">
                        {item.price}
                      </span>
                    )}
                  </div>

                  <h3 className="font-bold text-stone-900 text-base group-hover:text-red-700 transition-colors leading-snug line-clamp-2">
                    {item.title}
                  </h3>

                  {item.location && (
                    <p className="text-xs text-stone-500 flex items-center space-x-1">
                      <MapPin className="w-3 h-3 text-red-600 shrink-0" />
                      <span className="truncate">{item.location}</span>
                    </p>
                  )}

                  <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                {/* Action button */}
                <div className="pt-2 border-t border-stone-100">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onSelectSubItem) {
                        onSelectSubItem(item);
                      }
                    }}
                    className="w-full inline-flex items-center justify-center space-x-1.5 py-2 px-3 bg-stone-50 group-hover:bg-red-700 text-stone-800 group-hover:text-white font-bold text-xs rounded-xl border border-stone-200 group-hover:border-red-700 transition cursor-pointer"
                  >
                    <span>Xem bài chi tiết</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. BLOCK: TIN TỨC DU LỊCH (TỐI ĐA 10 TIN, CÓ PHÂN TRANG) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-14 space-y-6 border-t border-stone-200">
        {/* Clickable Header: Navigates to News Page */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-300">
          <button 
            onClick={handleNewsHeaderClick}
            className="flex items-center space-x-2.5 text-left group cursor-pointer transition-colors"
            title={`Xem tất cả tin tức du lịch ${destinationName}`}
          >
            <Newspaper className="w-6 h-6 text-red-700 shrink-0 group-hover:scale-110 transition-transform" />
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-stone-900 group-hover:text-red-700 tracking-tight transition-colors flex items-center space-x-2">
                <span>Tin tức du lịch {destinationName}</span>
                <ArrowRight className="w-5 h-5 text-red-700 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
                Cập nhật cẩm nang, sự kiện, ẩm thực và trải nghiệm mới nhất
              </p>
            </div>
          </button>

          <button
            onClick={handleNewsHeaderClick}
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-red-700 hover:text-red-800 bg-red-50 hover:bg-red-100 px-3.5 py-1.5 rounded-full border border-red-200 transition cursor-pointer"
          >
            <span>Trang Tin tức</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* News Items List */}
        <div className="space-y-4">
          {currentNewsItems.map((news) => (
            <article
              key={news.id}
              onClick={() => handleNewsItemClick(news)}
              className="bg-white border border-stone-200 hover:border-red-300 rounded-2xl p-4 sm:p-5 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col sm:flex-row gap-4 sm:gap-6 cursor-pointer group"
            >
              {/* Thumbnail */}
              <div className="w-full sm:w-56 lg:w-64 h-44 sm:h-36 shrink-0 rounded-xl overflow-hidden bg-stone-100 relative">
                <img
                  src={news.image}
                  alt={news.title}
                  className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-2.5 left-2.5 bg-red-700 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                  {news.category}
                </span>
              </div>

              {/* Info & Content */}
              <div className="flex-1 flex flex-col justify-between space-y-2.5">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-stone-500">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-stone-400" />
                      <span>{news.publishDate}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center space-x-1">
                      <User className="w-3.5 h-3.5 text-stone-400" />
                      <span>{news.author}</span>
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-stone-900 group-hover:text-red-700 transition-colors leading-snug">
                    {news.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-stone-600 line-clamp-2 leading-relaxed">
                    {news.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-stone-100 text-xs text-stone-500">
                  <span className="flex items-center space-x-1 text-stone-500">
                    <MessageSquare className="w-3.5 h-3.5 text-stone-400" />
                    <span>{news.commentsCount} bình luận</span>
                  </span>

                  <span className="font-bold text-red-700 inline-flex items-center space-x-1 group-hover:translate-x-0.5 transition-transform">
                    <span>Đọc tiếp</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-stone-200">
            <span className="text-xs text-stone-500 font-medium">
              Hiển thị {startIndex + 1} - {Math.min(startIndex + itemsPerPage, max10News.length)} trên tổng số {max10News.length} tin
            </span>

            <div className="flex items-center space-x-1.5">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className={`p-2 rounded-lg border text-xs font-semibold flex items-center space-x-1 transition ${
                  currentPage === 1 
                    ? 'border-stone-200 text-stone-300 cursor-not-allowed bg-stone-50' 
                    : 'border-stone-300 text-stone-700 hover:bg-stone-100 cursor-pointer bg-white'
                }`}
                title="Trang trước"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Trước</span>
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-8 h-8 rounded-lg text-xs font-bold transition cursor-pointer ${
                    currentPage === pageNum
                      ? 'bg-red-700 text-white shadow-xs'
                      : 'bg-white border border-stone-300 text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  {pageNum}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className={`p-2 rounded-lg border text-xs font-semibold flex items-center space-x-1 transition ${
                  currentPage === totalPages 
                    ? 'border-stone-200 text-stone-300 cursor-not-allowed bg-stone-50' 
                    : 'border-stone-300 text-stone-700 hover:bg-stone-100 cursor-pointer bg-white'
                }`}
                title="Trang sau"
              >
                <span className="hidden sm:inline">Sau</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Informational Footer Box */}
        <div className="mt-8 bg-[#F2F0E8] border border-stone-300 rounded-2xl p-5 text-xs text-stone-700 space-y-2 flex items-start space-x-3">
          <Info className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-stone-900 text-sm">
              Bạn cần thêm thông tin khám phá tại {destinationName}?
            </p>
            <p className="mt-1">
              Khám phá thêm các chuyên mục <strong className="text-red-700">Vui chơi</strong>, <strong className="text-red-700">Lưu trú</strong>, <strong className="text-red-700">Ẩm thực</strong> và <strong className="text-red-700">Tin tức</strong> trên thanh điều hướng để chuẩn bị cho chuyến đi trọn vẹn nhất.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
