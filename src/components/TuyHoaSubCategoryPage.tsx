import React from 'react';
import { 
  ChevronRight, 
  MapPin, 
  Clock, 
  Star, 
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
    <div className="w-full text-stone-900 leading-relaxed font-sans">
      {/* 2. RICH OVERVIEW SECTION */}
      <section className="bg-gradient-to-b from-[#F2F0E8] via-[#FAF9F5] to-[#FDFCF8] border-b border-stone-200 py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto space-y-8">
          
          {/* Header Title & Tag */}
          <div className="space-y-3">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-red-700 uppercase tracking-widest bg-red-100/80 border border-red-200 px-3 py-1 rounded-full">
              <Compass className="w-3.5 h-3.5" />
              <span>Chuyên mục: {categoryData.title}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-stone-900 leading-tight">
              {categoryData.overviewTitle}
            </h1>
          </div>

          {/* Cover Image Banner (SWAPPED TO BE ABOVE OVERVIEW NARRATIVE) */}
          {categoryData.overviewCoverImage && (
            <div className="relative w-full h-60 sm:h-80 md:h-96 rounded-2xl overflow-hidden shadow-sm border border-stone-200 group">
              <img
                src={categoryData.overviewCoverImage}
                alt={categoryData.overviewTitle}
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-5 sm:p-8">
                <div className="text-white space-y-1.5 max-w-3xl">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-300 bg-amber-950/60 px-2.5 py-1 rounded border border-amber-400/30">
                    Khám phá Tuy Hoà (Phú Yên)
                  </span>
                  <h3 className="text-lg sm:text-2xl font-bold text-white">
                    {categoryData.title} — Trải nghiệm không thể bỏ lỡ
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-200">
                    Cẩm nang tổng hợp chi tiết thông tin, vị trí, giá cả và kinh nghiệm thực tế được chọn lọc bởi đội ngũ biên tập viên VnExpress Du Lịch.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Overview Multi-Paragraph Detailed Narrative */}
          <div className="bg-white border border-stone-200/90 rounded-2xl p-6 sm:p-8 shadow-xs space-y-4 text-stone-700 text-sm sm:text-base leading-relaxed font-normal">
            {categoryData.overviewParagraphs && categoryData.overviewParagraphs.length > 0 ? (
              categoryData.overviewParagraphs.map((para, index) => (
                <p key={index} className="text-stone-800">
                  {para}
                </p>
              ))
            ) : (
              <p className="text-stone-800">{categoryData.overviewText}</p>
            )}
          </div>

          {/* SECTION: WHY VISIT THIS CATEGORY IN TUY HOA */}
          {categoryData.whyVisitPoints && categoryData.whyVisitPoints.length > 0 && (
            <div className="space-y-4 pt-2">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-red-700 shrink-0" />
                <h2 className="text-lg sm:text-xl font-bold text-stone-900">
                  Vì sao nên trải nghiệm {categoryData.title} tại Tuy Hoà?
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {categoryData.whyVisitPoints.map((point, idx) => (
                  <div 
                    key={idx} 
                    className="bg-white border border-stone-200 rounded-xl p-5 shadow-xs space-y-2 hover:border-red-300 transition"
                  >
                    <div className="w-8 h-8 rounded-full bg-red-50 border border-red-100 flex items-center justify-center font-bold text-red-700 text-sm">
                      {idx + 1}
                    </div>
                    <h3 className="font-bold text-stone-900 text-sm sm:text-base">
                      {point.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION: AUDIENCE GUIDE (PHÙ HỢP VỚI DU KHÁCH THẾ NÀO?) */}
          {categoryData.audienceGuide && categoryData.audienceGuide.length > 0 && (
            <div className="space-y-4 pt-2">
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-red-700 shrink-0" />
                <h2 className="text-lg sm:text-xl font-bold text-stone-900">
                  Phù hợp với từng đối tượng du khách như thế nào?
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {categoryData.audienceGuide.map((aud, idx) => (
                  <div 
                    key={idx}
                    className="bg-[#FAF8F3] border border-amber-200/80 rounded-2xl p-5 shadow-xs space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-red-800 font-bold text-sm border-b border-amber-200/60 pb-2">
                        <Heart className="w-4 h-4 text-red-600 shrink-0 fill-red-100" />
                        <span>{aud.target}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                        {aud.recommendation}
                      </p>
                    </div>

                    <div className="pt-2 text-xs bg-white/80 p-2.5 rounded-lg border border-stone-200/60">
                      <span className="font-bold text-stone-800">Gợi ý điểm đến: </span>
                      <span className="text-red-700 font-semibold">{aud.suitableDestinations}</span>
                    </div>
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

                {item.rating && (
                  <span className="absolute bottom-3 right-3 bg-black/75 backdrop-blur-xs text-amber-300 text-xs font-bold px-2.5 py-1 rounded-full flex items-center space-x-1">
                    <Star className="w-3 h-3 fill-amber-300 text-amber-300" />
                    <span>{item.rating}</span>
                  </span>
                )}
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
