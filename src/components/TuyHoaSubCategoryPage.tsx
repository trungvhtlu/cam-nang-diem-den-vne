import React from 'react';
import { 
  ChevronRight, 
  MapPin, 
  Clock, 
  Tag, 
  ArrowRight, 
  Compass, 
  Sparkles,
  Info,
  CheckCircle2,
  Users,
  Heart,
  HelpCircle
} from 'lucide-react';
import { SubCategoryData, SubCategoryItem } from '../data/tuyHoaCategoriesData';

interface TuyHoaSubCategoryPageProps {
  categoryData: SubCategoryData;
  onSelectSubItem?: (item: SubCategoryItem) => void;
  onNavigateToGuidePage?: () => void;
}

export const TuyHoaSubCategoryPage: React.FC<TuyHoaSubCategoryPageProps> = ({
  categoryData,
  onSelectSubItem,
  onNavigateToGuidePage
}) => {
  return (
    <div className="w-full text-stone-900 leading-relaxed font-sans bg-[#FDFCF8]">
      {/* 2. RICH OVERVIEW SECTION (VNEXPRESS EDITORIAL STYLE MATCHING SCREENSHOT) */}
      <section className="bg-[#FDFCF8] border-b border-stone-200/80 py-6 sm:py-10 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Header Title & Breadcrumb */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2 border-b border-stone-200/80 pb-3 text-xs text-stone-500 font-sans">
              <span className="font-bold text-red-700 uppercase tracking-wider">
                {categoryData.title}
              </span>
              <span>•</span>
              <span className="font-medium text-stone-600">Cẩm nang Du lịch Tuy Hoà (Phú Yên)</span>
            </div>

            <h1 
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#111111] leading-tight pt-1"
              style={{ fontFamily: "'Merriweather', Georgia, serif" }}
            >
              {categoryData.overviewTitle}
            </h1>
          </div>

          {/* EDITORIAL NARRATIVE FLOW MATCHING SCREENSHOT */}
          <div className="space-y-6 text-[#222222]" style={{ font: '400 18px/1.7 Arial, sans-serif' }}>
            {/* Paragraph 1 (Top text before cover image) */}
            {categoryData.overviewParagraphs && categoryData.overviewParagraphs.length > 0 ? (
              <p className="text-[17px] sm:text-[18px] leading-[1.7] text-justify text-[#222222]">
                {categoryData.overviewParagraphs[0]}
              </p>
            ) : (
              <p className="text-[17px] sm:text-[18px] leading-[1.7] text-justify text-[#222222]">
                {categoryData.overviewText}
              </p>
            )}

            {/* Main Illustration Photo & Caption directly under Paragraph 1 */}
            {categoryData.overviewCoverImage && (
              <figure className="my-6">
                <div className="overflow-hidden bg-stone-100 border border-stone-200/80">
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

            {/* Subsequent Paragraphs (Paragraph 2, 3, etc. following cover image) */}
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

          {/* SECTION: WHY VISIT THIS CATEGORY IN TUY HOA (EDITORIAL STYLE) */}
          {categoryData.whyVisitPoints && categoryData.whyVisitPoints.length > 0 && (
            <div className="pt-6 border-t border-stone-200/80 space-y-8">
              <h2 
                className="text-xl sm:text-2xl font-bold text-[#111111] pb-2 border-b border-red-700/80 inline-block"
                style={{ fontFamily: "'Merriweather', Georgia, serif" }}
              >
                Vì sao nên trải nghiệm {categoryData.title} tại Tuy Hoà?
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
                        <div className="w-full overflow-hidden bg-stone-100 border border-stone-200/80">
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

          {/* SECTION: AUDIENCE GUIDE (EDITORIAL STYLE) */}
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

                    <div className="bg-[#F5F3EB] border-l-4 border-red-700 p-4 text-sm sm:text-base text-stone-800">
                      <span className="font-bold text-red-800">Gợi ý điểm đến tiêu biểu: </span>
                      <span>{aud.suitableDestinations}</span>
                    </div>

                    {aud.image && (
                      <figure className="my-5">
                        <div className="w-full overflow-hidden bg-stone-100 border border-stone-200/80">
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

      {/* 3. ITEMS LISTING SECTION */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="flex items-center justify-between pb-3 border-b border-stone-200">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-red-700" />
            <h2 className="text-lg sm:text-xl font-bold text-stone-900">
              Danh sách địa điểm &amp; Bài viết chi tiết ({categoryData.items.length})
            </h2>
          </div>
          <span className="text-xs text-stone-500 font-medium">
            Sắp xếp: Phổ biến nhất
          </span>
        </div>

        {/* Grid of Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {categoryData.items.map((item) => (
            <article 
              key={item.id}
              className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col group"
            >
              {/* Item Thumbnail */}
              <div className="relative w-full h-52 overflow-hidden bg-stone-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-red-700 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-xs">
                  {item.categoryTag}
                </span>
              </div>

              {/* Item Content */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-stone-500">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-stone-400" />
                      <span>{item.readTime}</span>
                    </span>
                    {item.price && (
                      <span className="font-bold text-red-700 bg-red-50 px-2 py-0.5 rounded border border-red-100">
                        {item.price}
                      </span>
                    )}
                  </div>

                  <h3 className="font-bold text-stone-900 text-base sm:text-lg group-hover:text-red-700 transition-colors leading-snug">
                    {item.title}
                  </h3>

                  {item.location && (
                    <p className="text-xs text-stone-500 flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-red-600 shrink-0" />
                      <span className="truncate">{item.location}</span>
                    </p>
                  )}

                  <p className="text-xs sm:text-sm text-stone-600 line-clamp-3 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                {/* Highlights tags */}
                {item.highlights && item.highlights.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-stone-100">
                    {item.highlights.map((hl, idx) => (
                      <span 
                        key={idx}
                        className="text-[11px] bg-stone-100 text-stone-700 px-2 py-0.5 rounded-md flex items-center space-x-1"
                      >
                        <Tag className="w-2.5 h-2.5 text-stone-400" />
                        <span>{hl}</span>
                      </span>
                    ))}
                  </div>
                )}

                {/* Action button */}
                <div className="pt-2">
                  <button
                    onClick={() => {
                      if (onSelectSubItem) {
                        onSelectSubItem(item);
                      } else {
                        alert(`Chi tiết: ${item.title}`);
                      }
                    }}
                    className="w-full inline-flex items-center justify-center space-x-2 py-2.5 px-4 bg-stone-50 hover:bg-red-700 text-stone-800 hover:text-white font-bold text-xs rounded-xl border border-stone-200 hover:border-red-700 transition cursor-pointer group-hover:bg-red-700 group-hover:text-white group-hover:border-red-700"
                  >
                    <span>Xem bài chi tiết</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Informational Footer Box */}
        <div className="mt-10 bg-[#F2F0E8] border border-stone-300 rounded-2xl p-5 text-xs text-stone-700 space-y-2 flex items-start space-x-3">
          <Info className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-stone-900 text-sm">
              Bạn cần thêm thông tin tổng quan khác về Tuy Hoà?
            </p>
            <p className="mt-1">
              Hãy bấm chọn sang tab <button onClick={onNavigateToGuidePage} className="text-red-700 font-bold underline cursor-pointer">Cẩm nang</button> để xem toàn bộ cẩm nang du lịch tổng hợp bao gồm thời điểm du lịch đẹp nhất, phương tiện di chuyển, cách đặt phòng và bản đồ ăn uống Tuy Hoà.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
