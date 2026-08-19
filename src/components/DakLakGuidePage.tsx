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
import { DAK_LAK_SUB_DESTINATIONS_LIST } from '../data/dakLakSubDestinationsData';
import { DAK_LAK_NEWS_LIST, DakLakNewsItem } from '../data/dakLakNewsData';

interface DakLakGuidePageProps {
  onNavigateBackToArticle?: () => void;
  onNavigateToTuyHoaGuide?: () => void;
  onSelectSpotArticle?: (spotId: string) => void;
  onSelectDakLakNews?: (item: DakLakNewsItem) => void;
  onNavigateToNews?: (loc: 'tuy-hoa' | 'dak-lak') => void;
}

const INITIAL_DAK_LAK_GUIDE_COMMENTS: CommentItem[] = [
  {
    id: 'cmt-daklak-1',
    author: 'Nguyễn Hải Đăng',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80',
    time: '18/8/2026, 09:15',
    content: 'Cẩm nang Đắk Lắk viết rất đầy đủ và xúc động! Mùa hoa cà phê nở trắng đồi vào tháng 3 đẹp ngỡ ngàng, mùi hương ngào ngạt khắp các con đường. Thác Dray Nur nước chảy cuồn cuộn hùng tráng, đồ ăn lại đậm đà hợp khẩu vị.',
    likes: 58,
    replies: [
      {
        id: 'rep-daklak-1',
        author: 'Lê Thu Hương',
        time: '18/8/2026, 10:00',
        content: 'Chị ơi cho em hỏi đường từ Buôn Ma Thuột đi Hồ Lắk và Đá Voi Mẹ có dễ đi xe máy không ạ?',
        likes: 14
      },
      {
        id: 'rep-daklak-2',
        author: 'Nguyễn Hải Đăng',
        time: '18/8/2026, 10:20',
        content: 'Quốc lộ 27 trải nhựa rất êm nhé bạn, hai bên đường phong cảnh đồi núi bạt ngàn tuyệt đẹp, đi khoảng 1 tiếng là tới Hồ Lắk.',
        likes: 22
      }
    ]
  },
  {
    id: 'cmt-daklak-2',
    author: 'Phạm Minh Trí',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&h=100&q=80',
    time: '17/8/2026, 15:40',
    content: 'Bảo tàng Thế giới Cà phê kiến trúc cực kỳ độc đáo và hiện đại. Điểm cộng lớn là VQG Yok Đôn đã chuyển đổi hoàn toàn sang mô hình đi bộ ngắm voi trong rừng rất nhân văn.',
    likes: 47
  },
  {
    id: 'cmt-daklak-3',
    author: 'Đỗ Thảo Vy',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80',
    time: '16/8/2026, 14:10',
    content: 'Món bún đỏ Buôn Ma Thuột và gà nướng cơm lam chấm muối kiến vàng ngon xuất sắc! Mình vừa đặt mua 3kg cà phê rang mộc và mật ong hoa cà phê làm quà cho người thân.',
    likes: 36
  }
];

