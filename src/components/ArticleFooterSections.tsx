import React, { useState } from 'react';
import { 
  Tag, 
  BookOpen, 
  Compass, 
  MapPin, 
  ArrowRight, 
  MessageSquare, 
  ThumbsUp, 
  Send, 
  Clock, 
  Sun, 
  Utensils, 
  Home, 
  Calendar, 
  Waves, 
  Navigation,
  ExternalLink
} from 'lucide-react';
import { 
  ArticleData, 
  TravelHandbook, 
  RecommendedArticle, 
  CommentItem 
} from '../types';

interface ArticleFooterSectionsProps {
  article: ArticleData;
  comments: CommentItem[];
  onAddComment: (content: string) => void;
  onLikeComment: (id: string) => void;
}

export const ArticleFooterSections: React.FC<ArticleFooterSectionsProps> = ({
  article,
  comments,
  onAddComment,
  onLikeComment
}) => {
  const [newCommentText, setNewCommentText] = useState('');
  const [filterMode, setFilterMode] = useState<'latest' | 'popular'>('latest');

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;
    onAddComment(newCommentText);
    setNewCommentText('');
  };

  const sortedComments = [...comments].sort((a, b) => {
    if (filterMode === 'popular') {
      return b.likes - a.likes;
    }
    return 0; // Keep default latest order
  });

  const getTopicIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sun':
        return <Sun className="w-3.5 h-3.5 text-amber-500" />;
      case 'MapPin':
        return <MapPin className="w-3.5 h-3.5 text-rose-500" />;
      case 'Utensils':
        return <Utensils className="w-3.5 h-3.5 text-orange-500" />;
      case 'Home':
        return <Home className="w-3.5 h-3.5 text-blue-500" />;
      case 'Calendar':
        return <Calendar className="w-3.5 h-3.5 text-emerald-500" />;
      case 'Compass':
        return <Compass className="w-3.5 h-3.5 text-indigo-500" />;
      case 'Waves':
        return <Waves className="w-3.5 h-3.5 text-cyan-500" />;
      case 'Navigation':
        return <Navigation className="w-3.5 h-3.5 text-purple-500" />;
      default:
        return <BookOpen className="w-3.5 h-3.5 text-red-700" />;
    }
  };

  const renderHandbookCard = (handbook: TravelHandbook, typeLabel: string, badgeBg: string) => (
    <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col h-full group">
      {/* Cover Image & Destination Badge */}
      <div className="relative h-44 sm:h-52 overflow-hidden bg-stone-100">
        <img
          src={handbook.coverImage}
          alt={handbook.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/25 to-transparent"></div>
        <div className="absolute top-3 left-3 flex items-center space-x-1.5">
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full text-white shadow-xs ${badgeBg}`}>
            {typeLabel}: {handbook.destinationName}
          </span>
          <span className="text-[10px] bg-white/90 text-stone-800 font-bold px-2 py-0.5 rounded-full shadow-xs">
            Cẩm nang
          </span>
        </div>
        <div className="absolute bottom-3 left-3 right-3 text-white">
          <h4 
            className="text-lg sm:text-xl font-extrabold leading-snug"
            style={{ fontFamily: "'Merriweather', serif" }}
          >
            {handbook.title}
          </h4>
          <p className="text-xs text-stone-200 font-medium mt-0.5">
            {handbook.subtitle}
          </p>
        </div>
      </div>

      {/* Handbook Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-xs sm:text-sm text-stone-600 line-clamp-2 mb-4 leading-relaxed font-sans">
            {handbook.summary}
          </p>

          {/* Quick topic pills */}
          <div className="grid grid-cols-2 gap-2 mb-5">
            {handbook.topics.map((topic, i) => (
              <a
                key={i}
                href={topic.url}
                className="flex items-center space-x-2 text-xs font-semibold text-stone-700 bg-stone-100/70 hover:bg-stone-100 hover:text-red-700 p-2 rounded-lg border border-stone-200 transition"
              >
                {getTopicIcon(topic.iconName)}
                <span className="truncate">{topic.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* CTA link */}
        <a
          href={handbook.url}
          className="w-full mt-auto inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs sm:text-sm font-bold transition shadow-xs group-hover:translate-y-[-1px]"
        >
          <span>Xem trọn bộ {handbook.title}</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );

  const renderArticlesGrid = (articles: RecommendedArticle[], sectionTitle: string, subtitle: string, accentColor: string) => (
    <section className="my-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b-2 border-stone-200 pb-2 mb-5 gap-2">
        <div className="flex items-center space-x-2">
          <span className={`w-2 h-6 rounded-full ${accentColor}`}></span>
          <h3 
            className="text-lg sm:text-xl font-extrabold text-stone-900"
            style={{ fontFamily: "'Merriweather', serif" }}
          >
            {sectionTitle}
          </h3>
        </div>
        <p className="text-xs text-stone-500 font-medium">
          {subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {articles.map((art) => (
          <a
            key={art.id}
            href={art.url}
            className="group flex flex-col bg-white border border-stone-200 rounded-xl overflow-hidden hover:shadow-md transition"
          >
            <div className="relative aspect-16/10 overflow-hidden bg-stone-100">
              <img
                src={art.thumbnail}
                alt={art.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
              <span className="absolute bottom-2 left-2 text-[10px] font-bold bg-black/70 text-white px-2 py-0.5 rounded-sm">
                {art.category}
              </span>
            </div>
            <div className="p-3 flex-1 flex flex-col justify-between">
              <h4 
                className="text-sm font-bold text-stone-900 line-clamp-3 group-hover:text-red-700 transition leading-snug mb-2"
                style={{ fontFamily: "'Merriweather', serif" }}
              >
                {art.title}
              </h4>
              <div className="flex items-center justify-between text-[11px] text-stone-400 mt-auto pt-2 border-t border-stone-100">
                <span>{art.publishTime}</span>
                <span className="flex items-center space-x-1">
                  <MessageSquare className="w-3 h-3 text-stone-400" />
                  <span>{art.commentsCount}</span>
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 font-sans">
      {/* 1. COMMENTS SECTION ("Ý kiến" - Đưa lên khu vực phía dưới Tác giả bài viết và phía trên của Chủ đề/tags) */}
      <section id="comments-section" className="border-t border-stone-200 pt-6 mb-10">
        <div className="flex items-center justify-between mb-6">
          <h2 
            className="text-xl sm:text-2xl font-bold text-stone-900 flex items-center space-x-2"
            style={{ fontFamily: "'Merriweather', serif" }}
          >
            <span>Ý kiến</span>
            <span className="text-sm font-semibold text-stone-500 font-sans">
              ({comments.length})
            </span>
          </h2>

          <div className="flex items-center space-x-2">
            <span className="text-xs text-stone-500 hidden sm:inline">Sắp xếp theo:</span>
            <button
              onClick={() => setFilterMode('latest')}
              className={`text-xs font-bold px-3 py-1.5 rounded-full transition ${
                filterMode === 'latest'
                  ? 'bg-stone-800 text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              Mới nhất
            </button>
            <button
              onClick={() => setFilterMode('popular')}
              className={`text-xs font-bold px-3 py-1.5 rounded-full transition ${
                filterMode === 'popular'
                  ? 'bg-stone-800 text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              Quan tâm nhất
            </button>
          </div>
        </div>

        {/* Comment submission form */}
        <form onSubmit={handleSubmitComment} className="mb-8">
          <div className="border border-stone-300 rounded-2xl p-4 bg-stone-100/60 focus-within:border-red-700 focus-within:bg-white transition shadow-xs">
            <textarea
              value={newCommentText}
              onChange={(e) => setNewCommentText(e.target.value)}
              placeholder="Bạn nghĩ gì về bài báo này và trải nghiệm tại chùa Phước Điền?"
              rows={3}
              className="w-full bg-transparent text-sm sm:text-base text-stone-800 placeholder-stone-400 focus:outline-hidden resize-none"
            />
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-stone-200">
              <span className="text-xs text-stone-400">
                Ý kiến của bạn sẽ được kiểm duyệt theo quy định
              </span>
              <button
                type="submit"
                disabled={!newCommentText.trim()}
                className={`inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold transition shadow-xs ${
                  newCommentText.trim()
                    ? 'bg-red-700 text-white hover:bg-red-800 cursor-pointer'
                    : 'bg-stone-200 text-stone-400 cursor-not-allowed'
                }`}
              >
                <Send className="w-3.5 h-3.5" />
                <span>Gửi ý kiến</span>
              </button>
            </div>
          </div>
        </form>

        {/* Comments List */}
        <div className="space-y-6">
          {sortedComments.map((comment) => (
            <div key={comment.id} className="border-b border-stone-200 pb-5">
              <div className="flex items-start space-x-3">
                <img
                  src={
                    comment.avatar ||
                    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80'
                  }
                  alt={comment.author}
                  className="w-10 h-10 rounded-full object-cover shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-bold text-stone-900">{comment.author}</span>
                      <span className="text-xs text-stone-400">•</span>
                      <span className="text-xs text-stone-400">{comment.time}</span>
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-stone-800 my-2 leading-relaxed font-sans">
                    {comment.content}
                  </p>
                  <div className="flex items-center space-x-4 text-xs font-semibold text-stone-500">
                    <button
                      onClick={() => onLikeComment(comment.id)}
                      className="flex items-center space-x-1 hover:text-red-700 transition cursor-pointer"
                    >
                      <ThumbsUp className={`w-3.5 h-3.5 ${comment.isLiked ? 'text-red-700 fill-red-700' : ''}`} />
                      <span>Thích {comment.likes > 0 && `(${comment.likes})`}</span>
                    </button>
                    <button className="hover:text-red-700 transition cursor-pointer">
                      Trả lời
                    </button>
                    <button className="hover:text-stone-700 transition cursor-pointer">
                      Chia sẻ
                    </button>
                  </div>

                  {/* Nested Replies */}
                  {comment.replies && comment.replies.length > 0 && (
                    <div className="mt-4 pl-4 border-l-2 border-red-700/40 space-y-4">
                      {comment.replies.map((reply) => (
                        <div key={reply.id} className="bg-stone-100/80 p-3 rounded-xl">
                          <div className="flex items-center space-x-2">
                            <span className="text-xs font-bold text-stone-900">{reply.author}</span>
                            <span className="text-[11px] text-stone-400">•</span>
                            <span className="text-[11px] text-stone-400">{reply.time}</span>
                          </div>
                          <p className="text-xs sm:text-sm text-stone-800 my-1 leading-relaxed">
                            {reply.content}
                          </p>
                          <div className="flex items-center space-x-3 text-[11px] text-stone-500">
                            <button className="flex items-center space-x-1 hover:text-red-700">
                              <ThumbsUp className="w-3 h-3" />
                              <span>Thích ({reply.likes})</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. TAGS SECTION (Chủ đề / Tags nằm dưới Ý kiến) */}
      <div className="border-t border-stone-200 pt-6 mb-10">
        <div className="flex items-center space-x-2 text-xs font-bold text-stone-600 mb-3 uppercase tracking-wider">
          <Tag className="w-4 h-4 text-red-700" />
          <span>Chủ đề / Tags của bài viết:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {article.tags.map((tag, idx) => (
            <a
              key={idx}
              href={`#tag-${idx}`}
              className="px-3 py-1.5 rounded-full text-xs font-semibold bg-stone-100 hover:bg-stone-200 hover:text-red-700 text-stone-700 transition"
            >
              #{tag}
            </a>
          ))}
        </div>
      </div>

      {/* RECOMMENDATIONS SECTION */}
      <div 
        id="recommendations" 
        className="bg-stone-100/70 border border-stone-200 rounded-3xl p-5 sm:p-7 my-10 shadow-xs"
      >
        {/* BLOCK 1: DU LỊCH TUY HOÀ */}
        {renderArticlesGrid(
          article.autoRecommendations.regionArticles,
          `Du lịch ${article.destination.region.name}`,
          `Khám phá thêm check-in & hải sản tại ${article.destination.region.name}`,
          'bg-red-700'
        )}

        {/* BLOCK 2: DU LỊCH ĐẮK LẮK */}
        {renderArticlesGrid(
          article.autoRecommendations.provinceArticles,
          `Du lịch ${article.destination.province.name}`,
          `Trải nghiệm cao nguyên & thiên nhiên kỳ vĩ tại ${article.destination.province.name}`,
          'bg-red-800'
        )}

        {/* BLOCK 3: DU LỊCH CÁC ĐỊA ĐIỂM LÂN CẬN */}
        <div className="mt-10 pt-6 border-t border-stone-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b-2 border-stone-200 pb-2 mb-5 gap-2">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-6 rounded-full bg-amber-600"></span>
              <h3 
                className="text-lg sm:text-xl font-extrabold text-stone-900"
                style={{ fontFamily: "'Merriweather', serif" }}
              >
                Du lịch Các địa điểm lân cận
              </h3>
              <span className="text-[11px] font-semibold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
                Địa điểm lân cận
              </span>
            </div>
            <p className="text-xs text-stone-500 font-medium">
              Gợi ý hành trình mở rộng kết nối tuyến du lịch
            </p>
          </div>

          {/* Cẩm nang du lịch địa điểm lân cận nổi bật */}
          {article.autoRecommendations.nearbyHandbook && (
            <div className="mb-6">
              <a
                href={article.autoRecommendations.nearbyHandbook.url}
                className="group flex flex-col sm:flex-row items-start gap-4 p-4 bg-white border border-stone-200 rounded-2xl hover:shadow-md transition"
              >
                <div className="w-full sm:w-56 h-36 overflow-hidden rounded-xl shrink-0 bg-stone-100 border border-stone-200">
                  <img
                    src={article.autoRecommendations.nearbyHandbook.coverImage}
                    alt={article.autoRecommendations.nearbyHandbook.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                      Cẩm nang lân cận
                    </span>
                    <span className="text-xs text-stone-500 font-medium">
                      {article.autoRecommendations.nearbyHandbook.readTime}
                    </span>
                  </div>
                  <h4
                    className="text-lg sm:text-xl font-bold text-stone-900 group-hover:text-red-700 transition leading-snug"
                    style={{ fontFamily: "'Merriweather', serif" }}
                  >
                    {article.autoRecommendations.nearbyHandbook.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-sans">
                    {article.autoRecommendations.nearbyHandbook.summary}
                  </p>
                </div>
              </a>
            </div>
          )}

          {/* Các tin bài du lịch địa điểm lân cận */}
          {article.autoRecommendations.nearbyArticles && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {article.autoRecommendations.nearbyArticles.map((art) => (
                <a
                  key={art.id}
                  href={art.url}
                  className="group flex flex-col bg-white border border-stone-200 rounded-xl overflow-hidden hover:shadow-md transition"
                >
                  <div className="relative aspect-16/10 overflow-hidden bg-stone-100">
                    <img
                      src={art.thumbnail}
                      alt={art.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <span className="absolute bottom-2 left-2 text-[10px] font-bold bg-black/70 text-white px-2 py-0.5 rounded-sm">
                      {art.category}
                    </span>
                  </div>
                  <div className="p-3 flex-1 flex flex-col justify-between">
                    <h4 
                      className="text-sm font-bold text-stone-900 line-clamp-3 group-hover:text-red-700 transition leading-snug mb-2"
                      style={{ fontFamily: "'Merriweather', serif" }}
                    >
                      {art.title}
                    </h4>
                    <div className="flex items-center justify-between text-[11px] text-stone-400 mt-auto pt-2 border-t border-stone-100">
                      <span>{art.publishTime}</span>
                      <span className="flex items-center space-x-1 text-stone-500 font-semibold">
                        <MessageSquare className="w-3 h-3 text-stone-400" />
                        <span>{art.commentsCount}</span>
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
