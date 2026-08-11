import { ArticleData, DestinationPreset } from '../types';

export const VNEXPRESS_HEADER_CATEGORIES = [
  { id: 'thoi-su', label: 'Thời sự', href: '/thoi-su' },
  { id: 'goc-nhin', label: 'Góc nhìn', href: '/goc-nhin' },
  { id: 'the-gioi', label: 'Thế giới', href: '/the-gioi' },
  { id: 'video', label: 'Video', href: '/video' },
  { id: 'podcasts', label: 'Podcasts', href: '/podcasts' },
  { id: 'kinh-doanh', label: 'Kinh doanh', href: '/kinh-doanh' },
  { id: 'khoa-hoc', label: 'Khoa học', href: '/khoa-hoc' },
  { id: 'giai-tri', label: 'Giải trí', href: '/giai-tri' },
  { id: 'the-thao', label: 'Thể thao', href: '/the-thao' },
  { id: 'phap-luat', label: 'Pháp luật', href: '/phap-luat' },
  { id: 'giao-duc', label: 'Giáo dục', href: '/giao-duc' },
  { id: 'suc-khoe', label: 'Sức khỏe', href: '/suc-khoe' },
  { id: 'doi-song', label: 'Đời sống', href: '/doi-song' },
  { id: 'du-lich', label: 'Du lịch', href: '/du-lich', isActive: true },
  { id: 'so-hoa', label: 'Số hóa', href: '/so-hoa' },
  { id: 'xe', label: 'Xe', href: '/xe' },
  { id: 'y-kien', label: 'Ý kiến', href: '/y-kien' },
  { id: 'tam-su', label: 'Tâm sự', href: '/tam-su' }
];

export const DESTINATION_SUB_TABS = [
  { id: 'tat-ca', label: 'Tất cả', href: '#tat-ca' },
  { id: 'vui-choi', label: 'Vui chơi', href: '#vui-choi', isActive: true, badge: 'Đang xem' },
  { id: 'cam-nang', label: 'Cẩm nang', href: '#cam-nang' },
  { id: 'luu-tru', label: 'Lưu trú', href: '#luu-tru' },
  { id: 'am-thuc', label: 'Ẩm thực', href: '#am-thuc' },
  { id: 'check-in', label: 'Check-in', href: '#check-in' },
  { id: 'lich-trinh', label: 'Lịch trình 24h', href: '#lich-trinh' },
  { id: 'tour-hot', label: 'Tour & Trải nghiệm', href: '#tour-hot' }
];