export const DakLakGuidePage: React.FC<DakLakGuidePageProps> = ({
  onNavigateBackToArticle,
  onNavigateToTuyHoaGuide,
  onSelectSpotArticle,
  onSelectDakLakNews,
  onNavigateToNews
}) => {
  const [activeSection, setActiveSection] = useState('dak-lak-mua-nao-dep');
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  
  // Comments state
  const [comments, setComments] = useState<CommentItem[]>(INITIAL_DAK_LAK_GUIDE_COMMENTS);
  const [newCommentText, setNewCommentText] = useState('');
  const [filterMode, setFilterMode] = useState<'latest' | 'popular'>('latest');

  // Dak Lak News pagination state (10 items per page)
  const [dakLakPage, setDakLakPage] = useState(1);
  const DAK_LAK_PER_PAGE = 10;
  const totalDakLakPages = Math.ceil(DAK_LAK_NEWS_LIST.length / DAK_LAK_PER_PAGE);
  const paginatedDakLakNews = DAK_LAK_NEWS_LIST.slice(
    (dakLakPage - 1) * DAK_LAK_PER_PAGE,
    dakLakPage * DAK_LAK_PER_PAGE
  );

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;
    const newComment: CommentItem = {
      id: `cmt-daklak-${Date.now()}`,
      author: 'Bạn',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80',
      time: 'Vừa xong',
      content: newCommentText.trim(),
      likes: 0,
      isLiked: false
    };
    setComments([newComment, ...comments]);
    setNewCommentText('');
  };

  const handleLikeComment = (id: string) => {
    setComments(prev => prev.map(cmt => {
      if (cmt.id === id) {
        return {
          ...cmt,
          likes: cmt.isLiked ? cmt.likes - 1 : cmt.likes + 1,
          isLiked: !cmt.isLiked
        };
      }
      return cmt;
    }));
  };

  const sortedComments = [...comments].sort((a, b) => {
    if (filterMode === 'popular') {
      return b.likes - a.likes;
    }
    return 0;
  });

  const sections = [
    { id: 'dak-lak-mua-nao-dep', title: 'Đăk Lăk mùa nào đẹp', icon: Sun },
    { id: 'di-chuyen', title: 'Di chuyển', icon: Bus },
    { id: 'khach-san', title: 'Khách sạn', icon: Hotel },
    { id: 'choi-dau', title: 'Chơi đâu', icon: MapPin },
    { id: 'lich-trinh-goi-y', title: 'Lịch trình gợi ý', icon: Calendar },
    { id: 'dac-san', title: 'Đặc sản', icon: Utensils },
    { id: 'mua-gi-lam-qua', title: 'Mua gì làm quà', icon: ShoppingBag }
  ];

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 font-sans">
      <article className="space-y-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-xs font-semibold text-stone-500 uppercase tracking-wider">
          <span className="hover:text-red-700 cursor-pointer">Du lịch</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-red-700 font-bold">Đăk Lăk</span>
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
            Cẩm nang du lịch Đăk Lăk
          </h1>

          <p className="text-lg sm:text-xl text-stone-700 leading-relaxed font-normal">
            Đắk Lắk - trái tim của đại ngàn Tây Nguyên hùng vĩ, thủ phủ cà phê nồng nàn với cụm thác liên hoàn sông Sêrêpôk, hồ nước ngọt tự nhiên Hồ Lắk thơ mộng và không gian văn hóa cồng chiêng di sản thế giới.
          </p>

          {/* Author & Meta Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 text-xs sm:text-sm text-stone-500 border-t border-stone-100">
            <div className="flex items-center space-x-2">
              <span className="font-bold text-stone-900">Ban Du Lịch VnExpress</span>
              <span>•</span>
              <time dateTime="2026-08-18">Thứ Ba, 18/8/2026, 08:00 (GMT+7)</time>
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

        {/* Quick Table of Contents / Navigation Pills */}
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

        {/* Cover Hero Banner */}
        <figure className="my-6 space-y-2">
          <div className="w-full h-80 sm:h-[460px] rounded-3xl overflow-hidden shadow-md bg-stone-100 relative">
            <img 
              src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80" 
              alt="Bảo tàng Thế giới Cà phê Buôn Ma Thuột - Đắk Lắk"
              className="w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6 sm:p-8">
              <div className="text-white space-y-1">
                <span className="bg-red-700 text-white text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                  Trái tim Tây Nguyên
                </span>
                <p className="text-lg sm:text-2xl font-black" style={{ fontFamily: "'Merriweather', serif" }}>
                  Bảo tàng Thế giới Cà phê - Biểu tượng văn hóa kiến trúc độc bản của Đắk Lắk
                </p>
              </div>
            </div>
          </div>
          <figcaption className="text-xs text-stone-500 italic text-center font-sans">
            Toàn cảnh kiến trúc nhà dài cách tân tại Bảo tàng Thế giới Cà phê, TP. Buôn Ma Thuột. Ảnh: VnExpress Du Lịch
          </figcaption>
        </figure>

        {/* ---------------- SECTION 1: ĐẮK LẮK MÙA NÀO ĐẸP ---------------- */}
        <section id="dak-lak-mua-nao-dep" className="space-y-4 pt-6 border-t border-stone-200">
          <div className="flex items-center space-x-2 text-red-700">
            <Sun className="w-6 h-6" />
            <h2 
              className="text-2xl sm:text-3xl font-extrabold text-stone-900"
              style={{ fontFamily: "'Merriweather', serif" }}
            >
              1. Đăk Lăk mùa nào đẹp?
            </h2>
          </div>

          <div className="prose prose-stone max-w-none text-stone-800 leading-relaxed space-y-4 text-base sm:text-lg">
            <p>
              Đắk Lắk nằm ở độ cao trung bình 500m so với mực nước biển, khí hậu ôn hòa mát mẻ quanh năm chia thành hai mùa rõ rệt: <strong>mùa khô (từ tháng 11 đến tháng 4 năm sau)</strong> và <strong>mùa mưa (từ tháng 5 đến tháng 10)</strong>. Mỗi mùa mang một nét quyến rũ riêng biệt của vùng cao nguyên đất đỏ bazan.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 not-prose">
              <div className="p-5 bg-amber-50/70 border border-amber-200 rounded-2xl space-y-2">
                <div className="flex items-center space-x-2 text-amber-900 font-extrabold text-base">
                  <Sun className="w-5 h-5 text-amber-600" />
                  <span>Mùa khô (Tháng 11 - Tháng 4): Thời điểm vàng</span>
                </div>
                <p className="text-sm text-stone-700 leading-relaxed">
                  Thời tiết nắng ráo, se lạnh về đêm và sáng sớm. Tháng 11-12 là mùa hoa dã quỳ nở vàng rực khắp triền đồi; tháng 2-3 là mùa hoa cà phê nở trắng muốt bạt ngàn ngát hương; tháng 3 còn có <strong>Lễ hội Cà phê Buôn Ma Thuột</strong> sôi động bậc nhất Tây Nguyên.
                </p>
              </div>

              <div className="p-5 bg-blue-50/70 border border-blue-200 rounded-2xl space-y-2">
                <div className="flex items-center space-x-2 text-blue-900 font-extrabold text-base">
                  <Sparkles className="w-5 h-5 text-blue-600" />
                  <span>Mùa mưa (Tháng 5 - Tháng 10): Mùa thác đổ</span>
                </div>
                <p className="text-sm text-stone-700 leading-relaxed">
                  Cây cối rừng già Yok Đôn xanh tốt, các dòng thác Dray Nur, Dray Sáp, Gia Long đổ nước cuồn cuộn tung bọt trắng xóa vô cùng tráng lệ. Các cơn mưa thường diễn ra vào buổi chiều, buổi sáng trời vẫn tạnh ráo thuận lợi tham quan.
                </p>
              </div>
            </div>

            <figure className="my-6">
              <img 
                src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80" 
                alt="Thác Dray Nur mùa nước hùng vĩ"
                className="w-full h-72 sm:h-96 object-cover rounded-2xl"
                loading="lazy"
              />
              <figcaption className="text-xs text-stone-500 italic text-center mt-2">
                Thác Dray Nur hùng tráng giữa đại ngàn nguyên sinh Đắk Lắk. Ảnh: VnExpress
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ---------------- SECTION 2: DI CHUYỂN ---------------- */}
        <section id="di-chuyen" className="space-y-4 pt-6 border-t border-stone-200">
          <div className="flex items-center space-x-2 text-red-700">
            <Bus className="w-6 h-6" />
            <h2 
              className="text-2xl sm:text-3xl font-extrabold text-stone-900"
              style={{ fontFamily: "'Merriweather', serif" }}
            >
              2. Di chuyển đến Đăk Lăk & Phương tiện đi lại
            </h2>
          </div>

          <div className="space-y-4 text-stone-800 text-base sm:text-lg leading-relaxed">
            <p>
              Đắk Lắk sở hữu hệ thống hạ tầng giao thông kết nối hoàn chỉnh cả về đường hàng không và đường bộ:
            </p>

            <div className="space-y-3 font-sans">
              <div className="p-4 bg-stone-50 border border-stone-200 rounded-xl space-y-1">
                <h3 className="font-bold text-stone-900 flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-red-700" />
                  <span>Máy bay (Đến Sân bay Buôn Ma Thuột - BMV)</span>
                </h3>
                <p className="text-sm text-stone-600">
                  Vietnam Airlines, Vietjet Air khai thác các chuyến bay thẳng hàng ngày từ Hà Nội, TP HCM, Đà Nẵng, Hải Phòng, Vinh đến Buôn Ma Thuột. Sân bay cách trung tâm thành phố chỉ 8km (15 phút đi taxi).
                </p>
              </div>

              <div className="p-4 bg-stone-50 border border-stone-200 rounded-xl space-y-1">
                <h3 className="font-bold text-stone-900 flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-red-700" />
                  <span>Xe khách giường nằm chất lượng cao</span>
                </h3>
                <p className="text-sm text-stone-600">
                  Từ TP HCM: Các nhà xe Tiến Oanh, Loan Sáng, Long Vân Limousine chạy tuyến đêm (7 - 8 tiếng). Giá vé dao động 250.000đ - 450.000đ/vé phòng VIP.
                </p>
              </div>

              <div className="p-4 bg-stone-50 border border-stone-200 rounded-xl space-y-1">
                <h3 className="font-bold text-stone-900 flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-red-700" />
                  <span>Phương tiện di chuyển tại Đắk Lắk</span>
                </h3>
                <p className="text-sm text-stone-600">
                  Thuê xe máy giá 120.000đ - 180.000đ/ngày hoặc thuê ô tô tự lái (700.000đ - 1.200.000đ/ngày) là phương án tuyệt vời nhất để tự do khám phá các điểm du lịch ngoại thành như Hồ Lắk, Buôn Đôn và cụm thác Dray Nur.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- SECTION 3: KHÁCH SẠN ---------------- */}
        <section id="khach-san" className="space-y-4 pt-6 border-t border-stone-200">
          <div className="flex items-center space-x-2 text-red-700">
            <Hotel className="w-6 h-6" />
            <h2 
              className="text-2xl sm:text-3xl font-extrabold text-stone-900"
              style={{ fontFamily: "'Merriweather', serif" }}
            >
              3. Khách sạn, Resort & Homestay tại Đăk Lăk
            </h2>
          </div>

          <div className="space-y-4 text-stone-800 text-base sm:text-lg leading-relaxed">
            <p>
              Hệ thống lưu trú ở Đắk Lắk đa dạng từ khách sạn chuẩn 4 - 5 sao ngay trung tâm đến các khu resort glamping lều ven hồ và homestay nhà dài đậm bản sắc:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 not-prose font-sans">
              <div className="p-4 bg-white border border-stone-200 rounded-2xl shadow-xs space-y-2">
                <div className="aspect-16/10 rounded-xl overflow-hidden bg-stone-100">
                  <img 
                    src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" 
                    alt="Khách sạn trung tâm Buôn Ma Thuột"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="font-bold text-stone-900 text-sm">Khách sạn Trung tâm</h4>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Mường Thanh Luxury, Elephants Hotel, Sài Gòn Ban Mê (Giá từ 800.000đ - 1.800.000đ/đêm).
                </p>
              </div>

              <div className="p-4 bg-white border border-stone-200 rounded-2xl shadow-xs space-y-2">
                <div className="aspect-16/10 rounded-xl overflow-hidden bg-stone-100">
                  <img 
                    src="https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=600&q=80" 
                    alt="Resort LAK Tented Camp"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="font-bold text-stone-900 text-sm">Resort Sinh thái Ven Hồ</h4>
                <p className="text-xs text-stone-600 leading-relaxed">
                  LAK Tented Camp tại Hồ Lắk, không gian lều nghỉ dưỡng cao cấp hòa quyện thiên nhiên (Từ 1.800.000đ/đêm).
                </p>
              </div>

              <div className="p-4 bg-white border border-stone-200 rounded-2xl shadow-xs space-y-2">
                <div className="aspect-16/10 rounded-xl overflow-hidden bg-stone-100">
                  <img 
                    src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80" 
                    alt="Homestay Buôn Ma Thuột"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="font-bold text-stone-900 text-sm">Homestay View Đồi Cà Phê</h4>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Lee's House, Cư H'lâm Homestay, Zan Homestay phong cách mộc mạc thư thái (Từ 450.000đ/đêm).
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- SECTION 4: CHƠI ĐÂU ---------------- */}
        <section id="choi-dau" className="space-y-4 pt-6 border-t border-stone-200">
          <div className="flex items-center space-x-2 text-red-700">
            <MapPin className="w-6 h-6" />
            <h2 
              className="text-2xl sm:text-3xl font-extrabold text-stone-900"
              style={{ fontFamily: "'Merriweather', serif" }}
            >
              4. Chơi đâu tại Đăk Lăk? Những điểm đến biểu tượng
            </h2>
          </div>

          <div className="space-y-5 text-stone-800 text-base sm:text-lg leading-relaxed">
            <p>
              Đắk Lắk hội tụ những danh thắng độc nhất vô nhị từ kiến trúc văn hóa đến cảnh quan địa chất đại ngàn:
            </p>

            <div className="space-y-4 font-sans not-prose">
              {/* Điểm 1: Bảo tàng Thế giới Cà phê */}
              <div className="p-5 bg-white border border-stone-200 rounded-2xl shadow-xs hover:border-red-300 transition">
                <div className="flex flex-col md:flex-row gap-4 items-start">
                  <img 
                    src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80" 
                    alt="Bảo tàng Thế giới Cà phê"
                    className="w-full md:w-56 h-40 object-cover rounded-xl shrink-0"
                  />
                  <div className="space-y-2 flex-1">
                    <h3 className="text-lg font-bold text-stone-950">
                      Bảo tàng Thế giới Cà phê (TP. Buôn Ma Thuột)
                    </h3>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      Kiệt tác kiến trúc nhà dài uốn lượn bằng bê tông cách điệu độc bản, trưng bày hơn 10.000 hiện vật di sản cà phê toàn cầu. Nơi đây là điểm check-in không thể bỏ qua với không gian ánh sáng huyền ảo và phòng nếm thử cà phê thượng hạng.
                    </p>
                    <span className="inline-block text-xs font-semibold text-red-700 bg-red-50 px-2.5 py-1 rounded-md">
                      Vé vào cửa: 150.000đ/người lớn
                    </span>
                  </div>
                </div>
              </div>

              {/* Điểm 2: Thác Dray Nur & Dray Sáp */}
              <div className="p-5 bg-white border border-stone-200 rounded-2xl shadow-xs hover:border-red-300 transition">
                <div className="flex flex-col md:flex-row gap-4 items-start">
                  <img 
                    src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80" 
                    alt="Thác Dray Nur"
                    className="w-full md:w-56 h-40 object-cover rounded-xl shrink-0"
                  />
                  <div className="space-y-2 flex-1">
                    <h3 className="text-lg font-bold text-stone-950">
                      Cụm Thác Dray Nur - Thác Nước Hùng Vĩ Bậc Nhất
                    </h3>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      Dòng thác dài hơn 250m đổ ầm ầm từ vách đá bazan dựng đứng xuống lòng hồ nước trong xanh biếc. Du khách có thể đi trên cầu treo ngắm cảnh, khám phá hang đá sau rèm nước và đạp xe băng rừng.
                    </p>
                    <span className="inline-block text-xs font-semibold text-red-700 bg-red-50 px-2.5 py-1 rounded-md">
                      Cách trung tâm BMT 25km • Vé tham quan: 30.000đ/người
                    </span>
                  </div>
                </div>
              </div>

              {/* Điểm 3: Hồ Lắk & Buôn Jun */}
              <div className="p-5 bg-white border border-stone-200 rounded-2xl shadow-xs hover:border-red-300 transition">
                <div className="flex flex-col md:flex-row gap-4 items-start">
                  <img 
                    src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80" 
                    alt="Hồ Lắk"
                    className="w-full md:w-56 h-40 object-cover rounded-xl shrink-0"
                  />
                  <div className="space-y-2 flex-1">
                    <h3 className="text-lg font-bold text-stone-950">
                      Hồ Lắk & Buôn Jun - Chèo Kayak Hoàng Hôn Thanh Bình
                    </h3>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      Hồ nước ngọt tự nhiên lớn thứ hai Việt Nam nép mình bên dãy núi Chư Yang Sin. Trải nghiệm chèo kayak, ngắm hoàng hôn đỏ ối rọi bóng mặt nước và ghé thăm Biệt điện vua Bảo Đại trên đồi cao.
                    </p>
                    <span className="inline-block text-xs font-semibold text-red-700 bg-red-50 px-2.5 py-1 rounded-md">
                      Cách BMT 50km • Tour chèo kayak: 150.000đ - 250.000đ/người
                    </span>
                  </div>
                </div>
              </div>

              {/* Điểm 4: Chùa Sắc Tứ Khải Đoan */}
              <div className="p-5 bg-white border border-stone-200 rounded-2xl shadow-xs hover:border-red-300 transition">
                <div className="flex flex-col md:flex-row gap-4 items-start">
                  <img 
                    src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80" 
                    alt="Chùa Khải Đoan"
                    className="w-full md:w-56 h-40 object-cover rounded-xl shrink-0"
                  />
                  <div className="space-y-2 flex-1">
                    <h3 className="text-lg font-bold text-stone-950">
                      Chùa Sắc Tứ Khải Đoan - Ngôi Chùa Gỗ Lim Cổ Kính
                    </h3>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      Ngôi chùa cổ cuối cùng được triều đình nhà Nguyễn phong sắc tứ. Toàn bộ chánh điện được xây dựng bằng gỗ lim chạm trổ tinh xảo, kết hợp hài hòa giữa kiến trúc cung đình Huế và nhà sàn Tây Nguyên.
                    </p>
                    <span className="inline-block text-xs font-semibold text-red-700 bg-red-50 px-2.5 py-1 rounded-md">
                      Miễn phí vé tham quan • Mở cửa: 06:00 - 18:00
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- SECTION 5: LỊCH TRÌNH GỢI Ý ---------------- */}
        <section id="lich-trinh-goi-y" className="space-y-4 pt-6 border-t border-stone-200">
          <div className="flex items-center space-x-2 text-red-700">
            <Calendar className="w-6 h-6" />
            <h2 
              className="text-2xl sm:text-3xl font-extrabold text-stone-900"
              style={{ fontFamily: "'Merriweather', serif" }}
            >
              5. Lịch trình gợi ý khám phá Đăk Lăk 3 ngày 2 đêm
            </h2>
          </div>

          <div className="space-y-4 text-stone-800 text-base sm:text-lg leading-relaxed">
            <p>
              Hành trình 3N2Đ tối ưu nhất để trải nghiệm trọn vẹn văn hóa, thiên nhiên và ẩm thực đại ngàn:
            </p>

            <div className="space-y-3 font-sans not-prose">
              <div className="p-4 bg-stone-50 border-l-4 border-red-700 rounded-r-xl space-y-1.5">
                <h4 className="font-extrabold text-stone-900 text-sm">
                  Ngày 1: Check-in TP. Buôn Ma Thuột - Bảo tàng Cà phê - Buôn Akô Dhông
                </h4>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  Sáng đến Buôn Ma Thuột, ăn bún đỏ trứ danh; tham quan Bảo tàng Thế giới Cà phê; chiều ghé Chùa Sắc Tứ Khải Đoan và dạo chơi buôn Akô Dhông thưởng thức cà phê phin nguyên chất; tối thưởng thức nem nướng và dạo chợ đêm.
                </p>
              </div>

              <div className="p-4 bg-stone-50 border-l-4 border-amber-600 rounded-r-xl space-y-1.5">
                <h4 className="font-extrabold text-stone-900 text-sm">
                  Ngày 2: Chinh phục Thác Dray Nur - Vườn quốc gia Yok Đôn
                </h4>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  Sáng chạy xe ra Thác Dray Nur ngắm thác hùng vĩ, chụp ảnh cầu treo; trưa ăn gà nướng cơm lam chấm muối kiến vàng; chiều khám phá Vườn quốc gia Yok Đôn trải nghiệm mô hình đi dạo thân thiện cùng voi nhà.
                </p>
              </div>

              <div className="p-4 bg-stone-50 border-l-4 border-emerald-600 rounded-r-xl space-y-1.5">
                <h4 className="font-extrabold text-stone-900 text-sm">
                  Ngày 3: Khám phá Hồ Lắk - Chèo Kayak - Leo Đá Voi Mẹ Yang-Tao
                </h4>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  Sáng di chuyển về huyện Lắk, chèo thuyền kayak trên mặt hồ thơ mộng, thăm Biệt điện Bảo Đại; ghé Đá Voi Mẹ Yang-Tao ngắm toàn cảnh thung lũng lúa; chiều mua sắm đặc sản cà phê, hạt macca làm quà và ra sân bay.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- SECTION 6: ĐẶC SẢN ---------------- */}
        <section id="dac-san" className="space-y-4 pt-6 border-t border-stone-200">
          <div className="flex items-center space-x-2 text-red-700">
            <Utensils className="w-6 h-6" />
            <h2 
              className="text-2xl sm:text-3xl font-extrabold text-stone-900"
              style={{ fontFamily: "'Merriweather', serif" }}
            >
              6. Đặc sản ẩm thực Đăk Lăk nhất định phải thử
            </h2>
          </div>

          <div className="space-y-4 text-stone-800 text-base sm:text-lg leading-relaxed">
            <p>
              Hương vị ẩm thực đại ngàn độc đáo với vị cay nồng của ớt rừng, thơm bùi của cơm lam và ngọt đậm đà của thịt rừng nuôi:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose font-sans">
              <div className="p-4 bg-white border border-stone-200 rounded-2xl space-y-2">
                <h4 className="font-bold text-stone-900 text-sm flex items-center space-x-1.5">
                  <Utensils className="w-4 h-4 text-red-700" />
                  <span>Bún đỏ Buôn Ma Thuột</span>
                </h4>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Sợi bún to màu hạt điều đỏ au nấu cùng nước dùng ninh xương ngọt lịm, gạch cua đồng, trứng cút và rau cải cúc (Giá 25.000đ - 35.000đ/bát tại đường Phan Đình Giót).
                </p>
              </div>

              <div className="p-4 bg-white border border-stone-200 rounded-2xl space-y-2">
                <h4 className="font-bold text-stone-900 text-sm flex items-center space-x-1.5">
                  <Utensils className="w-4 h-4 text-red-700" />
                  <span>Gà nướng bản Đôn & Cơm lam</span>
                </h4>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Gà thả đồi ướp lá sả rừng nướng than hoa vàng rộm chấm muối ớt kiến vàng độc nhất vô nhị, ăn kèm ống cơm lam nướng dẻo quánh.
                </p>
              </div>

              <div className="p-4 bg-white border border-stone-200 rounded-2xl space-y-2">
                <h4 className="font-bold text-stone-900 text-sm flex items-center space-x-1.5">
                  <Utensils className="w-4 h-4 text-red-700" />
                  <span>Bánh ướt thịt nướng chồng đĩa</span>
                </h4>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Bánh ướt nóng tráng mỏng từng đĩa, tự cuốn cùng thịt nướng, dưa leo, xoài bào và nước chấm mắm nêm đậm đà đường Lê Hồng Phong.
                </p>
              </div>

              <div className="p-4 bg-white border border-stone-200 rounded-2xl space-y-2">
                <h4 className="font-bold text-stone-900 text-sm flex items-center space-x-1.5">
                  <Utensils className="w-4 h-4 text-red-700" />
                  <span>Cà phê Robusta nguyên chất & Rượu cần</span>
                </h4>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Ly cà phê phin đậm đà thơm ngát buổi sáng và ché rượu cần men lá Y Miên cay nồng bên bếp lửa nhà dài Tây Nguyên.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- SECTION 7: MUA GÌ LÀM QUÀ ---------------- */}
        <section id="mua-gi-lam-qua" className="space-y-4 pt-6 border-t border-stone-200">
          <div className="flex items-center space-x-2 text-red-700">
            <ShoppingBag className="w-6 h-6" />
            <h2 
              className="text-2xl sm:text-3xl font-extrabold text-stone-900"
              style={{ fontFamily: "'Merriweather', serif" }}
            >
              7. Mua gì làm quà khi du lịch Đăk Lăk?
            </h2>
          </div>

          <div className="space-y-4 text-stone-800 text-base sm:text-lg leading-relaxed">
            <p>
              Những món quà đậm đà dấu ấn xứ sở cà phê và đại ngàn bazan:
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 not-prose font-sans text-xs">
              <div className="p-3 bg-stone-50 border border-stone-200 rounded-xl space-y-1">
                <span className="font-bold text-stone-900 block">☕ Cà phê hạt rang mộc</span>
                <span className="text-stone-500">Robusta, Arabica Cầu Đất nguyên chất</span>
              </div>
              <div className="p-3 bg-stone-50 border border-stone-200 rounded-xl space-y-1">
                <span className="font-bold text-stone-900 block">🍯 Mật ong hoa cà phê</span>
                <span className="text-stone-500">Mật ong vàng óng thơm ngát mùa hoa nở</span>
              </div>
              <div className="p-3 bg-stone-50 border border-stone-200 rounded-xl space-y-1">
                <span className="font-bold text-stone-900 block">🥩 Bò một nắng muối kiến</span>
                <span className="text-stone-500">Đặc sản Krông Pa nướng than thơm phức</span>
              </div>
              <div className="p-3 bg-stone-50 border border-stone-200 rounded-xl space-y-1">
                <span className="font-bold text-stone-900 block">🌰 Hạt Mắc ca & Hạt điều</span>
                <span className="text-stone-500">Hạt sấy giòn thơm béo ngậy dinh dưỡng</span>
              </div>
            </div>
          </div>

          {/* Footer Sharing & Rating box */}
          <div className="mt-10 p-6 bg-[#F2F0E8] rounded-2xl border border-stone-300 font-sans text-center space-y-3">
            <p className="text-sm font-bold text-stone-900">
              Bạn thấy Cẩm nang Du lịch Đăk Lăk này có hữu ích không?
            </p>
            <div className="flex justify-center space-x-2 text-xl cursor-pointer">
              <span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span>
            </div>
            <p className="text-xs text-stone-500">
              Đánh giá 4.95/5 dựa trên 480 lượt đánh giá từ độc giả VnExpress Du Lịch.
            </p>
            {onNavigateBackToArticle && (
              <button 
                onClick={onNavigateBackToArticle}
                className="mt-3 inline-flex items-center space-x-2 bg-red-700 hover:bg-red-800 text-white font-bold px-5 py-2.5 rounded-full text-xs transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Đọc bài viết Bảo tàng Thế giới Cà phê</span>
              </button>
            )}
          </div>
        </section>

        {/* ---------------- 8. PHẦN COMMENT Ý KIẾN ĐỘC GIẢ ---------------- */}
        <section id="comments-section" className="border-t-2 border-stone-200 pt-8 mt-12 mb-14 font-sans">
          {/* Comments Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-stone-200 pb-3 mb-6 gap-3">
            <div className="flex items-center space-x-2">
              <MessageSquare className="w-5 h-5 text-red-700" />
              <h3 className="text-xl sm:text-2xl font-bold text-stone-900">
                Ý kiến độc giả <span className="text-stone-500 font-normal text-lg">({comments.length})</span>
              </h3>
            </div>

            <div className="flex items-center space-x-2 text-xs font-semibold">
              <span className="text-stone-500">Sắp xếp theo:</span>
              <button
                onClick={() => setFilterMode('latest')}
                className={`px-3 py-1 rounded-full transition cursor-pointer ${
                  filterMode === 'latest'
                    ? 'bg-red-700 text-white shadow-xs'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                Mới nhất
              </button>
              <button
                onClick={() => setFilterMode('popular')}
                className={`px-3 py-1 rounded-full transition cursor-pointer ${
                  filterMode === 'popular'
                    ? 'bg-red-700 text-white shadow-xs'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                Quan tâm nhất
              </button>
            </div>
          </div>

          {/* Comment Input Form */}
          <form onSubmit={handleAddComment} className="mb-8">
            <div className="bg-stone-50 border border-stone-300 rounded-2xl p-4 focus-within:border-red-700 focus-within:ring-1 focus-within:ring-red-700 transition">
              <textarea
                value={newCommentText}
                onChange={(e) => setNewCommentText(e.target.value)}
                placeholder="Chia sẻ cảm nhận hoặc kinh nghiệm du lịch Đăk Lăk của bạn..."
                rows={3}
                className="w-full bg-transparent text-sm sm:text-base text-stone-800 placeholder-stone-400 focus:outline-hidden resize-none"
              />
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-stone-200">
                <span className="text-xs text-stone-400">
                  Ý kiến của bạn sẽ được kiểm duyệt theo quy định VnExpress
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
                        onClick={() => handleLikeComment(comment.id)}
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

        {/* ---------------- 9. BLOCK CÁC ĐỊA ĐIỂM DU LỊCH TRONG ĐĂK LẮK (MÀ TUY HOÀ LÀ 1 ITEM TRONG ĐÓ) ---------------- */}
        <section className="mt-12 pt-8 border-t-2 border-stone-200 font-sans">
          {/* Block Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b-2 border-red-700 pb-3 mb-6 gap-2">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <span className="w-2.5 h-6 rounded-full bg-red-700 inline-block"></span>
                <h3 
                  className="text-xl sm:text-2xl font-black text-stone-900 uppercase tracking-tight"
                  style={{ fontFamily: "'Merriweather', serif" }}
                >
                  Các địa điểm du lịch trong Đăk Lăk
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-stone-600 font-medium">
                Khám phá các điểm đến, danh thắng nổi tiếng và vùng kết nối lân cận trong hành trình khám phá Đăk Lăk
              </p>
            </div>
            {onNavigateToNews && (
              <button
                onClick={() => onNavigateToNews('dak-lak')}
                className="text-xs sm:text-sm font-bold text-red-700 hover:text-red-800 hover:underline flex items-center space-x-1 cursor-pointer transition shrink-0"
              >
                <span>Xem thêm</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Grid of sub-destinations (Chỉ hiển thị Ảnh thumb, title và đoạn giới thiệu ngắn) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DAK_LAK_SUB_DESTINATIONS_LIST.map((spot) => (
              <div
                key={spot.id}
                onClick={() => {
                  if (spot.id === 'tuy-hoa') {
                    if (onNavigateToTuyHoaGuide) {
                      onNavigateToTuyHoaGuide();
                    } else if (onSelectSpotArticle) {
                      onSelectSpotArticle('tuy-hoa');
                    }
                  } else if (onSelectSpotArticle) {
                    onSelectSpotArticle(spot.id);
                  }
                }}
                className="group bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col cursor-pointer transform hover:-translate-y-1"
              >
                {/* 1. Ảnh thumb */}
                <div className="relative aspect-16/10 overflow-hidden bg-stone-100">
                  <img
                    src={spot.image}
                    alt={spot.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {spot.id === 'tuy-hoa' && (
                    <span className="absolute top-2 left-2 text-[10px] font-extrabold bg-red-700 text-white px-2 py-0.5 rounded shadow-xs">
                      Điểm kết nối
                    </span>
                  )}
                </div>

                {/* 2. Title & 3. Đoạn giới thiệu ngắn */}
                <div className="p-4 flex-1 flex flex-col justify-start">
                  <h4 
                    className="text-sm sm:text-base font-bold text-stone-900 line-clamp-2 group-hover:text-red-700 transition leading-snug mb-2"
                    style={{ fontFamily: "'Merriweather', serif" }}
                  >
                    {spot.title}
                  </h4>

                  <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed">
                    {spot.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- 10. BLOCK DU LỊCH ĐĂK LẮK (DƯỚI CÙNG - PHÂN TRANG 10 TIN/TRANG) ---------------- */}
        <section id="dak-lak-travel-news-section" className="mt-14 pt-8 border-t-2 border-stone-200 font-sans">
          {/* Block Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b-2 border-red-700 pb-3 mb-6 gap-2">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <span className="w-2.5 h-6 rounded-full bg-red-700 inline-block"></span>
                <h3 
                  className="text-xl sm:text-2xl font-black text-stone-900 uppercase tracking-tight"
                  style={{ fontFamily: "'Merriweather', serif" }}
                >
                  Tin tức Du lịch Đăk Lăk
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-stone-600 font-medium">
                Tin tức mới nhất, cẩm nang trải nghiệm và thông tin du lịch Đắk Lắk cập nhật liên tục
              </p>
            </div>
            <div className="flex items-center space-x-3 shrink-0">
              <span className="text-xs font-semibold text-stone-500 bg-stone-100 border border-stone-200 px-3 py-1 rounded-full">
                {DAK_LAK_NEWS_LIST.length} tin bài
              </span>
              {onNavigateToNews && (
                <button
                  onClick={() => onNavigateToNews('dak-lak')}
                  className="text-xs sm:text-sm font-bold text-red-700 hover:text-red-800 hover:underline flex items-center space-x-1 cursor-pointer transition"
                >
                  <span>Xem thêm</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* 10 articles list per page */}
          <div className="space-y-4">
            {paginatedDakLakNews.map((news) => (
              <article
                key={news.id}
                onClick={() => onSelectDakLakNews && onSelectDakLakNews(news)}
                className="group bg-white hover:bg-stone-50/80 p-3 sm:p-4 rounded-xl border border-stone-200/80 hover:border-red-300 shadow-xs hover:shadow-sm transition cursor-pointer flex flex-col sm:flex-row gap-4 items-start"
              >
                {/* Thumbnail */}
                <div className="w-full sm:w-56 h-48 sm:h-36 shrink-0 rounded-xl overflow-hidden bg-stone-100 relative">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-2.5 left-2.5 text-[10px] font-bold bg-black/60 backdrop-blur-xs text-white px-2 py-0.5 rounded">
                    {news.category}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col justify-between h-full min-w-0 py-0.5">
                  <div>
                    <h4 
                      className="text-base sm:text-lg font-bold text-stone-900 group-hover:text-red-700 transition leading-snug mb-2 line-clamp-2"
                      style={{ fontFamily: "'Merriweather', serif" }}
                    >
                      {news.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-stone-600 line-clamp-2 sm:line-clamp-3 leading-relaxed mb-3">
                      {news.summary}
                    </p>
                  </div>

                  {/* Metadata */}
                  <div className="flex items-center space-x-3 text-xs text-stone-400 font-sans pt-2 border-t border-stone-100">
                    <span className="text-stone-600 font-medium">{news.author}</span>
                    <span>•</span>
                    <span>{news.publishDate}</span>
                    <span>•</span>
                    <span className="flex items-center space-x-1 text-stone-400">
                      <Clock className="w-3 h-3" />
                      <span>{news.readTime}</span>
                    </span>
                    <span className="hidden sm:inline">•</span>
                    <span className="hidden sm:flex items-center space-x-1 text-stone-400">
                      <MessageSquare className="w-3 h-3" />
                      <span>{news.commentsCount}</span>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination Controls */}
          {totalDakLakPages > 1 && (
            <div className="mt-8 pt-6 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-stone-500 font-medium">
                Đang xem trang <span className="font-bold text-stone-900">{dakLakPage}</span> / <span className="font-bold text-stone-900">{totalDakLakPages}</span> (Mỗi trang 10 tin bài)
              </div>

              <div className="flex items-center space-x-1 sm:space-x-2">
                <button
                  onClick={() => {
                    if (dakLakPage > 1) {
                      setDakLakPage(dakLakPage - 1);
                      document.getElementById('dak-lak-travel-news-section')?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  disabled={dakLakPage === 1}
                  className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    dakLakPage === 1
                      ? 'text-stone-300 bg-stone-100 cursor-not-allowed'
                      : 'text-stone-700 bg-stone-100 hover:bg-stone-200'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Trang trước</span>
                </button>

                {Array.from({ length: totalDakLakPages }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    onClick={() => {
                      setDakLakPage(pageNum);
                      document.getElementById('dak-lak-travel-news-section')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`w-8 h-8 rounded-lg text-xs font-bold transition cursor-pointer flex items-center justify-center ${
                      dakLakPage === pageNum
                        ? 'bg-red-700 text-white shadow-xs'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}

                <button
                  onClick={() => {
                    if (dakLakPage < totalDakLakPages) {
                      setDakLakPage(dakLakPage + 1);
                      document.getElementById('dak-lak-travel-news-section')?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  disabled={dakLakPage === totalDakLakPages}
                  className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    dakLakPage === totalDakLakPages
                      ? 'text-stone-300 bg-stone-100 cursor-not-allowed'
                      : 'text-stone-700 bg-stone-100 hover:bg-stone-200'
                  }`}
                >
                  <span className="hidden sm:inline">Trang sau</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </section>
      </article>
    </div>
  );
};
