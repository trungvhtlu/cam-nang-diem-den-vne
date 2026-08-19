import React, { useState } from 'react';
import { MessageSquare, Facebook, Link as LinkIcon, Check, ChevronRight, Sparkles } from 'lucide-react';
import { ArticleData } from '../types';
import { SubDestinationsWidget } from './SubDestinationsWidget';

interface ArticleContentProps {
  article: ArticleData;
  onJumpToComments: () => void;
  onNavigateToVungTauGuide?: () => void;
  onNavigateToTpHcmGuide?: () => void;
  onSelectSpotArticle?: (spotId: string) => void;
}

export const ArticleContent: React.FC<ArticleContentProps> = ({ 
  article, 
  onJumpToComments,
  onNavigateToVungTauGuide,
  onNavigateToTpHcmGuide,
  onSelectSpotArticle
}) => {
  const [copiedUrl, setCopiedUrl] = useState(false);

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2500);
  };

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-6 bg-[#FDFCF8]">
      {/* Category header & Date */}
      <div className="flex items-center justify-between border-b border-stone-200 pb-3 mb-4">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-bold uppercase tracking-wider text-red-700 bg-stone-100 px-2.5 py-1 rounded-md border border-stone-200">
            {article.destination.subCategory.name}
            {article.destination.region?.name && article.destination.region?.name !== article.destination.province?.name
              ? ` • ${article.destination.region.name}`
              : ` • ${article.destination.province.name}`}
          </span>
          <span className="text-xs text-stone-400">•</span>
          <span className="text-xs font-semibold text-stone-500">{article.publishDate}</span>
        </div>
      </div>

      {/* Main Title / Headline */}
      <h1
        className="text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-900 leading-tight mb-4"
        style={{ fontFamily: "'Merriweather', serif" }}
      >
        {article.title}
      </h1>

      {/* Lead Paragraph (Sapo) */}
      <p
        className="text-stone-800 leading-relaxed mb-6"
        style={{ font: '400 18px Arial, sans-serif', lineHeight: '1.65' }}
      >
        {article.lead}
      </p>

      {/* Article Content Paragraphs & Images */}
      <div className="space-y-6 text-stone-800" style={{ font: '400 18px Arial, sans-serif' }}>
        {article.contentSections.map((sec, idx) => {
          if (sec.type === 'paragraph') {
            return (
              <p
                key={idx}
                className="text-justify"
                style={{ font: '400 18px Arial, sans-serif', lineHeight: '1.7' }}
              >
                {sec.text}
              </p>
            );
          }
          if (sec.type === 'image' && sec.image) {
            return (
              <figure key={idx} className="my-8">
                <div className="overflow-hidden rounded-xl bg-stone-100 shadow-xs border border-stone-200">
                  <img
                    src={sec.image.url}
                    alt={sec.image.caption}
                    className="w-full h-auto object-cover max-h-[520px] transition-transform duration-300 hover:scale-[1.01]"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-2 text-xs sm:text-sm text-stone-600 text-center font-sans italic px-4">
                  {sec.image.caption}
                  {sec.image.credit && <span className="font-semibold ml-1">({sec.image.credit})</span>}
                </figcaption>
              </figure>
            );
          }
          if (sec.type === 'quote') {
            return (
              <blockquote
                key={idx}
                className="my-8 pl-6 border-l-4 border-red-700 bg-[#F2F0E8] py-4 pr-6 rounded-r-xl italic text-stone-700"
              >
                <p className="text-base sm:text-lg font-medium mb-2">"{sec.quoteText}"</p>
                {sec.quoteAuthor && (
                  <cite className="block text-right text-xs sm:text-sm not-italic font-bold text-red-700">
                    — {sec.quoteAuthor}
                  </cite>
                )}
              </blockquote>
            );
          }
          if (sec.type === 'infobox' && sec.infoboxItems) {
            return (
              <div
                key={idx}
                className="my-8 bg-[#F2F0E8] border border-stone-300 rounded-2xl p-5 shadow-xs"
              >
                <h3 className="text-base sm:text-lg font-bold text-stone-800 font-sans mb-3 flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-red-700"></span>
                  <span>{sec.infoboxTitle}</span>
                </h3>
                <ul className="space-y-2 text-sm sm:text-base font-sans text-stone-700">
                  {sec.infoboxItems.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start space-x-2">
                      <span className="text-red-700 font-bold mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          }
          if (sec.type === 'subdestinations-widget' && sec.subdestinationsWidget) {
            const widget = sec.subdestinationsWidget;
            return (
              <SubDestinationsWidget
                key={idx}
                title={widget.title}
                items={widget.items}
                onSelectItem={(id) => {
                  if (id === 'vung-tau' && onNavigateToVungTauGuide) {
                    onNavigateToVungTauGuide();
                  } else if (onSelectSpotArticle) {
                    onSelectSpotArticle(id);
                  }
                }}
              />
            );
          }
          return null;
        })}
      </div>

      {/* Manual Related Articles Box */}
      {article.manualRelatedArticles.length > 0 && (
        <div className="bg-[#F2F0E8] border-l-4 border-red-700 rounded-r-xl p-4 mt-8 mb-4">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-bold text-stone-800 uppercase tracking-wider flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5 text-red-700" />
              <span>Tin xem thêm</span>
            </span>
            <span className="text-[11px] text-stone-600 font-medium">Bản gốc VnExpress</span>
          </div>
          <ul className="space-y-2.5">
            {article.manualRelatedArticles.map((rel) => (
              <li key={rel.id} className="flex items-start space-x-2">
                <ChevronRight className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                <a
                  href={rel.url}
                  className="text-sm sm:text-base font-semibold text-stone-900 hover:text-red-700 transition"
                  style={{ fontFamily: "'Merriweather', serif" }}
                >
                  {rel.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 2 bài Cẩm nang du lịch (Vũng Tàu & TP HCM) */}
      {(article.autoRecommendations?.handbookRegion || article.autoRecommendations?.handbookProvince) && (
        <div className="mt-6 mb-6 space-y-4 pt-4 border-t border-stone-200">
          {[
            article.autoRecommendations.handbookRegion,
            article.autoRecommendations.handbookProvince
          ].filter(Boolean).map((hb) => (
            <div
              key={hb.id}
              onClick={(e) => {
                e.preventDefault();
                if (hb.id === 'handbook-vung-tau' && onNavigateToVungTauGuide) {
                  onNavigateToVungTauGuide();
                } else if (hb.id === 'handbook-tp-hcm' && onNavigateToTpHcmGuide) {
                  onNavigateToTpHcmGuide();
                }
              }}
              className="group flex flex-col sm:flex-row items-start gap-3.5 sm:gap-4 py-3 px-2 rounded-lg hover:bg-stone-100/60 transition cursor-pointer"
            >
              <div className="w-full sm:w-44 h-32 sm:h-28 overflow-hidden rounded-md shrink-0 bg-stone-100 border border-stone-200">
                <img
                  src={hb.coverImage}
                  alt={hb.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex-1 space-y-1">
                <h3
                  className="text-base sm:text-lg font-bold text-stone-900 group-hover:text-red-700 transition leading-snug"
                  style={{ fontFamily: "'Merriweather', serif" }}
                >
                  {hb.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-sans">
                  {hb.summary}{' '}
                  <span className="inline-flex items-center space-x-1 text-blue-600 font-medium text-xs whitespace-nowrap ml-1">
                    <MessageSquare className="w-3.5 h-3.5 text-stone-400 fill-stone-300 inline" />
                    <span>13</span>
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Author signature & article footer share bar */}
      <div className="mt-8 pt-6 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-sans">
        <div>
          <p className="text-sm font-bold text-stone-900">{article.author}</p>
          <p className="text-xs text-stone-500">{article.authorRole}</p>
        </div>

        {/* Social Share actions */}
        <div className="flex items-center space-x-2">
          <button
            onClick={onJumpToComments}
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-xs font-bold text-stone-700 transition cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-red-700" />
            <span>Bình luận ({article.comments.length})</span>
          </button>

          <button
            onClick={handleCopyUrl}
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-xs font-bold text-stone-700 transition cursor-pointer"
            title="Sao chép liên kết"
          >
            {copiedUrl ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-700">Đã chép</span>
              </>
            ) : (
              <>
                <LinkIcon className="w-4 h-4 text-stone-600" />
                <span>Copy link</span>
              </>
            )}
          </button>

          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-[#1877f2] hover:bg-[#0c63db] text-white transition"
            title="Chia sẻ Facebook"
          >
            <Facebook className="w-4 h-4" />
          </a>
        </div>
      </div>
    </article>
  );
};
