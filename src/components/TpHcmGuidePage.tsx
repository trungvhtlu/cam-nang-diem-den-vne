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
import { TP_HCM_SUB_DESTINATIONS_LIST } from '../data/tpHcmSubDestinationsData';
import { TP_HCM_NEWS_LIST, TpHcmNewsItem } from '../data/tpHcmNewsData';

interface TpHcmGuidePageProps {
  onNavigateBackToArticle?: () => void;
  onNavigateToVungTauGuide?: () => void;
  onSelectSpotArticle?: (spotId: string) => void;
  onSelectTpHcmNews?: (item: TpHcmNewsItem) => void;
  onNavigateToNews?: (loc: 'vung-tau' | 'tp-hcm') => void;
}

const INITIAL_TP_HCM_GUIDE_COMMENTS: CommentItem[] = [
  {
    id: 'cmt-tphcm-1',
    author: 'Nguyễn Hải Đăng',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80',
    time: '19/8/2026, 09:15',
    content: 'Cẩm nang TP HCM viết rất chi tiết và thiết thực! Trải nghiệm ngồi du thuyền Saigon Waterbus ngắm hoàng hôn buông xuống sông Sài Gòn và Landmark 81 cực kỳ mãn nhãn. Ẩm thực cơm tấm và bánh mì ở đây thì đỉnh của chóp.',
    likes: 58,
    replies: [
      {
        id: 'rep-tphcm-1',
        author: 'Lê Thu Hương',
        time: '19/8/2026, 10:00',
        content: 'Cho em hỏi từ trung tâm Quận 1 đi xe buýt đường sông Waterbus sang Landmark 81 có mất nhiều thời gian không ạ?',
        likes: 14
      },
      {
        id: 'rep-tphcm-2',
        author: 'Nguyễn Hải Đăng',
        time: '19/8/2026, 10:20',
        content: 'Chỉ mất tầm 20-30 phút thôi bạn nhé, gió sông mát rượi, chụp hình trên boong tàu bao đẹp luôn.',
        likes: 22
      }
    ]
  },
  {
    id: 'cmt-tphcm-2',
    author: 'Phạm Minh Trí',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&h=100&q=80',
    time: '18/8/2026, 15:40',
    content: 'Dinh Độc Lập và Bưu điện Trung tâm là 2 điểm đến nhất định phải ghé. Kiến trúc di sản được bảo tồn rất tốt, đứng góc nào chụp ảnh cũng ra chất vintage Sài Gòn xưa.',
    likes: 47
  },
  {
    id: 'cmt-tphcm-3',
    author: 'Đỗ Thảo Vy',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80',
    time: '17/8/2026, 14:10',
    content: 'Phố ốc Vĩnh Khánh và hủ tiếu Nam Vang ăn ngon quên lối về! Sau chuyến đi TP HCM cuối tuần kết hợp đi tàu cao tốc sang Vũng Tàu tắm biển thì quá hoàn hảo.',
    likes: 36
  }
];

