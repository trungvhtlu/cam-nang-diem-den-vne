import React, { useState, useEffect } from 'react';
import { VnExpressHeader } from './components/VnExpressHeader';
import { DestinationSubNav } from './components/DestinationSubNav';
import { ArticleContent } from './components/ArticleContent';
import { ArticleFooterSections } from './components/ArticleFooterSections';
import { TuyHoaGuidePage } from './components/TuyHoaGuidePage';
import { TuyHoaSubCategoryPage } from './components/TuyHoaSubCategoryPage';
import { MobileBottomNav } from './components/MobileBottomNav';
import { PRIMARY_ARTICLE_DATA } from './data/articleData';
import { TUY_HOA_SUB_CATEGORIES } from './data/tuyHoaCategoriesData';
import { CommentItem } from './types';

export default function App() {
  const [article, setArticle] = useState(PRIMARY_ARTICLE_DATA);
  const [currentView, setCurrentView] = useState<'article' | 'tuy-hoa-guide'>('article');
  const [activeTab, setActiveTab] = useState<string>('cam-nang');

  // Sync state with URL path
  useEffect(() => {
    const path = window.location.pathname;
    if (path.includes('/du-lich/tuy-hoa')) {
      setCurrentView('tuy-hoa-guide');
      const parts = path.split('/');
      const tab = parts[parts.length - 1];
      if (tab && TUY_HOA_SUB_CATEGORIES[tab]) {
        setActiveTab(tab);
      } else if (tab === 'cam-nang') {
        setActiveTab('cam-nang');
      } else {
        setActiveTab('cam-nang');
      }
    } else {
      setCurrentView('article');
    }
  }, []);

  const updateSimulatedUrl = (view: 'article' | 'tuy-hoa-guide', tab: string = 'cam-nang') => {
    setCurrentView(view);
    setActiveTab(tab);
    
    let urlPath = '/bai-viet/ngoi-chua-dak-lak-dieu-khac-quan-am';
    if (view === 'tuy-hoa-guide') {
      urlPath = `/du-lich/tuy-hoa/${tab}`;
    }
    
    if (window.history && window.history.pushState) {
      window.history.pushState({}, '', urlPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Add a new comment
  const handleAddComment = (content: string) => {
    const newComment: CommentItem = {
      id: `cmt-${Date.now()}`,
      author: 'Bạn',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80',
      time: 'Vừa xong',
      content,
      likes: 0,
      isLiked: false
    };
    setArticle((prev) => ({
      ...prev,
      comments: [newComment, ...prev.comments]
    }));
  };

  const handleLikeComment = (id: string) => {
    setArticle((prev) => ({
      ...prev,
      comments: prev.comments.map((cmt) => {
        if (cmt.id === id) {
          return {
            ...cmt,
            likes: cmt.isLiked ? cmt.likes - 1 : cmt.likes + 1,
            isLiked: !cmt.isLiked
          };
        }
        return cmt;
      })
    }));
  };

  const handleJumpToComments = () => {
    if (currentView !== 'article') {
      updateSimulatedUrl('article');
      setTimeout(() => {
        const el = document.getElementById('comments-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById('comments-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-stone-800 flex flex-col font-sans">
      {/* Viewport wrapper */}
      <div className="w-full flex-1 flex flex-col items-center justify-start">
        <div className="w-full transition-all duration-300 bg-[#FDFCF8] shadow-sm max-w-full">
          {/* 1. HEADER MENU CHUNG VNEXPRESS */}
          <VnExpressHeader />

          {/* 2. HỆ THỐNG MENU ĐIỂM ĐẾN & THƯ MỤC CON */}
          <DestinationSubNav
            hierarchy={article.destination}
            currentView={currentView}
            activeTab={activeTab}
            onSelectTab={(tabId) => updateSimulatedUrl('tuy-hoa-guide', tabId)}
            onNavigateToTuyHoaGuide={() => updateSimulatedUrl('tuy-hoa-guide', 'cam-nang')}
            onNavigateToArticle={() => updateSimulatedUrl('article')}
          />

          {/* 3. NỘI DUNG CHÍNH */}
          <main className="pb-16 bg-[#FDFCF8]">
            {currentView === 'tuy-hoa-guide' ? (
              activeTab === 'cam-nang' ? (
                <TuyHoaGuidePage 
                  onNavigateBackToArticle={() => updateSimulatedUrl('article')} 
                />
              ) : (
                <TuyHoaSubCategoryPage
                  categoryData={TUY_HOA_SUB_CATEGORIES[activeTab] || TUY_HOA_SUB_CATEGORIES['vui-choi']}
                  onNavigateToGuidePage={() => updateSimulatedUrl('tuy-hoa-guide', 'cam-nang')}
                  onSelectSubItem={(item) => {
                    alert(`Đang mở bài viết chi tiết: ${item.title}`);
                  }}
                />
              )
            ) : (
              <>
                <ArticleContent
                  article={article}
                  onJumpToComments={handleJumpToComments}
                  onNavigateToTuyHoaGuide={() => updateSimulatedUrl('tuy-hoa-guide', 'cam-nang')}
                />

                {/* 4. TAGS, RECOMMENDATION SECTIONS & COMMENTS SECTION */}
                <ArticleFooterSections
                  article={article}
                  comments={article.comments}
                  onAddComment={handleAddComment}
                  onLikeComment={handleLikeComment}
                />
              </>
            )}
          </main>

          {/* VnExpress simple copyright footer */}
          <footer className="w-full bg-stone-100/70 border-t border-stone-200 py-8 px-4 text-center text-xs text-stone-500 font-sans">
            <div className="max-w-4xl mx-auto space-y-2">
              <p className="font-bold text-stone-700">
                Báo tiếng Việt nhiều người xem nhất • VnExpress Du Lịch
              </p>
              <p>
                © 1997-2026. Toàn bộ bản quyền thuộc VnExpress.
              </p>
            </div>
          </footer>
        </div>
      </div>

      {/* MOBILE STICKY BOTTOM NAVIGATION BAR */}
      <MobileBottomNav
        commentsCount={article.comments.length}
        onJumpToComments={handleJumpToComments}
      />
    </div>
  );
}

