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
  ArrowLeft,
  CheckCircle2,
  Info,
  Clock,
  Sparkles,
  Camera
} from 'lucide-react';

interface TuyHoaGuidePageProps {
  onNavigateBackToArticle?: () => void;
}

export const TuyHoaGuidePage: React.FC<TuyHoaGuidePageProps> = ({
  onNavigateBackToArticle
}) => {
  const [activeSection, setActiveSection] = useState('tuy-hoa-mua-nao-dep');
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  const sections = [
    { id: 'tuy-hoa-mua-nao-dep', title: 'Tuy Hoà mùa nào đẹp', icon: Sun },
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
    <div 
      className="w-full text-stone-900 leading-relaxed"
      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
    >
      {/* 1. CONCEPT COVER HERO BANNER WITH OVERLAY TITLE - 100% FULL WIDTH */}
      <div className="relative w-full h-[280px] sm:h-[380px] md:h-[460px] overflow-hidden bg-stone-900 border-b border-stone-800 group shadow-sm">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=80"
          alt="Cẩm nang du lịch Tuy Hoà - Phú Yên"
          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/65 flex flex-col items-center justify-center text-center p-4">
          <span className="text-white/90 text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] mb-1 sm:mb-2 drop-shadow-md">
            CẨM NANG DU LỊCH
          </span>
          <h1 
            className="text-white text-5xl sm:text-7xl md:text-8xl drop-shadow-2xl font-normal leading-tight py-1"
            style={{ fontFamily: "'Dancing Script', 'Great Vibes', cursive" }}
          >
            Tuy Hoà
          </h1>
          <p className="text-white/80 text-xs sm:text-sm mt-2 max-w-lg drop-shadow-sm font-medium">
            Thiên đường biển xanh, đồi cỏ hoa vàng &amp; văn hóa ẩm thực đặc sắc Phú Yên
          </p>
        </div>
      </div>

      {/* 2. MAIN CONTENT CONTAINER */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <p className="text-sm sm:text-base text-stone-700 leading-relaxed mb-6 font-normal">
          Không chỉ có Gành Đá Đĩa, Bãi Xép &ldquo;Tôi thấy hoa vàng trên cỏ xanh&rdquo;, tháp Nghinh Phong lộng gió hay ngọn hải đăng Mũi Điện đón bình minh đầu tiên, Tuy Hoà còn sở hữu hàng loạt bãi biển hoang sơ cùng vô vàn món ngon hải sản độc đáo trứ danh.
        </p>

        {/* Sticky Table of Contents / Quick Section Selector (Without header title) */}
        <nav aria-label="Mục lục cẩm nang" className="mb-10 bg-[#F2F0E8] border border-stone-300 rounded-2xl p-4 sm:p-5 shadow-xs font-sans">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          {sections.map((sec, idx) => {
            const IconComp = sec.icon;
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => scrollToSection(sec.id)}
                className={`flex items-center space-x-2 p-2.5 rounded-xl font-medium transition text-left cursor-pointer ${
                  isActive 
                    ? 'bg-red-700 text-white font-bold shadow-xs' 
                    : 'bg-white text-stone-800 hover:bg-red-50 hover:text-red-700 border border-stone-200'
                }`}
              >
                <IconComp className="w-4 h-4 shrink-0" />
                <span className="truncate">{idx + 1}. {sec.title}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* ---------------- SECTION 1: Tuy Hoà mùa nào đẹp ---------------- */}
      <section id="tuy-hoa-mua-nao-dep" className="mb-12 scroll-mt-24">
        <div className="flex items-center space-x-3 mb-4 pb-2 border-b-2 border-red-700">
          <div className="w-9 h-9 rounded-xl bg-red-700 text-white flex items-center justify-center shrink-0">
            <Sun className="w-5 h-5" />
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-stone-900">
            1. Tuy Hoà mùa nào đẹp
          </h2>
        </div>

        <p className="mb-4 text-stone-800">
          Tuy Hoà (Phú Yên) mang khí hậu nhiệt đới gió mùa Duyên hải Nam Trung Bộ đặc trưng, được chia làm 2 mùa rõ rệt: <strong className="text-stone-900">Mùa khô (tháng 1 đến tháng 8)</strong> và <strong className="text-stone-900">mùa mưa (tháng 9 đến tháng 12)</strong>.
        </p>

        <div className="my-6 bg-amber-50/70 border-l-4 border-amber-600 rounded-r-xl p-4 text-sm font-sans space-y-2">
          <div className="font-bold text-amber-900 flex items-center space-x-1.5">
            <CheckCircle2 className="w-4 h-4 text-amber-600" />
            <span>Thời điểm lý tưởng nhất: Tháng 1 đến tháng 8 hàng năm</span>
          </div>
          <p className="text-stone-700 leading-relaxed">
            Đây là lúc thời tiết nắng đẹp rực rỡ, sóng biển êm dịu, nước biển trong xanh vắt. Tháng 3 - tháng 8 cũng là mùa lúa chín vàng ươm các đồng ruộng Tuy Hòa và hoa vàng nở rộ rực rỡ trên thảm cỏ xanh Bãi Xép.
          </p>
        </div>

        <p className="mb-4 text-stone-800">
          Nếu đi vào thời điểm từ tháng 9 đến tháng 12, bạn nên chú ý theo dõi dự báo thời tiết vì đây là giai đoạn Tuy Hoà có mưa rào và biển động, sóng lớn không thích hợp tắm biển hay đi cano ra các đảo.
        </p>

        <figure className="my-6">
          <img
            src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80"
            alt="Mùa khô Tuy Hòa rực rỡ nắng vàng và biển xanh"
            className="w-full h-64 sm:h-80 object-cover rounded-xl border border-stone-200"
          />
          <figcaption className="text-xs text-stone-500 font-sans mt-2 italic text-center">
            Nắng vàng rực rỡ chiếu rọi trên bờ biển hoang sơ Tuy Hoà suốt mùa khô từ tháng 1 đến tháng 8.
          </figcaption>
        </figure>
      </section>

      {/* ---------------- SECTION 2: Di chuyển ---------------- */}
      <section id="di-chuyen" className="mb-12 scroll-mt-24">
        <div className="flex items-center space-x-3 mb-4 pb-2 border-b-2 border-red-700">
          <div className="w-9 h-9 rounded-xl bg-red-700 text-white flex items-center justify-center shrink-0">
            <Bus className="w-5 h-5" />
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-stone-900">
            2. Di chuyển đến &amp; tại Tuy Hoà
          </h2>
        </div>

        <p className="mb-4 text-stone-800">
          Tuy Hoà có hạ tầng giao thông kết nối vô cùng thuận lợi gồm đường hàng không, đường sắt Bắc - Nam và quốc lộ 1A.
        </p>

        <div className="space-y-4 font-sans text-sm my-6">
          <div className="p-4 bg-white border border-stone-200 rounded-xl space-y-1.5 shadow-xs">
            <h3 className="font-bold text-stone-900 text-base text-red-700 flex items-center space-x-2">
              <span>✈️ Đường hàng không</span>
            </h3>
            <p className="text-stone-700 leading-relaxed">
              Sân bay Tuy Hòa (TTH) nằm cách trung tâm thành phố chỉ khoảng 10km. Các hãng như Vietnam Airlines, Vietjet Air, Bamboo Airways khai thác đường bay thẳng hàng ngày từ Hà Nội và TP.HCM. Vé khứ hồi dao động từ 1.200.000 đến 2.500.000 VNĐ. Đi taxi từ sân bay về trung tâm Tuy Hòa mất khoảng 15 phút (~150.000 VNĐ).
            </p>
          </div>

          <div className="p-4 bg-white border border-stone-200 rounded-xl space-y-1.5 shadow-xs">
            <h3 className="font-bold text-stone-900 text-base text-red-700 flex items-center space-x-2">
              <span>🚆 Đường sắt (Tàu hỏa)</span>
            </h3>
            <p className="text-stone-700 leading-relaxed">
              Ga Tuy Hòa nằm ngay trung tâm thành phố. Khách từ TP.HCM mất khoảng 8 - 9 tiếng đi tàu đêm (chuyến SE2, SE4), ngủ một giấc đến sáng là tới nơi. Giá vé giường nằm từ 400.000 đến 850.000 VNĐ/chiều.
            </p>
          </div>

          <div className="p-4 bg-white border border-stone-200 rounded-xl space-y-1.5 shadow-xs">
            <h3 className="font-bold text-stone-900 text-base text-red-700 flex items-center space-x-2">
              <span>🛵 Thuê xe di chuyển nội thành Tuy Hòa</span>
            </h3>
            <p className="text-stone-700 leading-relaxed">
              Thuê xe máy tại Tuy Hòa rất phổ biến với giá từ 120.000 - 150.000 VNĐ/ngày. Đường xá Tuy Hòa rộng rãi, thoáng mát và rất dễ đi. Nếu đi nhóm đông hoặc gia đình, bạn có thể thuê xe ô tô tự lái hoặc hợp đồng xe du lịch trọn gói theo ngày.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 3: Khách sạn ---------------- */}
      <section id="khach-san" className="mb-12 scroll-mt-24">
        <div className="flex items-center space-x-3 mb-4 pb-2 border-b-2 border-red-700">
          <div className="w-9 h-9 rounded-xl bg-red-700 text-white flex items-center justify-center shrink-0">
            <Hotel className="w-5 h-5" />
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-stone-900">
            3. Khách sạn &amp; Lưu trú
          </h2>
        </div>

        <p className="mb-4 text-stone-800">
          Hệ thống lưu trú ở Tuy Hoà vô cùng đa dạng, từ các resort nghỉ dưỡng 5 sao ven biển cao cấp đến các khách sạn trung tâm và homestay thiết kế trẻ trung xinh xắn.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans text-xs my-6">
          <div className="p-4 bg-white border border-stone-200 rounded-xl space-y-2">
            <span className="font-bold text-red-700 uppercase bg-red-50 px-2 py-0.5 rounded border border-red-100">
              Resort &amp; Khách sạn 4-5 sao
            </span>
            <ul className="space-y-1.5 text-stone-700 pt-1">
              <li>• <strong>Rosa Alba Resort Tuy Hòa</strong>: Mặt tiền biển Độc Lập, hồ bơi vô cực ấn tượng.</li>
              <li>• <strong>Stelia Beach Resort</strong>: Phong cách Địa Trung Hải ngợp sắc xanh.</li>
              <li>• <strong>Mandala Wyndham Tuy Hòa</strong>: Khách sạn căn hộ hiện đại.</li>
              <li>• <strong>Sài Gòn - Phú Yên Hotel</strong>: Nằm ngay trung tâm thành phố.</li>
            </ul>
          </div>

          <div className="p-4 bg-white border border-stone-200 rounded-xl space-y-2">
            <span className="font-bold text-blue-700 uppercase bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
              Khách sạn 2-3 sao &amp; Homestay
            </span>
            <ul className="space-y-1.5 text-stone-700 pt-1">
              <li>• <strong>Sam House / Joy House</strong>: Homestay tone màu pastel vintage rực rỡ.</li>
              <li>• <strong>Juliet&apos;s House Homestay</strong>: Gần biển, không gian ấm cúng.</li>
              <li>• Khách sạn tuyến đường Hùng Vương, Nguyễn Huệ, Độc Lập: Giá chỉ 300.000 - 600.000 VNĐ/đêm.</li>
            </ul>
          </div>
        </div>

        <figure className="my-6">
          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80"
            alt="Khu nghỉ dưỡng ven biển Tuy Hòa"
            className="w-full h-64 sm:h-80 object-cover rounded-xl border border-stone-200"
          />
          <figcaption className="text-xs text-stone-500 font-sans mt-2 italic text-center">
            Nhiều khu nghỉ dưỡng ven biển Độc Lập (Tuy Hòa) sở hữu hồ bơi vô cực ngắm trọn bình minh.
          </figcaption>
        </figure>
      </section>

      {/* ---------------- SECTION 4: Chơi đâu ---------------- */}
      <section id="choi-dau" className="mb-12 scroll-mt-24">
        <div className="flex items-center space-x-3 mb-4 pb-2 border-b-2 border-red-700">
          <div className="w-9 h-9 rounded-xl bg-red-700 text-white flex items-center justify-center shrink-0">
            <Camera className="w-5 h-5" />
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-stone-900">
            4. Chơi đâu (Các điểm tham quan nổi tiếng)
          </h2>
        </div>

        <p className="mb-4 text-stone-800">
          Tuy Hoà sở hữu nhiều danh thắng kỳ vĩ được tạo hóa ưu ái ban tặng cùng các công trình kiến trúc biểu tượng tuyệt đẹp:
        </p>

        <div className="space-y-6 my-6">
          {/* Attraction 1 */}
          <div className="border border-stone-200 rounded-xl overflow-hidden bg-white shadow-xs">
            <img
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80"
              alt="Tháp Nghinh Phong Tuy Hoà"
              className="w-full h-56 sm:h-72 object-cover"
            />
            <div className="p-4 space-y-2 font-sans">
              <h3 className="font-extrabold text-stone-900 text-lg">
                Tháp Nghinh Phong - Quảng trường biển trung tâm Tuy Hòa
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                Lấy cảm hứng từ huyền thoại &ldquo;Trăm trứng nở trăm con&rdquo; và ghềnh đá đĩa kỳ vĩ, Tháp Nghinh Phong là biểu tượng check-in số một của du khách khi đặt chân đến Tuy Hoà. Đêm đến, tháp tỏa sáng rực rỡ với màn trình diễn ánh sáng khói sương huyền ảo.
              </p>
            </div>
          </div>

          {/* Attraction 2 */}
          <div className="border border-stone-200 rounded-xl overflow-hidden bg-white shadow-xs">
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80"
              alt="Gành Đá Đĩa Phú Yên"
              className="w-full h-56 sm:h-72 object-cover"
            />
            <div className="p-4 space-y-2 font-sans">
              <h3 className="font-extrabold text-stone-900 text-lg">
                Gành Đá Đĩa - Tuyệt tác địa chất tự nhiên
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                Cách Tuy Hoà khoảng 30km về phía Bắc, Gành Đá Đĩa bao gồm hàng ngàn cột đá bazan hình lục giác xếp chồng lên nhau như những chồng đĩa khổng lồ vươn xa ra biển xanh ngắt.
              </p>
            </div>
          </div>

          {/* Attraction 3 */}
          <div className="border border-stone-200 rounded-xl overflow-hidden bg-white shadow-xs">
            <img
              src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=80"
              alt="Bãi Xép - Bối cảnh phim Tôi thấy hoa vàng trên cỏ xanh"
              className="w-full h-56 sm:h-72 object-cover"
            />
            <div className="p-4 space-y-2 font-sans">
              <h3 className="font-extrabold text-stone-900 text-lg">
                Bãi Xép - Đồi cỏ thơ mộng &ldquo;Tôi thấy hoa vàng trên cỏ xanh&rdquo;
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                Bãi Xép nổi bật với đồi cỏ xanh ngắt sát mép vách đá nhô ra biển, nơi có vô số rặng xương rồng dại nở hoa vàng rực rỡ dưới nắng chiều.
              </p>
            </div>
          </div>

          {/* Attraction 4 list */}
          <div className="p-4 bg-stone-50 border border-stone-200 rounded-xl space-y-2 font-sans text-xs sm:text-sm">
            <h4 className="font-bold text-stone-900 text-base">
              Các điểm check-in hấp dẫn khác quanh Tuy Hòa:
            </h4>
            <ul className="space-y-2 text-stone-700">
              <li>• <strong>Hải đăng Đại Lãnh (Mũi Điện)</strong>: Đón những ánh nắng bình minh đầu tiên trên đất liền Việt Nam.</li>
              <li>• <strong>Tháp Nhạn</strong>: Ngọn tháp Chăm cổ trên đỉnh núi Nhạn ngay lòng thành phố Tuy Hoà.</li>
              <li>• <strong>Cầu gỗ Ông Cọp</strong>: Cầu gỗ dài nhất Việt Nam bắc qua sông Bình Định.</li>
              <li>• <strong>Nhà thờ Mằng Lăng</strong>: Nơi lưu giữ cuốn sách in chữ Quốc ngữ đầu tiên của linh mục Alexandre de Rhodes.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 5: Lịch trình gợi ý ---------------- */}
      <section id="lich-trinh-goi-y" className="mb-12 scroll-mt-24">
        <div className="flex items-center space-x-3 mb-4 pb-2 border-b-2 border-red-700">
          <div className="w-9 h-9 rounded-xl bg-red-700 text-white flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-stone-900">
            5. Lịch trình gợi ý khám phá Tuy Hoà (3 ngày 2 đêm)
          </h2>
        </div>

        <p className="mb-4 text-stone-800">
          Gợi ý lịch trình 3 ngày 2 đêm thiết kế tối ưu nhất giúp bạn vừa đi được các tuyến danh thắng phía Bắc - Nam, vừa tận hưởng trọn vẹn không khí ẩm thực phố biển Tuy Hoà.
        </p>

        <div className="space-y-4 font-sans text-xs sm:text-sm my-6">
          <div className="p-4 bg-[#F2F0E8] border-l-4 border-red-700 rounded-r-xl space-y-2">
            <h3 className="font-bold text-stone-900 text-base">
              Ngày 1: Check-in Tuy Hòa - Quảng trường Tháp Nghinh Phong - Tháp Nhạn
            </h3>
            <p className="text-stone-700 leading-relaxed">
              • <strong>Sáng</strong>: Đến Tuy Hoà, nhận phòng khách sạn, nghỉ ngơi. Ăn sáng bánh hỏi lòng heo Nguyễn Huệ.<br />
              • <strong>Chiều</strong>: Tham quan Tháp Nhạn, ngắm toàn cảnh thành phố Tuy Hoà từ trên cao. Ra Quảng trường check-in Tháp Nghinh Phong.<br />
              • <strong>Tối</strong>: Thưởng thức mắt cá ngừ đại dương trứ danh Bà Tám (đường Lê Duẩn).
            </p>
          </div>

          <div className="p-4 bg-[#F2F0E8] border-l-4 border-red-700 rounded-r-xl space-y-2">
            <h3 className="font-bold text-stone-900 text-base">
              Ngày 2: Tuyến phía Bắc (Mằng Lăng - Gành Đá Đĩa - Đầm O Loan - Bãi Xép)
            </h3>
            <p className="text-stone-700 leading-relaxed">
              • <strong>Sáng</strong>: Khởi hành đi Nhà thờ cổ Mằng Lăng -&gt; Gành Đá Đĩa tuyệt tác địa chất.<br />
              • <strong>Trưa</strong>: Ăn trưa hải sản &amp; sò huyết béo ngậy tại Đầm O Loan.<br />
              • <strong>Chiều</strong>: Thăm Bãi Xép &ldquo;Tôi thấy hoa vàng trên cỏ xanh&rdquo; -&gt; Hoàng hôn Cầu gỗ Ông Cọp.<br />
              • <strong>Tối</strong>: Dạo chợ đêm Tuy Hoà, ăn bún chả cá và chè giải khát.
            </p>
          </div>

          <div className="p-4 bg-[#F2F0E8] border-l-4 border-red-700 rounded-r-xl space-y-2">
            <h3 className="font-bold text-stone-900 text-base">
              Ngày 3: Bình minh Mũi Điện - Mua quà lưu niệm &amp; Tạm biệt Tuy Hòa
            </h3>
            <p className="text-stone-700 leading-relaxed">
              • <strong>4h30 sáng</strong>: Khởi hành đi Mũi Điện (Hải đăng Đại Lãnh) để đón ánh bình minh đầu tiên.<br />
              • <strong>Sáng</strong>: Trở về trung tâm, ghé chợ Tuy Hoà mua chả cá, bò một nắng kiến vàng làm quà.<br />
              • <strong>Trưa</strong>: Trả phòng khách sạn, ra sân bay/ga Tuy Hoà kết thúc hành trình.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 6: Đặc sản ---------------- */}
      <section id="dac-san" className="mb-12 scroll-mt-24">
        <div className="flex items-center space-x-3 mb-4 pb-2 border-b-2 border-red-700">
          <div className="w-9 h-9 rounded-xl bg-red-700 text-white flex items-center justify-center shrink-0">
            <Utensils className="w-5 h-5" />
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-stone-900">
            6. Đặc sản Tuy Hoà không thể bỏ qua
          </h2>
        </div>

        <p className="mb-4 text-stone-800">
          Ẩm thực Tuy Hoà tươi ngon, đậm đà vị biển với giá cả vô cùng bình dân hợp túi tiền:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans text-xs sm:text-sm my-6">
          <div className="p-4 bg-white border border-stone-200 rounded-xl space-y-2 shadow-xs">
            <h3 className="font-bold text-red-700 text-base">
              🍲 Mắt cá ngừ đại dương hầm thuốc bắc
            </h3>
            <p className="text-stone-700 leading-relaxed">
              Món ăn độc đáo nhất Tuy Hoà. Mắt cá ngừ tươi ngon hầm cùng táo tàu, kỷ tử trong hũ đất nung nóng hổi, ăn kèm rau hẹ tươi bào mỏng thơm nức bổ dưỡng.
            </p>
          </div>

          <div className="p-4 bg-white border border-stone-200 rounded-xl space-y-2 shadow-xs">
            <h3 className="font-bold text-red-700 text-base">
              🦪 Sò huyết Đầm O Loan
            </h3>
            <p className="text-stone-700 leading-relaxed">
              Sò huyết ở đây có thịt dầy, ngọt béo đậm đà. Bạn có thể thưởng thức sò huyết nướng mỡ hành, xào me cay hoặc rang muối ớt.
            </p>
          </div>

          <div className="p-4 bg-white border border-stone-200 rounded-xl space-y-2 shadow-xs">
            <h3 className="font-bold text-red-700 text-base">
              🍜 Bánh hỏi lòng heo mắm hẹ
            </h3>
            <p className="text-stone-700 leading-relaxed">
              Bánh hỏi mịn mượt thoa dầu hẹ xanh ươm, ăn kèm đĩa lòng heo luộc giòn rụm và chén mắm hẹ thơm lừng.
            </p>
          </div>

          <div className="p-4 bg-white border border-stone-200 rounded-xl space-y-2 shadow-xs">
            <h3 className="font-bold text-red-700 text-base">
              🐟 Bún chả cá &amp; Bún sứa
            </h3>
            <p className="text-stone-700 leading-relaxed">
              Nước dùng thanh ngọt nấu từ xương cá biển tươi, chả cá thu dai ngọt tự nhiên cùng sứa biển giòn sần sật.
            </p>
          </div>
        </div>

        <figure className="my-6">
          <img
            src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=80"
            alt="Đặc sản mắt cá ngừ đại dương và hải sản Tuy Hòa"
            className="w-full h-64 sm:h-80 object-cover rounded-xl border border-stone-200"
          />
          <figcaption className="text-xs text-stone-500 font-sans mt-2 italic text-center">
            Mắt cá ngừ đại dương hầm thuốc bắc - Món ăn tinh túy bổ dưỡng làm nên thương hiệu ẩm thực Tuy Hoà.
          </figcaption>
        </figure>
      </section>

      {/* ---------------- SECTION 7: Mua gì làm quà ---------------- */}
      <section id="mua-gi-lam-qua" className="mb-12 scroll-mt-24">
        <div className="flex items-center space-x-3 mb-4 pb-2 border-b-2 border-red-700">
          <div className="w-9 h-9 rounded-xl bg-red-700 text-white flex items-center justify-center shrink-0">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-stone-900">
            7. Mua gì làm quà khi du lịch Tuy Hoà
          </h2>
        </div>

        <p className="mb-4 text-stone-800">
          Kết thúc chuyến đi, bạn đừng quên mang về những thức quà đặc sản Tuy Hoà đậm đà tình nghĩa miền Trung dành tặng người thân và bạn bè:
        </p>

        <div className="space-y-3 font-sans text-xs sm:text-sm my-6">
          <div className="flex items-start space-x-3 p-3.5 bg-white border border-stone-200 rounded-xl">
            <div className="w-2.5 h-2.5 rounded-full bg-red-700 mt-1.5 shrink-0" />
            <div>
              <strong className="text-stone-900">Bò một nắng hai sương &amp; Muối kiến vàng:</strong>
              <span className="text-stone-700 ml-1">Thịt bò đùi tươi ướp gia vị phơi đúng một nắng, nướng trên than hồng chấm muối kiến vàng chua cay lạ miệng.</span>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3.5 bg-white border border-stone-200 rounded-xl">
            <div className="w-2.5 h-2.5 rounded-full bg-red-700 mt-1.5 shrink-0" />
            <div>
              <strong className="text-stone-900">Chả cá Tuy Hoà:</strong>
              <span className="text-stone-700 ml-1">Làm hoàn toàn từ cá thu tươi hoặc cá nhồng không pha bột, chiên vàng thơm phức hoặc hấp ngọt dai thanh mát.</span>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3.5 bg-white border border-stone-200 rounded-xl">
            <div className="w-2.5 h-2.5 rounded-full bg-red-700 mt-1.5 shrink-0" />
            <div>
              <strong className="text-stone-900">Bánh tráng Hòa Đa:</strong>
              <span className="text-stone-700 ml-1">Bánh tráng gạo dầy dặn dẻo thơm nướng giòn rụm hoặc dùng cuốn thịt luộc không hề bị gãy.</span>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3.5 bg-white border border-stone-200 rounded-xl">
            <div className="w-2.5 h-2.5 rounded-full bg-red-700 mt-1.5 shrink-0" />
            <div>
              <strong className="text-stone-900">Nước mắm Gành Đỏ:</strong>
              <span className="text-stone-700 ml-1">Nước mắm cá cơm tươi ủ chượp truyền thống nước cốt đậm đà độ đạm cao chuẩn vị biển khơi.</span>
            </div>
          </div>
        </div>

        {/* Footer Sharing & Rating box */}
        <div className="mt-10 p-6 bg-[#F2F0E8] rounded-2xl border border-stone-300 font-sans text-center space-y-3">
          <p className="text-sm font-bold text-stone-900">
            Bạn thấy Cẩm nang Du lịch Tuy Hoà này có hữu ích không?
          </p>
          <div className="flex justify-center space-x-2 text-xl cursor-pointer">
            <span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span>
          </div>
          <p className="text-xs text-stone-500">
            Đánh giá 4.9/5 dựa trên 340 lượt đánh giá từ độc giả VnExpress Du Lịch.
          </p>
          <button 
            onClick={onNavigateBackToArticle}
            className="mt-3 inline-flex items-center space-x-2 bg-red-700 hover:bg-red-800 text-white font-bold px-5 py-2.5 rounded-full text-xs transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Đọc lại bài viết Chùa Phước Điền</span>
          </button>
        </div>
      </section>
    </article>
  </div>
  );
};