export const TpHcmGuidePage: React.FC<TpHcmGuidePageProps> = ({
  onNavigateBackToArticle,
  onNavigateToVungTauGuide,
  onSelectSpotArticle,
  onSelectTpHcmNews,
  onNavigateToNews
}) => {
  const [activeSection, setActiveSection] = useState('tp-hcm-mua-nao-dep');
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  
  // Comments state
  const [comments, setComments] = useState<CommentItem[]>(INITIAL_TP_HCM_GUIDE_COMMENTS);
  const [newCommentText, setNewCommentText] = useState('');
  const [filterMode, setFilterMode] = useState<'latest' | 'popular'>('latest');

  // TP HCM News pagination state (10 items per page)
  const [tpHcmPage, setTpHcmPage] = useState(1);
  const itemsPerPage = 10;
  const totalTpHcmPages = Math.ceil(TP_HCM_NEWS_LIST.length / itemsPerPage);
  const displayedTpHcmNews = TP_HCM_NEWS_LIST.slice((tpHcmPage - 1) * itemsPerPage, tpHcmPage * itemsPerPage);

  const sections = [
    { id: 'tp-hcm-mua-nao-dep', title: 'TP HCM mùa nào đẹp', icon: Sun },
    { id: 'di-chuyen-tp-hcm', title: 'Di chuyển', icon: Bus },
    { id: 'khach-san-tp-hcm', title: 'Khách sạn', icon: Hotel },
    { id: 'choi-dau-tp-hcm', title: 'Chơi đâu', icon: MapPin },
    { id: 'lich-trinh-tp-hcm', title: 'Lịch trình gợi ý', icon: Calendar },
    { id: 'dac-san-tp-hcm', title: 'Đặc sản', icon: Utensils },
    { id: 'mua-qua-tp-hcm', title: 'Mua gì làm quà', icon: ShoppingBag },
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
      id: `cmt-tphcm-${Date.now()}`,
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
              <span>18 phút đọc</span>
            </span>
            <span>•</span>
            <span className="text-red-700 font-bold">Cẩm nang TP HCM</span>
          </div>
        </div>
      </div>

      {/* 2. HERO ARTICLE HEADER */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-6 space-y-6">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-xs font-semibold text-stone-500 uppercase tracking-wider">
          <span className="hover:text-red-700 cursor-pointer">Du lịch</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-red-700 font-bold">TP HCM</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-stone-700 font-bold">Cẩm nang</span>
        </nav>

        {/* Header Title Section */}
        <header className="space-y-4 border-b border-stone-200 pb-6">
          <div className="inline-flex items-center space-x-2 bg-red-50 text-red-800 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider border border-red-200">
            <Sparkles className="w-3.5 h-3.5 text-red-700" />
            <span>Cẩm nang du lịch toàn diện 2026</span>
          </div>

          <h1 
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-stone-950 leading-[1.2] tracking-tight"
            style={{ fontFamily: "'Merriweather', serif" }}
          >
            Cẩm nang du lịch TP HCM
          </h1>

          <p className="text-lg sm:text-xl text-stone-700 leading-relaxed font-normal">
            TP HCM (Sài Gòn) - trung tâm kinh tế, văn hóa và giải trí sôi động nhất Việt Nam, nơi giao thoa tuyệt đẹp giữa di sản kiến trúc hơn 300 năm, nhịp sống đô thị hiện đại và thiên đường ẩm thực bất tận.
          </p>

          {/* Author & Meta Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 text-xs sm:text-sm text-stone-500 border-t border-stone-100">
            <div className="flex items-center space-x-2">
              <span className="font-bold text-stone-900">Ban Du Lịch VnExpress</span>
              <span>•</span>
              <time dateTime="2026-08-19">Thứ Tư, 19/8/2026, 08:00 (GMT+7)</time>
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
                <span>{liked ? 'Đã thích (4.2k)' : 'Thích (4.2k)'}</span>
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
          <section id="tp-hcm-mua-nao-dep" className="space-y-4 scroll-mt-20">
            <div className="flex items-center space-x-3 pb-2 border-b-2 border-red-700">
              <div className="w-8 h-8 rounded-lg bg-red-700 text-white flex items-center justify-center font-bold text-sm shrink-0">
                1
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-950 font-sans">
                TP HCM mùa nào đẹp
              </h2>
            </div>

            <p>
              TP HCM mang đặc trưng khí hậu nhiệt đới gió mùa phương Nam với hai mùa rõ rệt: <strong className="text-stone-950 font-semibold">mùa khô (từ tháng 12 đến tháng 4 năm sau)</strong> và <strong className="text-stone-950 font-semibold">mùa mưa (từ tháng 5 đến tháng 11)</strong>. Nền nhiệt trung hòa trung bình từ 27 - 32 độ C, nắng ấm rực rỡ quanh năm.
            </p>

            <div className="bg-amber-50/80 border-l-4 border-amber-600 p-4 rounded-r-xl font-sans text-sm text-stone-800 my-4 space-y-1">
              <div className="font-bold text-amber-900 flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-700" />
                <span>Thời điểm vàng: Tháng 12 đến tháng 4 hàng năm</span>
              </div>
              <p>
                Đây là lúc thời tiết Sài Gòn dễ chịu nhất, không khí mát mẻ về đêm và sáng sớm. Các dịp lễ Giáng sinh, Tết Dương lịch và Tết Nguyên đán ngập tràn hoa xuân trên phố đi bộ Nguyễn Huệ, đường hoa Bến Bình Đông và các trung tâm thương mại lộng lẫy.
              </p>
            </div>

            <figure className="my-6 space-y-2">
              <img 
                src="https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1200&q=80" 
                alt="Dinh Độc Lập và trung tâm TP HCM rực rỡ nắng vàng" 
                className="w-full h-72 sm:h-96 object-cover rounded-2xl border border-stone-200"
              />
              <figcaption className="text-xs text-stone-500 font-sans text-center italic">
                Dinh Độc Lập rợp bóng cây xanh mát rượi giữa lòng TP HCM. Ảnh: VnExpress
              </figcaption>
            </figure>
          </section>

          {/* SECTION 2: DI CHUYỂN */}
          <section id="di-chuyen-tp-hcm" className="space-y-4 scroll-mt-20">
            <div className="flex items-center space-x-3 pb-2 border-b-2 border-red-700">
              <div className="w-8 h-8 rounded-lg bg-red-700 text-white flex items-center justify-center font-bold text-sm shrink-0">
                2
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-950 font-sans">
                Di chuyển đến TP HCM & Đi lại nội đô
              </h2>
            </div>

            <p>
              Là đầu mối giao thông lớn nhất cả nước, du khách có thể dễ dàng đến TP HCM bằng đường hàng không, đường sắt hay đường bộ:
            </p>

            <ul className="list-disc pl-6 space-y-2 text-base">
              <li>
                <strong>Đường hàng không:</strong> Sân bay quốc tế Tân Sơn Nhất (SGN) kết nối hàng trăm chuyến bay nội địa và quốc tế mỗi ngày từ Hà Nội, Đà Nẵng, Phú Quốc, Nha Trang...
              </li>
              <li>
                <strong>Đường sắt:</strong> Ga Sài Gòn (Quận 3) là ga cuối của tuyến đường sắt Bắc - Nam, thích hợp cho du khách thích ngắm cảnh dọc đất nước.
              </li>
              <li>
                <strong>Tàu cao tốc Sài Gòn - Vũng Tàu:</strong> Xuất phát từ bến Bạch Đằng (Quận 1) đi Vũng Tàu chỉ mất 2 giờ lướt sóng ngắm sông biển.
              </li>
              <li>
                <strong>Đi lại nội đô:</strong> Tuyến Metro Bến Thành - Suối Tiên hiện đại, buýt đường sông Saigon Waterbus, xe bus hai tầng Hop-on Hop-off, cùng mạng lưới Grab/Taxi túc trực 24/7.
              </li>
            </ul>

            <figure className="my-6 space-y-2">
              <img 
                src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80" 
                alt="Saigon Waterbus trên sông Sài Gòn" 
                className="w-full h-72 sm:h-96 object-cover rounded-2xl border border-stone-200"
              />
              <figcaption className="text-xs text-stone-500 font-sans text-center italic">
                Saigon Waterbus lướt sóng ngắm toàn cảnh các tòa nhà chọc trời từ mặt nước. Ảnh: VnExpress
              </figcaption>
            </figure>
          </section>

          {/* SECTION 3: KHÁCH SẠN */}
          <section id="khach-san-tp-hcm" className="space-y-4 scroll-mt-20">
            <div className="flex items-center space-x-3 pb-2 border-b-2 border-red-700">
              <div className="w-8 h-8 rounded-lg bg-red-700 text-white flex items-center justify-center font-bold text-sm shrink-0">
                3
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-950 font-sans">
                Khách sạn & Lưu trú
              </h2>
            </div>

            <p>
              Hệ thống lưu trú tại TP HCM vô cùng đa dạng, từ các khách sạn 5-6 sao đẳng cấp quốc tế đến các khách sạn boutique di sản mang phong cách vintage:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans text-sm my-4">
              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-1.5">
                <span className="text-xs font-bold uppercase text-red-700">Khách sạn Di sản 5 sao</span>
                <h3 className="font-bold text-stone-900 text-base">Caravelle Saigon / Continental</h3>
                <p className="text-stone-600 text-xs">Vị trí đắc địa cạnh Nhà hát Thành phố, kiến trúc cổ điển Pháp và quầy bar tầng thượng ngắm trung tâm Quận 1.</p>
              </div>
              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-1.5">
                <span className="text-xs font-bold uppercase text-red-700">Siêu sang trọng bậc nhất</span>
                <h3 className="font-bold text-stone-900 text-base">The Reverie Saigon (Times Square)</h3>
                <p className="text-stone-600 text-xs">Khách sạn 6 sao phong cách hoàng gia Ý tráng lệ tọa lạc trên đại lộ Nguyễn Huệ với dịch vụ thượng lưu đỉnh cao.</p>
              </div>
            </div>
          </section>

          {/* SECTION 4: CHƠI ĐÂU */}
          <section id="choi-dau-tp-hcm" className="space-y-4 scroll-mt-20">
            <div className="flex items-center space-x-3 pb-2 border-b-2 border-red-700">
              <div className="w-8 h-8 rounded-lg bg-red-700 text-white flex items-center justify-center font-bold text-sm shrink-0">
                4
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-950 font-sans">
                Chơi đâu tại TP HCM
              </h2>
            </div>

            <p>
              TP HCM sở hữu hàng loạt di tích lịch sử, công trình kiến trúc biểu tượng và tổ hợp giải trí sôi động:
            </p>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-stone-900 font-sans">1. Dinh Độc Lập (Hội trường Thống Nhất)</h3>
                <p className="text-stone-700">Di tích lịch sử quốc gia đặc biệt giữa trung tâm Quận 1, nơi lưu dấu những sự kiện trọng đại của lịch sử dân tộc.</p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-stone-900 font-sans">2. Bưu điện Trung tâm & Nhà thờ Đức Bà</h3>
                <p className="text-stone-700">Cụm công trình kiến trúc Gothic và Pháp cổ kính hơn 130 năm tuổi, góc check-in kinh điển của mọi du khách.</p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-stone-900 font-sans">3. Landmark 81 SkyView</h3>
                <p className="text-stone-700">Đài quan sát cao nhất Việt Nam ở tầng 81, cho góc nhìn 360 độ bao trọn toàn cảnh đại đô thị lung linh từ độ cao 400m.</p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-stone-900 font-sans">4. Địa đạo Củ Chi</h3>
                <p className="text-stone-700">Kỳ tích trong lòng đất với hệ thống đường hầm ngầm dài hơn 250km được du khách quốc tế vô cùng ngưỡng mộ.</p>
              </div>
            </div>

            <figure className="my-6 space-y-2">
              <img 
                src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80" 
                alt="Landmark 81 vươn mình kiêu hãnh bên dòng sông Sài Gòn" 
                className="w-full h-72 sm:h-96 object-cover rounded-2xl border border-stone-200"
              />
              <figcaption className="text-xs text-stone-500 font-sans text-center italic">
                Landmark 81 - Tòa tháp cao nhất Việt Nam biểu tượng cho sự phát triển hiện đại của TP HCM. Ảnh: VnExpress
              </figcaption>
            </figure>
          </section>

          {/* SECTION 5: LỊCH TRÌNH */}
          <section id="lich-trinh-tp-hcm" className="space-y-4 scroll-mt-20">
            <div className="flex items-center space-x-3 pb-2 border-b-2 border-red-700">
              <div className="w-8 h-8 rounded-lg bg-red-700 text-white flex items-center justify-center font-bold text-sm shrink-0">
                5
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-950 font-sans">
                Lịch trình 3 ngày 2 đêm gợi ý
              </h2>
            </div>

            <div className="space-y-4 font-sans text-sm">
              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200">
                <h3 className="font-bold text-stone-900 text-base mb-1 text-red-700">Ngày 1: Di sản Văn hóa & Nhịp sống Sài Gòn</h3>
                <p className="text-stone-700">Sáng tham quan Dinh Độc Lập, Bưu điện Trung tâm, Đường sách Nguyễn Văn Bình. Chiều đi buýt đường sông Waterbus ngắm Landmark 81. Tối dạo phố đi bộ Nguyễn Huệ & thưởng thức ẩm thực Michelin.</p>
              </div>

              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200">
                <h3 className="font-bold text-stone-900 text-base mb-1 text-red-700">Ngày 2: Khám phá Địa đạo Củ Chi & Phố Ốc đêm</h3>
                <p className="text-stone-700">Sáng khám phá Địa đạo Củ Chi và trải nghiệm ẩm thực khoai mì chấm muối mè. Chiều về tham quan Bảo tàng Chứng tích Chiến tranh và Chợ Bến Thành. Tối ăn ốc tại phố ẩm thực Vĩnh Khánh Quận 4.</p>
              </div>

              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200">
                <h3 className="font-bold text-stone-900 text-base mb-1 text-red-700">Ngày 3: Khám phá Chợ Lớn & Kết nối Vũng Tàu</h3>
                <p className="text-stone-700">Sáng ăn dimsum Chợ Lớn (Quận 5), viếng chùa Bà Thiên Hậu cổ kính. Chiều ra bến Bạch Đằng lên tàu cao tốc 2 giờ sang Vũng Tàu nghỉ dưỡng biển cuối tuần.</p>
              </div>
            </div>
          </section>

          {/* SECTION 6: ĐẶC SẢN */}
          <section id="dac-san-tp-hcm" className="space-y-4 scroll-mt-20">
            <div className="flex items-center space-x-3 pb-2 border-b-2 border-red-700">
              <div className="w-8 h-8 rounded-lg bg-red-700 text-white flex items-center justify-center font-bold text-sm shrink-0">
                6
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-950 font-sans">
                Đặc sản ẩm thực không thể bỏ lỡ
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans text-sm my-4">
              <div className="p-4 bg-red-50/50 rounded-xl border border-red-100 space-y-1">
                <h3 className="font-bold text-red-900 text-base">Cơm tấm sườn bì chả</h3>
                <p className="text-stone-700 text-xs">Sườn nướng than hoa thơm nức mũi, bì heo dai giòn, chả trứng bùi bùi ăn cùng nước mắm chua ngọt đặc sánh.</p>
              </div>
              <div className="p-4 bg-red-50/50 rounded-xl border border-red-100 space-y-1">
                <h3 className="font-bold text-red-900 text-base">Bánh mì Sài Gòn</h3>
                <p className="text-stone-700 text-xs">Ổ bánh mì giòn tan ngập tràn pate béo ngậy, bơ tươi, chả lụa, thịt nguội và đồ chua dưa leo thanh mát.</p>
              </div>
              <div className="p-4 bg-red-50/50 rounded-xl border border-red-100 space-y-1">
                <h3 className="font-bold text-red-900 text-base">Hủ tiếu Nam Vang</h3>
                <p className="text-stone-700 text-xs">Tô hủ tiếu khô trộn nước sốt đậm đà kèm thịt bằm, tôm tươi, gan heo, trứng cút và chén nước dùng súp xương ngọt lịm.</p>
              </div>
              <div className="p-4 bg-red-50/50 rounded-xl border border-red-100 space-y-1">
                <h3 className="font-bold text-red-900 text-base">Ốc đường phố Sài Gòn</h3>
                <p className="text-stone-700 text-xs">Hàng chục loại ốc hương xào bơ tỏi, ốc móng tay xào rau muống, sò điệp nướng mỡ hành trứng cút thơm lừng.</p>
              </div>
            </div>
          </section>

          {/* SECTION 7: MUA GÌ LÀM QUÀ */}
          <section id="mua-qua-tp-hcm" className="space-y-4 scroll-mt-20">
            <div className="flex items-center space-x-3 pb-2 border-b-2 border-red-700">
              <div className="w-8 h-8 rounded-lg bg-red-700 text-white flex items-center justify-center font-bold text-sm shrink-0">
                7
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-950 font-sans">
                Mua gì làm quà khi đến TP HCM
              </h2>
            </div>

            <p>
              Du khách có thể ghé Chợ Bến Thành, Chợ Tân Định, Chợ An Đông hoặc các cửa hàng đặc sản uy tín để mua: Cà phê rang xay nguyên chất, Bánh pía Sóc Trăng nhân sầu riêng trứng muối, Hạt điều rang muối vỏ lụa, Trà sen cao cấp và các món quà lưu niệm thủ công mỹ nghệ sơn mài tinh xảo.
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
              placeholder="Chia sẻ cảm nhận hoặc kinh nghiệm du lịch TP HCM của bạn..."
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

        {/* 5. CÁC ĐỊA ĐIỂM DU LỊCH TRONG TP HCM (Với Vũng Tàu là 1 item) */}
        <section className="pt-10 border-t border-stone-200 space-y-6">
          <div className="flex items-center justify-between pb-2 border-b-2 border-red-700">
            <h2 className="text-xl sm:text-2xl font-black text-stone-900 flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-red-700" />
              <span>Các địa điểm du lịch trong TP HCM</span>
            </h2>
            <span className="text-xs text-stone-500 font-medium">8 điểm đến nổi bật</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TP_HCM_SUB_DESTINATIONS_LIST.map((item) => {
              const isVungTau = item.id === 'vung-tau';
              return (
                <div 
                  key={item.id}
                  onClick={() => {
                    if (isVungTau && onNavigateToVungTauGuide) {
                      onNavigateToVungTauGuide();
                    } else if (onSelectSpotArticle) {
                      onSelectSpotArticle(item.id);
                    }
                  }}
                  className={`bg-white border rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition group cursor-pointer flex flex-col justify-between ${
                    isVungTau ? 'border-red-300 ring-1 ring-red-200' : 'border-stone-200'
                  }`}
                >
                  <div>
                    <div className="relative h-44 overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
                      />
                      {isVungTau && (
                        <div className="absolute top-3 left-3 bg-red-700 text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-md tracking-wider shadow-md">
                          Điểm kết nối kề cận
                        </div>
                      )}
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
                    <span>{isVungTau ? 'Xem cẩm nang Vũng Tàu' : 'Đọc bài chi tiết'}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 6. TIN TỨC DU LỊCH TP HCM */}
        <section className="pt-10 border-t border-stone-200 space-y-6">
          <div className="flex items-center justify-between pb-2 border-b-2 border-red-700">
            <h2 className="text-xl sm:text-2xl font-black text-stone-900 flex items-center space-x-2">
              <Newspaper className="w-5 h-5 text-red-700" />
              <span>Tin tức Du lịch TP HCM</span>
            </h2>
            <button
              onClick={() => onNavigateToNews && onNavigateToNews('tp-hcm')}
              className="text-xs font-bold text-red-700 hover:text-red-800 flex items-center space-x-1 cursor-pointer"
            >
              <span>Xem thêm</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-4">
            {displayedTpHcmNews.map((news) => (
              <div 
                key={news.id}
                onClick={() => onSelectTpHcmNews && onSelectTpHcmNews(news)}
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
          {totalTpHcmPages > 1 && (
            <div className="flex items-center justify-center space-x-2 pt-4">
              <button
                disabled={tpHcmPage === 1}
                onClick={() => setTpHcmPage(p => Math.max(1, p - 1))}
                className="p-2 rounded-lg border border-stone-200 disabled:opacity-30 hover:bg-stone-50 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-bold text-stone-700 px-3">
                Trang {tpHcmPage} / {totalTpHcmPages}
              </span>
              <button
                disabled={tpHcmPage === totalTpHcmPages}
                onClick={() => setTpHcmPage(p => Math.min(totalTpHcmPages, p + 1))}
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