export const PRIMARY_ARTICLE_DATA: ArticleData = {
  id: 'ngoi-chua-dak-lak-noi-tieng-voi-tuong-quan-am-dat-vao-tu-bien-5083194',
  title: 'Ngôi chùa Đắk Lắk nổi tiếng với tượng Quan Âm dạt vào từ biển',
  lead: 'Chùa Phước Điền (xã Hòa Xuân, khu vực Tuy Hòa cũ thuộc ranh giới kết nối du lịch Đắk Lắk - Duyên hải miền Trung) thu hút đông đảo du khách thập phương nhờ pho tượng Quan Âm bằng gỗ trôi dạt vào bờ biển được nhà chùa thỉnh về thờ phụng trang nghiêm.',
  publishDate: 'Thứ bảy, 25/5/2024, 08:30 (GMT+7)',
  author: 'Bùi Toàn - Tuấn Anh',
  authorRole: 'Phóng viên VnExpress Du Lịch',
  destination: {
    province: { name: 'Đăk Lăk', slug: 'dak-lak' },
    region: { name: 'Tuy Hoà', slug: 'tuy-hoa' },
    subCategory: { name: 'Vui chơi', slug: 'vui-choi' }
  },
  tags: [
    'Đắk Lắk',
    'Tuy Hòa',
    'Chùa Phước Điền',
    'Tượng Quan Âm',
    'Du lịch tâm linh',
    'Vui chơi Tuy Hòa',
    'Điểm đến Tây Nguyên'
  ],
  audioReaders: [
    { voice: 'Nữ miền Bắc (Hà Nội)', label: 'Giọng Nữ miền Bắc', duration: '4:15' },
    { voice: 'Nam miền Nam (Sài Gòn)', label: 'Giọng Nam miền Nam', duration: '4:12' },
    { voice: 'Nữ miền Nam', label: 'Giọng Nữ truyền cảm', duration: '4:20' }
  ],
  manualRelatedArticles: [
    {
      id: 'related-1',
      title: 'Hành trình khám phá các ngôi cổ tự linh thiêng trên cao nguyên Đắk Lắk',
      url: '#',
      publishTime: '24/5/2024'
    },
    {
      id: 'related-2',
      title: 'Kinh nghiệm di chuyển cung đường biển nối liền Tây Nguyên và Nam Trung Bộ',
      url: '#',
      publishTime: '22/5/2024'
    }
  ],
  contentSections: [
    {
      type: 'paragraph',
      text: 'Nằm ẩn mình giữa những tán cây xanh mát tại địa phận giáp ranh kết nối tuyến du lịch cao nguyên Đắk Lắk và miền duyên hải Tuy Hòa, chùa Phước Điền từ lâu đã trở thành điểm dừng chân tâm linh quen thuộc của người dân địa phương và du khách gần xa. Không chỉ nổi bật với kiến trúc mang đậm nét văn hóa Phật giáo truyền thống, nơi đây còn chứa đựng câu chuyện kỳ diệu về bức tượng Bồ Tát Quan Âm bằng gỗ hiếm có.'
    },
    {
      type: 'image',
      image: {
        url: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80',
        caption: 'Không gian linh thiêng, thanh tịnh bên trong chánh điện chùa Phước Điền, nơi tôn trí pho tượng Quan Âm đặc biệt được nhiều du khách tới chiêm bái.',
        credit: 'Ảnh: Bùi Toàn'
      }
    },
    {
      type: 'paragraph',
      text: 'Theo lời kể của các phật tử lâu năm, vào rạng sáng một ngày cuối năm 2005, ngư dân vùng biển gần đó phát hiện một pho tượng Phật bằng gỗ lim nguyên khối đang trôi dạt tấp vào bãi cát sau nhiều ngày sóng lớn. Tượng cao khoảng 1,6 m, dù thấm nước biển nhưng đường nét điêu khắc vẫn giữ được vẻ uy nghiêm, hiền từ và không hề bị mối mọt xâm hại.'
    },
    {
      type: 'subdestinations-widget',
      subdestinationsWidget: {
        title: 'Gợi ý điểm đến du lịch nổi bật tại Đắk Lắk',
        items: [
          {
            id: 'dak-lak-dray-nur',
            title: 'Du khách đổ về ngắm thác Dray Nur mùa nước đổ đẹp như tranh vẽ',
            image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
            hasCameraIcon: false,
            commentsCount: 21,
            url: '#'
          },
          {
            id: 'dak-lak-coffee-museum',
            title: 'Bảo tàng Thế giới Cà phê Buôn Ma Thuột ghi điểm nhờ kiến trúc nhà dài',
            image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
            hasCameraIcon: true,
            commentsCount: 103,
            url: '#'
          },
          {
            id: 'dak-lak-lak-lake',
            title: 'Chèo thuyền độc mộc ngắm bình minh bình yên trên Hồ Lắk rộng lớn',
            image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
            hasCameraIcon: false,
            commentsCount: 35,
            url: '#'
          },
          {
            id: 'dak-lak-buon-don',
            title: 'Cầu treo Buôn Đôn bắc qua sông Sêrêpôk thu hút hàng nghìn khách tham quan',
            image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
            hasCameraIcon: true,
            commentsCount: 48,
            url: '#'
          }
        ]
      }
    },
    {
      type: 'quote',
      quoteText: 'Khi hay tin có pho tượng Bồ Tát trôi dạt vào bờ, nhà chùa cùng phật tử và chính quyền địa phương đã cẩn trọng thỉnh tượng về chùa tu bổ, làm lễ an vị. Từ đó đến nay, rất đông du khách đến chiêm bái, cầu bình an cho gia đình và cầu cho quốc thái dân an.',
      quoteAuthor: 'Sư thầy trụ trì chùa Phước Điền chia sẻ với VnExpress'
    },
    {
      type: 'paragraph',
      text: 'Pho tượng được an vị trang nghiêm tại khuôn viên Điện Quan Âm nhìn ra hướng Đông. Xung quanh là vườn cây bồ đề và hồ hoa súng tỏa hương thơm mát. Khi ánh nắng sớm rọi qua những tán lá, bức tượng tôn lên vẻ trầm mặc, uy nghi khiến ai đặt chân đến cũng cảm nhận được sự bình yên trong tâm hồn.'
    },
    {
      type: 'image',
      image: {
        url: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1200&q=80',
        caption: 'Tượng Quan Âm được chạm khắc tinh xảo từ gỗ quý nguyên khối, giữ nguyên vân gỗ bóng mờ tự nhiên sau khi được thỉnh về từ biển lớn.',
        credit: 'Ảnh: Tuấn Anh'
      }
    },
    {
      type: 'infobox',
      infoboxTitle: 'Cẩm nang cho du khách ghé thăm Chùa Phước Điền',
      infoboxItems: [
        'Thời gian mở cửa: Từ 05:30 đến 18:00 hằng ngày, kể cả dịp lễ Tết.',
        'Trang phục: Khách tham quan cần mặc trang phục lịch sự, kín đáo (quần dài, áo có tay) khi vào chánh điện và khu vực linh thiêng.',
        'Thời điểm tham quan lý tưởng: Buổi sáng sớm từ 7:00 - 9:00 hoặc lúc hoàng hôn buông xuống, không gian cực kỳ tĩnh lặng mát mẻ.',
        'Kết hợp lịch trình: Có thể tham quan chùa kết hợp với các điểm check-in ven Tuy Hoà và hải trình khám phá hồ trên núi Đắk Lắk.'
      ]
    },
    {
      type: 'paragraph',
      text: 'Đặc biệt vào những ngày rằm, mùng một hay Lễ Phật Đản, Vu Lan, hàng nghìn du khách từ Buôn Ma Thuột (Đắk Lắk), Tuy Hòa và các tỉnh lân cận tìm về chùa tham dự lễ hoa đăng, nghe giảng pháp và thưởng thức những bữa cơm chay thanh tịnh do chính phật tử chuẩn bị. Cảnh quan nơi đây chính là sự giao hòa tuyệt đẹp giữa khí hậu mát mẻ của vùng cao nguyên với luồng gió mát lành từ biển thổi vào.'
    },
    {
      type: 'image',
      image: {
        url: 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1200&q=80',
        caption: 'Khuôn viên tĩnh lặng với những mái ngói rêu phong và đèn lồng truyền thống tạo nên điểm đến yên bình trong hành trình khám phá Đắk Lắk - Tuy Hòa.',
        credit: 'Ảnh: Bùi Toàn'
      }
    },
    {
      type: 'paragraph',
      text: 'Du khách khi ghé thăm Đắk Lắk và Tuy Hòa không chỉ được chiêm ngưỡng thiên nhiên hùng vĩ, khám phá văn hóa cồng chiêng đặc sắc mà còn có dịp lắng lòng trước những chốn thiền môn thanh tịnh như chùa Phước Điền, nơi lưu giữ những duyên lành từ biển cả.'
    }
  ],
  autoRecommendations: {
    handbookRegion: {
      id: 'handbook-tuy-hoa',
      title: 'Cẩm nang du lịch Tuy Hoà',
      subtitle: 'Thành phố hoa vàng trên cỏ xanh & biển cả',
      destinationName: 'Tuy Hoà',
      destinationType: 'region',
      coverImage: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=800&q=80',
      summary: 'Tổng hợp chi tiết kinh nghiệm khám phá Tuy Hoà: từ Gành Đá Đĩa, Tháp Nghinh Phong, Hải đăng Đại Lãnh đến thiên đường ẩm thực mắt cá ngừ đại dương.',
      readTime: '15 phút đọc • Cập nhật tháng 5/2024',
      url: '/du-lich/dak-lak/tuy-hoa/cam-nang',
      topics: [
        { label: 'Thời điểm đẹp nhất', iconName: 'Sun', url: '#thoi-diem' },
        { label: 'Điểm check-in must-go', iconName: 'MapPin', url: '#diem-den' },
        { label: 'Đặc sản hải sản đêm', iconName: 'Utensils', url: '#am-thuc' },
        { label: 'Khách sạn & Homestay', iconName: 'Home', url: '#luu-tru' }
      ]
    },
    handbookProvince: {
      id: 'handbook-dak-lak',
      title: 'Cẩm nang du lịch Đăk Lăk',
      subtitle: 'Trái tim đại ngàn Tây Nguyên hùng vĩ',
      destinationName: 'Đăk Lăk',
      destinationType: 'province',
      coverImage: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
      summary: 'Toàn bộ bí kíp săn mây Buôn Ma Thuột, chèo thuyền trên Hồ Lắk, chinh phục cụm thác Dray Nur - Dray Sap và trải nghiệm văn hóa cồng chiêng bản địa.',
      readTime: '18 phút đọc • Cập nhật mới nhất',
      url: '/du-lich/dak-lak/cam-nang',
      topics: [
        { label: 'Mùa hoa cà phê trắng rừng', iconName: 'Calendar', url: '#mua-hoa' },
        { label: 'Bảo tàng Thế giới Cà phê', iconName: 'Compass', url: '#bao-tang' },
        { label: 'Thác nước hùng vĩ', iconName: 'Waves', url: '#thac-nuoc' },
        { label: 'Lịch trình 3 ngày 2 đêm', iconName: 'Navigation', url: '#lich-trinh' }
      ]
    },
    regionArticles: [
      {
        id: 'tuyhoa-art-1',
        title: 'Tháp Nghinh Phong Tuy Hòa - Biểu tượng kiến trúc ven biển hút hàng nghìn khách check-in',
        thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
        publishTime: '2 giờ trước',
        category: 'Check-in Tuy Hoà',
        commentsCount: 42,
        url: '#',
        destinationTag: 'Tuy Hoà'
      },
      {
        id: 'tuyhoa-art-2',
        title: '5 quán mắt cá ngừ đại dương hầm thuốc bắc thơm ngon nức tiếng Tuy Hòa',
        thumbnail: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
        publishTime: '1 ngày trước',
        category: 'Ẩm thực Tuy Hoà',
        commentsCount: 29,
        url: '#',
        destinationTag: 'Tuy Hoà'
      },
      {
        id: 'tuyhoa-art-3',
        title: 'Ngắm bình minh đầu tiên trên đất liền ở Mũi Điện - Trải nghiệm không thể bỏ lỡ',
        thumbnail: 'https://images.unsplash.com/photo-1495954484750-af469f2f9be5?auto=format&fit=crop&w=600&q=80',
        publishTime: '3 ngày trước',
        category: 'Vui chơi',
        commentsCount: 68,
        url: '#',
        destinationTag: 'Tuy Hoà'
      },
      {
        id: 'tuyhoa-art-4',
        title: 'Kinh nghiệm du lịch Bãi Xép - Nơi bối cảnh phim Tôi thấy hoa vàng trên cỏ xanh',
        thumbnail: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
        publishTime: '5 ngày trước',
        category: 'Cẩm nang',
        commentsCount: 15,
        url: '#',
        destinationTag: 'Tuy Hoà'
      }
    ],
    provinceArticles: [
      {
        id: 'daklak-art-1',
        title: 'Thác Dray Nur mùa nước đổ: Bức tranh thủy mặc giữa lòng cao nguyên Đắk Lắk',
        thumbnail: 'https://images.unsplash.com/photo-1432462770865-65b70566d673?auto=format&fit=crop&w=600&q=80',
        publishTime: '4 giờ trước',
        category: 'Vui chơi Đăk Lăk',
        commentsCount: 84,
        url: '#',
        destinationTag: 'Đăk Lăk'
      },
      {
        id: 'daklak-art-2',
        title: 'Bảo tàng Thế giới Cà phê Buôn Ma Thuột: Không gian văn hóa độc bản ở Tây Nguyên',
        thumbnail: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80',
        publishTime: 'Hôm qua',
        category: 'Check-in',
        commentsCount: 56,
        url: '#',
        destinationTag: 'Đăk Lăk'
      },
      {
        id: 'daklak-art-3',
        title: 'Trải nghiệm chèo thuyền độc mộc và ngắm hoàng hôn tía trên Hồ Lắk thơ mộng',
        thumbnail: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=600&q=80',
        publishTime: '2 ngày trước',
        category: 'Tour & Trải nghiệm',
        commentsCount: 31,
        url: '#',
        destinationTag: 'Đăk Lăk'
      },
      {
        id: 'daklak-art-4',
        title: 'Top 7 món ngon đặc sản Đắk Lắk phải thử: Bún đỏ, gà nướng bản Đôn và rượu cần',
        thumbnail: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80',
        publishTime: '4 ngày trước',
        category: 'Ẩm thực Đăk Lăk',
        commentsCount: 92,
        url: '#',
        destinationTag: 'Đăk Lăk'
      }
    ],
    nearbyHandbook: {
      id: 'handbook-quy-nhon',
      title: 'Cẩm nang du lịch Quy Nhơn',
      subtitle: 'Thiên đường biển đảo Kỳ Co - Eo Gió rực rỡ nắng vàng',
      destinationName: 'Quy Nhơn (Địa điểm lân cận)',
      destinationType: 'region',
      coverImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      summary: 'Không chỉ có Kỳ Co, Eo Gió, tháp Đôi cổ kính hay ghềnh Ráng Tiên Sa, Quy Nhơn còn sở hữu vô số bãi biển hoang sơ cùng nền ẩm thực hải sản bún chả cá trứ danh.',
      readTime: '15 phút đọc • Cập nhật mới nhất',
      url: '/du-lich/quy-nhon/cam-nang',
      topics: [
        { label: 'Check-in Kỳ Co - Eo Gió', iconName: 'Compass', url: '#ky-co' },
        { label: 'Ghềnh Ráng Tiên Sa', iconName: 'Camera', url: '#ghenh-rang' },
        { label: 'Bún chả cá & Bánh xèo tôm nhảy', iconName: 'Utensils', url: '#am-thuc' },
        { label: 'Kinh nghiệm du lịch Quy Nhơn', iconName: 'BookOpen', url: '#kinh-nghiem' }
      ]
    },
    nearbyArticles: [
      {
        id: 'quynhon-art-1',
        title: 'Kinh nghiệm đi cano ra đảo Kỳ Co nước xanh ngắt như Maldives thu nhỏ',
        thumbnail: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80',
        publishTime: '3 giờ trước',
        category: 'Cẩm nang Quy Nhơn',
        commentsCount: 38,
        url: '#',
        destinationTag: 'Quy Nhơn'
      },
      {
        id: 'quynhon-art-2',
        title: 'Thưởng thức bún chả cá và bánh xèo tôm nhảy giòn rụm tại phố biển Quy Nhơn',
        thumbnail: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
        publishTime: '1 ngày trước',
        category: 'Ẩm thực Quy Nhơn',
        commentsCount: 51,
        url: '#',
        destinationTag: 'Quy Nhơn'
      },
      {
        id: 'quynhon-art-3',
        title: 'Cung đường Eo Gió ngắm hoàng hôn ngút ngàn đẹp bậc nhất miền Trung',
        thumbnail: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&q=80',
        publishTime: '2 ngày trước',
        category: 'Check-in Quy Nhơn',
        commentsCount: 44,
        url: '#',
        destinationTag: 'Quy Nhơn'
      },
      {
        id: 'quynhon-art-4',
        title: 'Lịch trình 3 ngày 2 đêm vi vu Quy Nhơn – Phú Yên kết nối hai thiên đường biển',
        thumbnail: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80',
        publishTime: '4 ngày trước',
        category: 'Lịch trình 24h',
        commentsCount: 67,
        url: '#',
        destinationTag: 'Quy Nhơn'
      }
    ]
  },
  comments: [
    {
      id: 'cmt-1',
      author: 'Nguyễn Văn Hùng',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80',
      time: '26/5/2024, 09:12',
      content: 'Chùa Phước Điền rất thanh tịnh, mình có dịp đi cùng gia đình năm ngoái. Tượng Quan Âm bằng gỗ bằng mắt thường nhìn rất có hồn và trang nghiêm. Kiến trúc quanh chùa cây xanh mát rượi.',
      likes: 45,
      replies: [
        {
          id: 'rep-1',
          author: 'Minh Trang',
          time: '26/5/2024, 10:05',
          content: 'Đúng đó bạn, vào sáng sớm nghe tiếng chuông chùa giữa cao nguyên tĩnh lặng thực sự thấy tâm hồn thư thái.',
          likes: 12
        }
      ]
    },
    {
      id: 'cmt-2',
      author: 'Phạm Thanh Sơn',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&h=100&q=80',
      time: '25/5/2024, 14:30',
      content: 'Bài viết có hệ thống menu phân cấp mới "Du lịch > Đăk Lăk > Tuy Hoà > Vui chơi" rất rõ ràng. Giờ muốn xem các bài Vui chơi khác của Tuy Hoà hay Đắk Lắk chỉ cần bấm vào thanh menu trên là thấy ngay, không bị lạc thông tin như trước.',
      likes: 68
    },
    {
      id: 'cmt-3',
      author: 'Hoàng Liên',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80',
      time: '25/5/2024, 11:15',
      content: 'Phần Cẩm nang du lịch Đăk Lăk và Tuy Hoà bên dưới rất hữu ích cho ai đang lên lịch trình hè này. Cảm ơn báo VnExpress!',
      likes: 29
    }
  ]
};

