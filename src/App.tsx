import React, { useState, useEffect } from 'react';
import { VnExpressHeader } from './components/VnExpressHeader';
import { DestinationSubNav } from './components/DestinationSubNav';
import { ArticleContent } from './components/ArticleContent';
import { ArticleFooterSections } from './components/ArticleFooterSections';
import { VungTauGuidePage } from './components/VungTauGuidePage';
import { TpHcmGuidePage } from './components/TpHcmGuidePage';
import { SubCategoryListingPage } from './components/SubCategoryListingPage';
import { NewsListingPage } from './components/NewsListingPage';
import { MobileBottomNav } from './components/MobileBottomNav';
import { PRIMARY_ARTICLE_DATA } from './data/articleData';
import { VUNG_TAU_SUB_CATEGORIES } from './data/vungTauCategoriesData';
import { TP_HCM_SUB_CATEGORIES } from './data/tpHcmCategoriesData';
import { VUNG_TAU_SPOTS_ARTICLES, TP_HCM_SPOTS_ARTICLES } from './data/destinationArticles';
import { createTpHcmArticleData, TpHcmNewsItem, TP_HCM_NEWS_LIST } from './data/tpHcmNewsData';
import { createVungTauArticleData, VungTauNewsItem, VUNG_TAU_NEWS_LIST } from './data/vungTauNewsData';
import { CommentItem } from './types';

