import React, { useState } from 'react';
import { 
  Sun, 
  Bus, 
  Hotel, 
  MapPin, 
  Calendar, 
  Utensils, 
  ShoppingBag, 
  Share2, 
  Bookmark, 
  MessageSquare, 
  ChevronRight, 
  ChevronLeft,
  ArrowLeft,
  CheckCircle2,
  Info,
  Clock,
  Sparkles,
  Camera,
  ThumbsUp,
  Send,
  ArrowRight,
  Compass,
  Tag,
  Newspaper
} from 'lucide-react';
import { CommentItem } from '../types';
import { VUNG_TAU_SUB_DESTINATIONS_LIST } from '../data/destinationArticles';
import { VUNG_TAU_NEWS_LIST, VungTauNewsItem } from '../data/vungTauNewsData';

interface VungTauGuidePageProps {
  onNavigateBackToArticle?: () => void;
  onNavigateToTpHcmGuide?: () => void;
  onSelectSpotArticle?: (spotId: string) => void;
  onSelectVungTauNews?: (item: VungTauNewsItem) => void;
  onNavigateToNews?: (loc: 'vung-tau' | 'tp-hcm') => void;
}

const INITIAL_VUNG_TAU_GUIDE_COMMENTS: CommentItem[] = [
  {
    id: 'cmt-vt-1',
    author: 'Khánh An',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80',
    time: '19/8/2026, 09:30',
    content: 'Cẩm nang Vũng Tàu quá chi tiết và hữu ích! Trải nghiệm đi tàu cao tốc từ bến Bạch Đằng ra Vũng Tàu vừa nhanh vừa ngắm cảnh sông biển cực thích. Lên ngọn Hải đăng ngắm hoàng hôn và ăn trứng lòng đào Cô Tiên thì tuyệt cú mèo!',
    likes: 64,
    replies: [
      {
        id: 'rep-vt-1',
        author: 'Hoàng Long',
        time: '19/8/2026, 10:15',
        content: 'Bạn ơi leo Tượng Chúa Kytô Vua nên đi vào buổi sáng hay chiều mát vậy ạ?',
        likes: 18
      },
      {
        id: 'rep-vt-2',
        author: 'Khánh An',
        time: '19/8/2026, 10:40',
        content: 'Nên leo từ 7h-9h sáng lúc trời râm mát nhé bạn, lên tới cánh tay Chúa gió biển mát rượi và chụp hình trời trong xanh nhất.',
        likes: 29
      }
    ]
  },
  {
    id: 'cmt-vt-2',
    author: 'Lê Thanh Thảo',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&h=100&q=80',
    time: '18/8/2026, 16:20',
    content: 'Bánh khọt Gốc Vú Sữa và lẩu cá đuối Trương Công Định ngon đúng chuẩn vị truyền thống. Bánh bông lan trứng muối Gốc Cột Điện mua về làm quà ai cũng khen tấm tắc.',
    likes: 51
  },
  {
    id: 'cmt-vt-3',
    author: 'Trần Quốc Bảo',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80',
    time: '17/8/2026, 11:05',
    content: 'Mũi Nghinh Phong với chiếc Cổng Trời lên hình ảo diệu thực sự. Đường bờ biển Bãi Trước Bãi Sau giờ làm lại sạch đẹp và hiện đại hơn rất nhiều.',
    likes: 42
  }
];