export const DESTINATION_PRESETS: DestinationPreset[] = [
  {
    id: 'preset-default',
    label: 'Chuẩn theo bài báo: Đăk Lăk > Tuy Hoà > Vui chơi',
    hierarchy: {
      province: { name: 'Đăk Lăk', slug: 'dak-lak' },
      region: { name: 'Tuy Hoà', slug: 'tuy-hoa' },
      subCategory: { name: 'Vui chơi', slug: 'vui-choi' }
    },
    articleTitle: 'Ngôi chùa Đắk Lắk nổi tiếng với tượng Quan Âm dạt vào từ biển'
  },
  {
    id: 'preset-buonmathuot',
    label: 'Thử nghiệm cấu trúc: Đăk Lăk > Buôn Ma Thuột > Cẩm nang',
    hierarchy: {
      province: { name: 'Đăk Lăk', slug: 'dak-lak' },
      region: { name: 'Buôn Ma Thuột', slug: 'buon-ma-thuot' },
      subCategory: { name: 'Cẩm nang', slug: 'cam-nang' }
    },
    articleTitle: 'Lịch trình 3 ngày 2 đêm săn mây và thưởng thức cà phê Buôn Ma Thuột'
  },
  {
    id: 'preset-khanhhoa',
    label: 'Thử nghiệm tỉnh khác: Khánh Hoà > Nha Trang > Vui chơi',
    hierarchy: {
      province: { name: 'Khánh Hoà', slug: 'khanh-hoa' },
      region: { name: 'Nha Trang', slug: 'nha-trang' },
      subCategory: { name: 'Vui chơi', slug: 'vui-choi' }
    },
    articleTitle: 'Kinh nghiệm vui chơi trọn vẹn tại các hòn đảo đẹp nhất vịnh Nha Trang'
  }
];