export default function App() {
  const [article, setArticle] = useState(PRIMARY_ARTICLE_DATA);
  const [currentView, setCurrentView] = useState<'article' | 'vung-tau-guide' | 'tp-hcm-guide' | 'news-listing'>('article');
  const [activeTab, setActiveTab] = useState<string>('');
  const [activeLocation, setActiveLocation] = useState<'vung-tau' | 'tp-hcm'>('vung-tau');

  // Sync state with URL path
  useEffect(() => {
    const path = window.location.pathname;
    if (path.includes('/du-lich/vung-tau/tin-tuc')) {
      setCurrentView('news-listing');
      setActiveLocation('vung-tau');
    } else if (path.includes('/du-lich/tp-hcm/tin-tuc')) {
      setCurrentView('news-listing');
      setActiveLocation('tp-hcm');
    } else if (path.includes('/du-lich/tp-hcm')) {
      setCurrentView('tp-hcm-guide');
      setActiveLocation('tp-hcm');
      const parts = path.split('/');
      const tab = parts[parts.length - 1];
      if (tab && TP_HCM_SUB_CATEGORIES[tab]) {
        setActiveTab(tab);
      } else {
        setActiveTab('');
      }
    } else if (path.includes('/du-lich/vung-tau')) {
      setCurrentView('vung-tau-guide');
      setActiveLocation('vung-tau');
      const parts = path.split('/');
      const tab = parts[parts.length - 1];
      if (tab && VUNG_TAU_SUB_CATEGORIES[tab]) {
        setActiveTab(tab);
      } else {
        setActiveTab('');
      }
    } else {
      setCurrentView('article');
    }
  }, []);

  const updateSimulatedUrl = (
    view: 'article' | 'vung-tau-guide' | 'tp-hcm-guide' | 'news-listing',
    tab: string = '',
    loc: 'vung-tau' | 'tp-hcm' = activeLocation
  ) => {
    setCurrentView(view);
    setActiveTab(tab);
    setActiveLocation(loc);
    
    let urlPath = `/bai-viet/${article.id}`;
    if (view === 'vung-tau-guide') {
      urlPath = tab ? `/du-lich/vung-tau/${tab}` : `/du-lich/vung-tau`;
    } else if (view === 'tp-hcm-guide') {
      urlPath = tab ? `/du-lich/tp-hcm/${tab}` : `/du-lich/tp-hcm`;
    } else if (view === 'news-listing') {
      urlPath = `/du-lich/${loc}/tin-tuc`;
    }
    
    if (window.history && window.history.pushState) {
      window.history.pushState({}, '', urlPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToNews = (loc: 'vung-tau' | 'tp-hcm' = 'vung-tau') => {
    updateSimulatedUrl('news-listing', '', loc);
  };

  // Open specific spot article with full article layout
  const handleSelectSpotArticle = (spotId: string) => {
    if (spotId === 'vung-tau' || spotId === 'du-lich-vung-tau') {
      updateSimulatedUrl('vung-tau-guide', '', 'vung-tau');
      return;
    }
    if (spotId === 'tp-hcm' || spotId === 'du-lich-tp-hcm') {
      updateSimulatedUrl('tp-hcm-guide', '', 'tp-hcm');
      return;
    }

    // 1. Check in TP HCM spots articles
    if (TP_HCM_SPOTS_ARTICLES[spotId]) {
      const target = TP_HCM_SPOTS_ARTICLES[spotId];
      setArticle(target);
      setCurrentView('article');
      setActiveTab('');
      setActiveLocation('tp-hcm');
      if (window.history && window.history.pushState) {
        window.history.pushState({}, '', `/bai-viet/${target.id}`);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // 2. Check in TP HCM news
    const tpHcmNews = TP_HCM_NEWS_LIST.find((n) => n.id === spotId);
    if (tpHcmNews) {
      handleSelectTpHcmNews(tpHcmNews);
      return;
    }

    // 3. Check in Vung Tau spots articles
    if (VUNG_TAU_SPOTS_ARTICLES[spotId]) {
      const target = VUNG_TAU_SPOTS_ARTICLES[spotId];
      setArticle(target);
      setCurrentView('article');
      setActiveTab('');
      setActiveLocation('vung-tau');
      if (window.history && window.history.pushState) {
        window.history.pushState({}, '', `/bai-viet/${target.id}`);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // 4. Check in Vung Tau news
    const vungTauNews = VUNG_TAU_NEWS_LIST.find((n) => n.id === spotId);
    if (vungTauNews) {
      handleSelectVungTauNews(vungTauNews);
      return;
    }

    // 5. Partial match in TP HCM spots
    const tpHcmMatchKey = Object.keys(TP_HCM_SPOTS_ARTICLES).find(
      (key) => spotId.includes(key) || key.includes(spotId)
    );
    if (tpHcmMatchKey) {
      const target = TP_HCM_SPOTS_ARTICLES[tpHcmMatchKey];
      setArticle(target);
      setCurrentView('article');
      setActiveTab('');
      setActiveLocation('tp-hcm');
      if (window.history && window.history.pushState) {
        window.history.pushState({}, '', `/bai-viet/${target.id}`);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // 6. Partial match in Vung Tau spots
    const vungTauMatchKey = Object.keys(VUNG_TAU_SPOTS_ARTICLES).find(
      (key) => spotId.includes(key) || key.includes(spotId)
    );
    const target = vungTauMatchKey ? VUNG_TAU_SPOTS_ARTICLES[vungTauMatchKey] : PRIMARY_ARTICLE_DATA;
    setArticle(target);
    setCurrentView('article');
    setActiveTab('');
    const isVungTauLoc = target.destination.region?.slug === 'vung-tau';
    setActiveLocation(isVungTauLoc ? 'vung-tau' : 'tp-hcm');
    if (window.history && window.history.pushState) {
      window.history.pushState({}, '', `/bai-viet/${target.id}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Open Vung Tau news article
  const handleSelectVungTauNews = (item: VungTauNewsItem) => {
    const articleData = createVungTauArticleData(item);
    setArticle(articleData);
    setCurrentView('article');
    setActiveTab('');
    setActiveLocation('vung-tau');
    if (window.history && window.history.pushState) {
      window.history.pushState({}, '', `/bai-viet/${item.id}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Open TP HCM news article
  const handleSelectTpHcmNews = (item: TpHcmNewsItem) => {
    const articleData = createTpHcmArticleData(item);
    setArticle(articleData);
    setCurrentView('article');
    setActiveTab('');
    setActiveLocation('tp-hcm');
    if (window.history && window.history.pushState) {
      window.history.pushState({}, '', `/bai-viet/${item.id}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectArticleById = (id: string) => {
    if (id === 'vung-tau') {
      updateSimulatedUrl('vung-tau-guide', '', 'vung-tau');
      return;
    }
    if (id === 'tp-hcm') {
      updateSimulatedUrl('tp-hcm-guide', '', 'tp-hcm');
      return;
    }
    const tpHcmItem = TP_HCM_NEWS_LIST.find((n) => n.id === id);
    if (tpHcmItem) {
      handleSelectTpHcmNews(tpHcmItem);
      return;
    }
    const vungTauItem = VUNG_TAU_NEWS_LIST.find((n) => n.id === id);
    if (vungTauItem) {
      handleSelectVungTauNews(vungTauItem);
      return;
    }
    handleSelectSpotArticle(id);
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
            activeLocation={activeLocation}
            onSelectTab={(tabId) => {
              const targetGuide = activeLocation === 'tp-hcm' ? 'tp-hcm-guide' : 'vung-tau-guide';
              updateSimulatedUrl(targetGuide, tabId, activeLocation);
            }}
            onNavigateToVungTauGuide={() => updateSimulatedUrl('vung-tau-guide', '', 'vung-tau')}
            onNavigateToTpHcmGuide={() => updateSimulatedUrl('tp-hcm-guide', '', 'tp-hcm')}
            onNavigateToArticle={() => {
              handleSelectTpHcmNews(TP_HCM_NEWS_LIST[0]);
            }}
            onNavigateToNews={handleNavigateToNews}
            onSelectLocation={(loc) => {
              setActiveLocation(loc);
              if (currentView === 'news-listing') {
                updateSimulatedUrl('news-listing', '', loc);
              } else if (loc === 'tp-hcm') {
                updateSimulatedUrl('tp-hcm-guide', '', 'tp-hcm');
              } else {
                updateSimulatedUrl('vung-tau-guide', '', 'vung-tau');
              }
            }}
          />

          {/* 3. NỘI DUNG CHÍNH */}
          <main className="pb-16 bg-[#FDFCF8]">
            {currentView === 'news-listing' ? (
              <NewsListingPage
                location={activeLocation}
                onChangeLocation={(loc) => {
                  setActiveLocation(loc);
                  updateSimulatedUrl('news-listing', '', loc);
                }}
                onSelectVungTauNews={handleSelectVungTauNews}
                onSelectTpHcmNews={handleSelectTpHcmNews}
                onNavigateBack={() => updateSimulatedUrl('article')}
              />
            ) : currentView === 'vung-tau-guide' ? (
              !activeTab || !VUNG_TAU_SUB_CATEGORIES[activeTab] ? (
                <VungTauGuidePage 
                  onNavigateBackToArticle={() => updateSimulatedUrl('article')}
                  onNavigateToTpHcmGuide={() => updateSimulatedUrl('tp-hcm-guide', '', 'tp-hcm')}
                  onSelectSpotArticle={handleSelectSpotArticle}
                  onSelectVungTauNews={handleSelectVungTauNews}
                  onNavigateToNews={handleNavigateToNews}
                />
              ) : (
                <SubCategoryListingPage
                  categoryData={VUNG_TAU_SUB_CATEGORIES[activeTab]}
                  destinationName="Vũng Tàu"
                  onSelectSubItem={(item) => {
                    handleSelectSpotArticle(item.id);
                  }}
                  onNavigateToNews={handleNavigateToNews}
                  onSelectVungTauNews={handleSelectVungTauNews}
                />
              )
            ) : currentView === 'tp-hcm-guide' ? (
              !activeTab || !TP_HCM_SUB_CATEGORIES[activeTab] ? (
                <TpHcmGuidePage 
                  onNavigateBackToArticle={() => updateSimulatedUrl('article')}
                  onNavigateToVungTauGuide={() => updateSimulatedUrl('vung-tau-guide', '', 'vung-tau')}
                  onSelectSpotArticle={handleSelectSpotArticle}
                  onSelectTpHcmNews={handleSelectTpHcmNews}
                  onNavigateToNews={handleNavigateToNews}
                />
              ) : (
                <SubCategoryListingPage
                  categoryData={TP_HCM_SUB_CATEGORIES[activeTab]}
                  destinationName="TP HCM"
                  onSelectSubItem={(item) => {
                    handleSelectSpotArticle(item.id);
                  }}
                  onNavigateToNews={handleNavigateToNews}
                  onSelectTpHcmNews={handleSelectTpHcmNews}
                />
              )
            ) : (
              <>
                <ArticleContent
                  article={article}
                  onJumpToComments={handleJumpToComments}
                  onNavigateToVungTauGuide={() => updateSimulatedUrl('vung-tau-guide', '', 'vung-tau')}
                  onNavigateToTpHcmGuide={() => updateSimulatedUrl('tp-hcm-guide', '', 'tp-hcm')}
                  onSelectSpotArticle={handleSelectSpotArticle}
                />

                {/* 4. TAGS, RECOMMENDATION SECTIONS & COMMENTS SECTION */}
                <ArticleFooterSections
                  article={article}
                  comments={article.comments}
                  onAddComment={handleAddComment}
                  onLikeComment={handleLikeComment}
                  onNavigateToNews={handleNavigateToNews}
                  onSelectArticleById={handleSelectArticleById}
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