export const VungTauGuidePage: React.FC<VungTauGuidePageProps> = ({
  onNavigateBackToArticle,
  onNavigateToTpHcmGuide,
  onSelectSpotArticle,
  onSelectVungTauNews,
  onNavigateToNews
}) => {
  const [activeSection, setActiveSection] = useState('vung-tau-mua-nao-dep');
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  
  // Comments state
  const [comments, setComments] = useState<CommentItem[]>(INITIAL_VUNG_TAU_GUIDE_COMMENTS);
  const [newCommentText, setNewCommentText] = useState('');
  const [filterMode, setFilterMode] = useState<'latest' | 'popular'>('latest');

  // Vung Tau News pagination state (10 items per page)
  const [vungTauPage, setVungTauPage] = useState(1);
  const itemsPerPage = 10;
  const totalVungTauPages = Math.ceil(VUNG_TAU_NEWS_LIST.length / itemsPerPage);
  const displayedVungTauNews = VUNG_TAU_NEWS_LIST.slice((vungTauPage - 1) * itemsPerPage, vungTauPage * itemsPerPage);

  const sections = [
    { id: 'vung-tau-mua-nao-dep', title: 'Vũng Tàu mùa nào đẹp', icon: Sun },
    { id: 'di-chuyen-vung-tau', title: 'Di chuyển', icon: Bus },
    { id: 'khach-san-vung-tau', title: 'Khách sạn', icon: Hotel },
    { id: 'choi-dau-vung-tau', title: 'Chơi đâu', icon: MapPin },
    { id: 'lich-trinh-vung-tau', title: 'Lịch trình gợi ý', icon: Calendar },
    { id: 'dac-san-vung-tau', title: 'Đặc sản', icon: Utensils },
    { id: 'mua-qua-vung-tau', title: 'Mua gì làm quà', icon: ShoppingBag },
  ];

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const newComment: CommentItem = {
      id: `cmt-vt-${Date.now()}`,
      author: 'Bạn (Độc giả VnExpress)',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80',
      time: 'Vừa xong',
      content: newCommentText.trim(),
      likes: 0
    };

    setComments([newComment, ...comments]);
    setNewCommentText('');
  };

  return (
    <div className="bg-white min-h-screen font-sans text-stone-900 pb-20">
      {/* 1. TOP HEADER & BACK NAVIGATION */}
      <div className="bg-[#FAF9F5] border-b border-stone-200 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <button 
            onClick={onNavigateBackToArticle}
            className="flex items-center space-x-2 text-xs sm:text-sm font-bold text-stone-700 hover:text-red-700 transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Quay lại bài viết</span>
          </button>

          <div className="flex items-center space-x-3 text-xs text-stone-500 font-medium">
            <span className="flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5 text-stone-400" />
              <span>15 phút đọc</span>
            </span>
            <span>•</span>
            <span className="text-red-700 font-bold">Cẩm nang Vũng Tàu</span>
          </div>
        </div>
      </div>

      {/* 2. HERO ARTICLE HEADER */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-6 space-y-6">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-xs font-semibold text-stone-500 uppercase tracking-wider">
          <span className="hover:text-red-700 cursor-pointer">Du lịch</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <button 
            onClick={onNavigateToTpHcmGuide} 
            className="hover:text-red-700 font-bold transition cursor-pointer"
          >
            TP HCM
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-red-700 font-bold">Vũng Tàu</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-stone-700 font-bold">Cẩm nang</span>
        </nav>

        {/* Header Title Section */}
        <header className="space-y-4 border-b border-stone-200 pb-6">
          <div className="inline-flex items-center space-x-2 bg-red-50 text-red-800 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider border border-red-200">
            <Sparkles className="w-3.5 h-3.5 text-red-700" />
            <span>Cẩm nang du lịch phố biển 2026</span>
          </div>

          <h1 
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-stone-950 leading-[1.2] tracking-tight"
            style={{ fontFamily: "'Merriweather', serif" }}
          >
            Cẩm nang du lịch Vũng Tàu
          </h1>

          <p className="text-lg sm:text-xl text-stone-700 leading-relaxed font-normal">
            Thành phố biển xinh đẹp ngập tràn nắng gió kề cận TP HCM, nơi hội tụ Tượng Chúa Kytô Vua lớn nhất châu Á, Ngọn Hải đăng trăm tuổi, Mũi Nghinh Phong lộng gió và thiên đường ẩm thực hải sản trứ danh.
          </p>

          {/* Author & Meta Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 text-xs sm:text-sm text-stone-500 border-t border-stone-100">
            <div className="flex items-center space-x-2">
              <span className="font-bold text-stone-900">Ban Du Lịch VnExpress</span>
              <span>•</span>
              <time dateTime="2026-08-19">Thứ Tư, 19/8/2026, 08:30 (GMT+7)</time>
            </div>

            <div className="flex items-center space-x-3">
              <button 
                onClick={() => setLiked(!liked)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full border transition cursor-pointer ${
                  liked 
                    ? 'bg-red-50 border-red-200 text-red-700 font-bold' 
                    : 'border-stone-200 hover:bg-stone-50 text-stone-700'
                }`}
              >
                <ThumbsUp className={`w-4 h-4 ${liked ? 'fill-red-700 text-red-700' : ''}`} />
                <span>{liked ? 'Đã thích (3.8k)' : 'Thích (3.8k)'}</span>
              </button>

              <button 
                onClick={() => setBookmarked(!bookmarked)}
                className={`p-1.5 rounded-full border transition cursor-pointer ${
                  bookmarked 
                    ? 'bg-amber-50 border-amber-200 text-amber-700' 
                    : 'border-stone-200 hover:bg-stone-50 text-stone-600'
                }`}
                title="Lưu cẩm nang"
              >
                <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-amber-600' : ''}`} />
              </button>

              <button 
                className="p-1.5 rounded-full border border-stone-200 hover:bg-stone-50 text-stone-600 transition cursor-pointer"
                title="Chia sẻ"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Quick Table of Contents / Navigation Pills (Unpinned as requested) */}
        <nav 
          aria-label="Mục lục cẩm nang"
          className="bg-[#F2F0E8] p-3 sm:p-4 rounded-2xl border border-stone-300 shadow-xs"
        >
          <div className="flex items-center justify-between mb-2 px-1">
            <span className="text-xs font-black uppercase text-stone-700 tracking-wider flex items-center space-x-1.5">
              <Compass className="w-3.5 h-3.5 text-red-700" />
              <span>Nội dung cẩm nang</span>
            </span>
            <span className="text-[11px] text-stone-500 font-medium">7 mục khám phá</span>
          </div>

          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
            {sections.map((sec) => {
              const Icon = sec.icon;
              const isActive = activeSection === sec.id;
              return (
                <button
                  key={sec.id}
                  onClick={() => scrollToSection(sec.id)}
                  className={`px-3 py-1.5 rounded-full font-bold whitespace-nowrap transition flex items-center space-x-1.5 cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-red-700 text-white shadow-xs'
                      : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{sec.title}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* 3. MAIN EDITORIAL CONTENT SECTIONS */}
        <article className="space-y-12 text-stone-800 text-base sm:text-lg leading-relaxed pt-4 font-serif">
          
          {/* SECTION 1: MÙA NÀO ĐẸP */}
          <section id="vung-tau-mua-nao-dep" className="space-y-4 scroll-mt-20">
            <div className="flex items-center space-x-3 pb-2 border-b-2 border-red-700">
              <div className="w-8 h-8 rounded-lg bg-red-700 text-white flex items-center justify-center font-bold text-sm shrink-0">
                1
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-950 font-sans">
                Vũng Tàu mùa nào đẹp
              </h2>
            </div>

            <p>
              Vũng Tàu thuộc vùng khí hậu nhiệt đới gió mùa ven biển với hai mùa rõ rệt: <strong className="text-stone-950 font-semibold">mùa khô (từ tháng 11 đến tháng 4 năm sau)</strong> và <strong className="text-stone-950 font-semibold">mùa mưa (từ tháng 5 đến tháng 10)</strong>. Nhiệt độ trung bình khoảng 27 độ C, biển êm và nắng ấm quanh năm.
            </p>

            <div className="bg-amber-50/80 border-l-4 border-amber-600 p-4 rounded-r-xl font-sans text-sm text-stone-800 my-4 space-y-1">
              <div className="font-bold text-amber-900 flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-700" />
                <span>Thời điểm lý tưởng: Quanh năm, đẹp nhất từ tháng 11 đến tháng 4</span>
              </div>
              <p>
                Mùa khô biển lặng, sóng êm, nước biển trong xanh rất thích hợp để tắm biển Bãi Sau, leo núi ngắm hoàng hôn Hải đăng và tham gia các hoạt động thể thao mạo hiểm dưới nước.
              </p>
            </div>

            <figure className="my-6 space-y-2">
              <img 
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80" 
                alt="Bờ biển Vũng Tàu rực rỡ dưới ánh nắng" 
                className="w-full h-72 sm:h-96 object-cover rounded-2xl border border-stone-200"
              />
              <figcaption className="text-xs text-stone-500 font-sans text-center italic">
                Tượng Chúa Kytô Vua và cảnh quan biển trời Vũng Tàu nhìn từ trên cao. Ảnh: VnExpress
              </figcaption>
            </figure>
          </section>

          {/* SECTION 2: DI CHUYỂN */}
          <section id="di-chuyen-vung-tau" className="space-y-4 scroll-mt-20">
            <div className="flex items-center space-x-3 pb-2 border-b-2 border-red-700">
              <div className="w-8 h-8 rounded-lg bg-red-700 text-white flex items-center justify-center font-bold text-sm shrink-0">
                2
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-950 font-sans">
                Di chuyển đến Vũng Tàu
              </h2>
            </div>

            <p>
              Cách TP HCM chỉ khoảng 100km, du khách có nhiều lựa chọn di chuyển cực kỳ thuận tiện:
            </p>

            <ul className="list-disc pl-6 space-y-2 text-base">
              <li>
                <strong>Tàu cao tốc đường thủy:</strong> Từ bến Bạch Đằng (Quận 1, TP HCM) đến bến Hồ Mây (Vũng Tàu) chỉ mất 2 giờ lướt sóng ngắm sông Sài Gòn và biển Cần Giờ, giá vé từ 320.000 - 380.000 VNĐ.
              </li>
              <li>
                <strong>Xe Limousine cao cấp:</strong> Tuyến cao tốc Long Thành - Dầu Giây chỉ mất khoảng 2 giờ di chuyển, xe đưa đón tận nơi (Hoa Mai, Toàn Thắng, Huy Hoàng...).
              </li>
              <li>
                <strong>Phượt xe máy:</strong> Đi theo hướng phà Cát Lái qua Nhơn Trạch (Đồng Nai) hoặc Quốc lộ 51, hành trình khoảng 2,5 - 3 giờ với cảnh quan làng quê và rừng cao su thoáng đãng.
              </li>
            </ul>

            <figure className="my-6 space-y-2">
              <img 
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80" 
                alt="Cung đường biển Vũng Tàu rợp bóng hoa sứ" 
                className="w-full h-72 sm:h-96 object-cover rounded-2xl border border-stone-200"
              />
              <figcaption className="text-xs text-stone-500 font-sans text-center italic">
                Cung đường ven biển Hạ Long - Trần Phú uốn lượn ôm sát chân núi và biển cả. Ảnh: VnExpress
              </figcaption>
            </figure>
          </section>

          {/* SECTION 3: KHÁCH SẠN */}
          <section id="khach-san-vung-tau" className="space-y-4 scroll-mt-20">
            <div className="flex items-center space-x-3 pb-2 border-b-2 border-red-700">
              <div className="w-8 h-8 rounded-lg bg-red-700 text-white flex items-center justify-center font-bold text-sm shrink-0">
                3
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-950 font-sans">
                Khách sạn & Lưu trú
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans text-sm my-4">
              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-1.5">
                <span className="text-xs font-bold uppercase text-red-700">Resort Hoàng gia 5 sao</span>
                <h3 className="font-bold text-stone-900 text-base">The Imperial Hotel Vung Tau</h3>
                <p className="text-stone-600 text-xs">Phong cách kiến trúc Victoria Anh cổ điển tọa lạc tại Bãi Sau, sở hữu hồ bơi sát biển và cầu bộ hành độc quyền ra bãi cát.</p>
              </div>
              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-1.5">
                <span className="text-xs font-bold uppercase text-red-700">Resort Nghỉ dưỡng Bãi Dâu</span>
                <h3 className="font-bold text-stone-900 text-base">Marina Bay Vung Tau Resort</h3>
                <p className="text-stone-600 text-xs">Resort 5 sao biệt lập ôm trọn bờ biển Trần Phú với hồ bơi vô cực ngắm trọn vẹn ánh hoàng hôn đỏ rực buông xuống biển.</p>
              </div>
            </div>
          </section>

          {/* SECTION 4: CHƠI ĐÂU */}
          <section id="choi-dau-vung-tau" className="space-y-4 scroll-mt-20">
            <div className="flex items-center space-x-3 pb-2 border-b-2 border-red-700">
              <div className="w-8 h-8 rounded-lg bg-red-700 text-white flex items-center justify-center font-bold text-sm shrink-0">
                4
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-950 font-sans">
                Chơi đâu tại Vũng Tàu
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-stone-900 font-sans">1. Tượng Chúa Kytô Vua (Núi Nhỏ)</h3>
                <p className="text-stone-700">Tượng Chúa lớn nhất châu Á cao 32m, vượt qua 811 bậc thang leo núi và 133 bậc xoắn ốc để đứng trên đôi tay Chúa đón gió biển.</p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-stone-900 font-sans">2. Ngọn Hải đăng Vũng Tàu</h3>
                <p className="text-stone-700">Ngọn hải đăng 160 năm tuổi cổ kính nhất Việt Nam với cung đường hoa giấy rực rỡ và quán sữa chua Cô Tiên nức tiếng.</p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-stone-900 font-sans">3. Mũi Nghinh Phong & Cổng Trời</h3>
                <p className="text-stone-700">Mũi đất đón gió bốn mùa với chiếc Cổng Trời rêu phong mở ra góc nhìn ngút ngàn sóng vỗ đẹp như phim điện ảnh.</p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-stone-900 font-sans">4. Bạch Dinh (Villa Blanche)</h3>
                <p className="text-stone-700">Dinh thự Pháp cổ 120 năm tuổi giữa rừng hoa sứ cổ thụ sườn Núi Lớn soi bóng bãi Trước thanh bình.</p>
              </div>
            </div>

            <figure className="my-6 space-y-2">
              <img 
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80" 
                alt="Mũi Nghinh Phong đón gió biển Vũng Tàu" 
                className="w-full h-72 sm:h-96 object-cover rounded-2xl border border-stone-200"
              />
              <figcaption className="text-xs text-stone-500 font-sans text-center italic">
                Mũi Nghinh Phong vươn mình ra biển lớn đón trọn làn gió mát lành. Ảnh: VnExpress
              </figcaption>
            </figure>
          </section>

          {/* SECTION 5: LỊCH TRÌNH */}
          <section id="lich-trinh-vung-tau" className="space-y-4 scroll-mt-20">
            <div className="flex items-center space-x-3 pb-2 border-b-2 border-red-700">
              <div className="w-8 h-8 rounded-lg bg-red-700 text-white flex items-center justify-center font-bold text-sm shrink-0">
                5
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-950 font-sans">
                Lịch trình 2 ngày 1 đêm gợi ý
              </h2>
            </div>

            <div className="space-y-4 font-sans text-sm">
              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200">
                <h3 className="font-bold text-stone-900 text-base mb-1 text-red-700">Ngày 1: Chinh phục Tượng Chúa & Ngắm hoàng hôn Hải đăng</h3>
                <p className="text-stone-700">Sáng từ TP HCM đến Vũng Tàu, ăn bánh khọt Gốc Vú Sữa. Chiều chinh phục Tượng Chúa Kytô Vua và lên Hải đăng ngắm hoàng hôn. Tối ăn lẩu cá đuối Trương Công Định và dạo chợ đêm hải sản.</p>
              </div>

              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200">
                <h3 className="font-bold text-stone-900 text-base mb-1 text-red-700">Ngày 2: Đón bình minh Mũi Nghinh Phong & Tham quan Bạch Dinh</h3>
                <p className="text-stone-700">Sáng sớm đón bình minh tại Cổng Trời Mũi Nghinh Phong và tắm biển Bãi Sau. Ăn sáng bánh hỏi thịt nướng, tham quan Bạch Dinh. Mua bánh bông lan trứng muối Gốc Cột Điện làm quà và trở về TP HCM.</p>
              </div>
            </div>
          </section>

          {/* SECTION 6: ĐẶC SẢN */}
          <section id="dac-san-vung-tau" className="space-y-4 scroll-mt-20">
            <div className="flex items-center space-x-3 pb-2 border-b-2 border-red-700">
              <div className="w-8 h-8 rounded-lg bg-red-700 text-white flex items-center justify-center font-bold text-sm shrink-0">
                6
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-950 font-sans">
                Đặc sản ẩm thực phố biển
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans text-sm my-4">
              <div className="p-4 bg-red-50/50 rounded-xl border border-red-100 space-y-1">
                <h3 className="font-bold text-red-900 text-base">Bánh khọt tôm tươi</h3>
                <p className="text-stone-700 text-xs">Vỏ bánh giòn rụm vàng ươm, nhân tôm biển tươi ngọt ăn cùng đu đủ bào chua ngọt và rổ rau rừng thanh mát.</p>
              </div>
              <div className="p-4 bg-red-50/50 rounded-xl border border-red-100 space-y-1">
                <h3 className="font-bold text-red-900 text-base">Lẩu cá đuối măng chua</h3>
                <p className="text-stone-700 text-xs">Thịt cá đuối tươi săn chắc, sụn giòn sần sật ninh cùng nước dùng măng chua lá giang chua ngọt cay nồng sưởi ấm đêm biển.</p>
              </div>
              <div className="p-4 bg-red-50/50 rounded-xl border border-red-100 space-y-1">
                <h3 className="font-bold text-red-900 text-base">Bánh bông lan trứng muối</h3>
                <p className="text-stone-700 text-xs">Bánh nướng lò than xốp mềm thơm phức mùi bơ sữa, kết hợp vị mặn bùi của trứng muối và chà bông béo ngậy.</p>
              </div>
              <div className="p-4 bg-red-50/50 rounded-xl border border-red-100 space-y-1">
                <h3 className="font-bold text-red-900 text-base">Hải sản tươi sống</h3>
                <p className="text-stone-700 text-xs">Tôm tích rang muối, ghẹ hấp bia, ốc hương sốt trứng muối, sò dương nướng mỡ hành tươi rói đánh bắt trong ngày.</p>
              </div>
            </div>
          </section>

          {/* SECTION 7: MUA GÌ LÀM QUÀ */}
          <section id="mua-qua-vung-tau" className="space-y-4 scroll-mt-20">
            <div className="flex items-center space-x-3 pb-2 border-b-2 border-red-700">
              <div className="w-8 h-8 rounded-lg bg-red-700 text-white flex items-center justify-center font-bold text-sm shrink-0">
                7
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-950 font-sans">
                Mua gì làm quà khi đến Vũng Tàu
              </h2>
            </div>

            <p>
              Đừng quên mang về: Bánh bông lan trứng muối Gốc Cột Điện, Chả cá thu Vũng Tàu dai ngọt, Mực một nắng Côn Đảo - Vũng Tàu, và Nước mắm cá cơm nguyên chất thơm nồng hương vị biển.
            </p>
          </section>
        </article>

        {/* 4. READER COMMENTS SECTION */}
        <section className="pt-12 border-t border-stone-200 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <MessageSquare className="w-5 h-5 text-red-700" />
              <h2 className="text-xl font-bold text-stone-900">Ý kiến độc giả ({comments.length})</h2>
            </div>

            <div className="flex items-center space-x-2 text-xs font-semibold">
              <button 
                onClick={() => setFilterMode('latest')}
                className={`px-3 py-1 rounded-full cursor-pointer transition ${filterMode === 'latest' ? 'bg-red-700 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}
              >
                Mới nhất
              </button>
              <button 
                onClick={() => setFilterMode('popular')}
                className={`px-3 py-1 rounded-full cursor-pointer transition ${filterMode === 'popular' ? 'bg-red-700 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}
              >
                Quan tâm nhất
              </button>
            </div>
          </div>

          {/* New Comment Input Box */}
          <form onSubmit={handleAddComment} className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-3">
            <textarea
              value={newCommentText}
              onChange={(e) => setNewCommentText(e.target.value)}
              placeholder="Chia sẻ cảm nhận hoặc kinh nghiệm du lịch Vũng Tàu của bạn..."
              rows={3}
              className="w-full bg-white border border-stone-300 rounded-xl p-3 text-sm focus:outline-none focus:border-red-700 text-stone-800"
            />
            <div className="flex justify-end">
              <button 
                type="submit"
                className="bg-red-700 hover:bg-red-800 text-white font-bold text-xs px-5 py-2 rounded-full flex items-center space-x-1.5 transition cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Gửi bình luận</span>
              </button>
            </div>
          </form>

          {/* Comment List */}
          <div className="space-y-4">
            {comments.map((cmt) => (
              <div key={cmt.id} className="p-4 bg-stone-50 rounded-2xl border border-stone-100 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <img src={cmt.avatar} alt={cmt.author} className="w-8 h-8 rounded-full object-cover" />
                    <div>
                      <h3 className="text-xs font-bold text-stone-900">{cmt.author}</h3>
                      <p className="text-[10px] text-stone-500">{cmt.time}</p>
                    </div>
                  </div>
                  <button className="flex items-center space-x-1 text-xs text-stone-500 hover:text-red-700 cursor-pointer">
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{cmt.likes}</span>
                  </button>
                </div>
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed pl-10">
                  {cmt.content}
                </p>
                {cmt.replies && cmt.replies.length > 0 && (
                  <div className="ml-10 mt-3 pt-3 border-t border-stone-200 space-y-3">
                    {cmt.replies.map((rep) => (
                      <div key={rep.id} className="bg-white p-3 rounded-xl border border-stone-100 space-y-1">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-bold text-stone-900">{rep.author}</h4>
                          <span className="text-[10px] text-stone-400">{rep.time}</span>
                        </div>
                        <p className="text-xs text-stone-600">{rep.content}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 5. CÁC ĐỊA ĐIỂM DU LỊCH TRONG VŨNG TÀU */}
        <section className="pt-10 border-t border-stone-200 space-y-6">
          <div className="flex items-center justify-between pb-2 border-b-2 border-red-700">
            <h2 className="text-xl sm:text-2xl font-black text-stone-900 flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-red-700" />
              <span>Các địa điểm du lịch tại Vũng Tàu</span>
            </h2>
            <span className="text-xs text-stone-500 font-medium">Danh thắng nổi bật</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {VUNG_TAU_SUB_DESTINATIONS_LIST.map((item) => (
              <div 
                key={item.id}
                onClick={() => onSelectSpotArticle && onSelectSpotArticle(item.id)}
                className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition group cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
                    />
                    <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-xs text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded-md">
                      {item.tag}
                    </div>
                  </div>

                  <div className="p-4 space-y-2">
                    <h3 className="font-bold text-stone-900 group-hover:text-red-700 transition text-sm sm:text-base line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-1 flex items-center justify-between text-xs text-red-700 font-bold border-t border-stone-50">
                  <span>Đọc bài chi tiết</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. TIN TỨC DU LỊCH VŨNG TÀU */}
        <section className="pt-10 border-t border-stone-200 space-y-6">
          <div className="flex items-center justify-between pb-2 border-b-2 border-red-700">
            <h2 className="text-xl sm:text-2xl font-black text-stone-900 flex items-center space-x-2">
              <Newspaper className="w-5 h-5 text-red-700" />
              <span>Tin tức Du lịch Vũng Tàu</span>
            </h2>
            <button
              onClick={() => onNavigateToNews && onNavigateToNews('vung-tau')}
              className="text-xs font-bold text-red-700 hover:text-red-800 flex items-center space-x-1 cursor-pointer"
            >
              <span>Xem thêm</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-4">
            {displayedVungTauNews.map((news) => (
              <div 
                key={news.id}
                onClick={() => onSelectVungTauNews && onSelectVungTauNews(news)}
                className="bg-stone-50 hover:bg-stone-100 p-3 sm:p-4 rounded-2xl border border-stone-200 transition cursor-pointer flex flex-col sm:flex-row gap-4 group"
              >
                <img 
                  src={news.image} 
                  alt={news.title}
                  className="w-full sm:w-44 h-32 object-cover rounded-xl shrink-0 group-hover:opacity-90 transition"
                />
                <div className="flex flex-col justify-between space-y-2 flex-1">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 text-[11px] text-stone-500 font-medium">
                      <span className="text-red-700 font-bold">{news.category}</span>
                      <span>•</span>
                      <span>{news.publishDate}</span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-stone-900 group-hover:text-red-700 transition leading-snug line-clamp-2">
                      {news.title}
                    </h3>
                    <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed font-sans">
                      {news.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-stone-500 font-medium pt-1 border-t border-stone-200/60">
                    <span>Tác giả: {news.author}</span>
                    <span className="text-red-700 font-bold group-hover:translate-x-0.5 transition flex items-center space-x-1">
                      <span>Đọc bài</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalVungTauPages > 1 && (
            <div className="flex items-center justify-center space-x-2 pt-4">
              <button
                disabled={vungTauPage === 1}
                onClick={() => setVungTauPage(p => Math.max(1, p - 1))}
                className="p-2 rounded-lg border border-stone-200 disabled:opacity-30 hover:bg-stone-50 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-bold text-stone-700 px-3">
                Trang {vungTauPage} / {totalVungTauPages}
              </span>
              <button
                disabled={vungTauPage === totalVungTauPages}
                onClick={() => setVungTauPage(p => Math.min(totalVungTauPages, p + 1))}
                className="p-2 rounded-lg border border-stone-200 disabled:opacity-30 hover:bg-stone-50 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </section>

      </div>
    </div>
  );
};
