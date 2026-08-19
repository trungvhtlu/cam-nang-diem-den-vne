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
  { id: 'vui-choi', label: 'Vui chơi', href: '#vui-choi', isActive: true, badge: 'Đang xem' },
  { id: 'luu-tru', label: 'Lưu trú', href: '#luu-tru' },
  { id: 'am-thuc', label: 'Ẩm thực', href: '#am-thuc' }
];

export const PRIMARY_ARTICLE_DATA: ArticleData = {
  id: 'dinh-doc-lap-sai-gon-di-tich-lich-su-quoc-gia-dac-biet',
  title: 'Dinh Độc Lập - Di tích lịch sử biểu tượng giữa trái tim TP HCM',
  lead: 'Tọa lạc giữa khuôn viên rợp bóng cây cổ thụ tại trung tâm Quận 1 (kết nối trực tiếp tuyến du lịch TP HCM - Vũng Tàu), Dinh Độc Lập là tuyệt tác kiến trúc kết hợp triết lý phương Đông và nghệ thuật hiện đại, chứng nhân cho những thời khắc lịch sử trọng đại của dân tộc.',
  publishDate: 'Thứ tư, 19/8/2026, 08:30 (GMT+7)',
  author: 'Bùi Toàn - Tuấn Anh',
  authorRole: 'Phóng viên VnExpress Du Lịch',
  destination: {
    province: { name: 'TP HCM', slug: 'tp-hcm' },
    region: { name: 'TP HCM', slug: 'tp-hcm' },
    subCategory: { name: 'Vui chơi', slug: 'vui-choi' }
  },
  tags: [
    'TP HCM',
    'Vũng Tàu',
    'Dinh Độc Lập',
    'Du lịch TP HCM',
    'Vui chơi Vũng Tàu',
    'Kiến trúc Sài Gòn',
    'Điểm đến phương Nam'
  ],
  audioReaders: [
    { voice: 'Nữ miền Bắc (Hà Nội)', label: 'Giọng Nữ miền Bắc', duration: '4:15' },
    { voice: 'Nam miền Nam (Sài Gòn)', label: 'Giọng Nam miền Nam', duration: '4:12' },
    { voice: 'Nữ miền Nam', label: 'Giọng Nữ truyền cảm', duration: '4:20' }
  ],
  manualRelatedArticles: [
    {
      id: 'related-1',
      title: 'Hành trình khám phá các công trình kiến trúc di sản hơn 100 năm tại TP HCM',
      url: '#',
      publishTime: '18/8/2026'
    },
    {
      id: 'related-2',
      title: 'Kinh nghiệm trải nghiệm tàu cao tốc tuyến sông biển kết nối TP HCM và Vũng Tàu',
      url: '#',
      publishTime: '17/8/2026'
    }
  ],
  contentSections: [
    {
      type: 'paragraph',
      text: 'Nằm ngay trung tâm Quận 1 rợp bóng cây xanh, Dinh Độc Lập (Hội trường Thống Nhất) là một trong những điểm tham quan lịch sử - văn hóa hàng đầu thu hút hàng triệu du khách trong nước và quốc tế mỗi năm khi đến với TP HCM.'
    },
    {
      type: 'image',
      image: {
        url: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1200&q=80',
        caption: 'Toàn cảnh Dinh Độc Lập tráng lệ soi bóng bên thảm cỏ xanh mướt và đài phun nước trung tâm. Ảnh: VnExpress Du Lịch',
        credit: 'Ảnh: Bùi Toàn'
      }
    },
    {
      type: 'paragraph',
      text: 'Công trình được thiết kế bởi Kiến trúc sư tài hoa Ngô Viết Thụ theo phong cách hiện đại kết hợp bố cục chữ Hán truyền thống mang ý nghĩa Cát Tường, tượng trưng cho sự thịnh vượng và trường tồn. Toàn bộ khuôn viên dinh rộng hơn 12 hecta với hơn 100 căn phòng được bài trí trang nhã.'
    },
    {
      type: 'subdestinations-widget',
      subdestinationsWidget: {
        title: 'Gợi ý điểm đến du lịch nổi bật',
        items: [
          {
            id: 'vung-tau',
            title: 'Vũng Tàu',
            image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
            hasCameraIcon: false,
            commentsCount: 68,
            url: '#'
          },
          {
            id: 'nha-trang',
            title: 'Nha Trang',
            image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
            hasCameraIcon: true,
            commentsCount: 103,
            url: '#'
          },
          {
            id: 'mui-ne',
            title: 'Mũi Né',
            image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80',
            hasCameraIcon: false,
            commentsCount: 35,
            url: '#'
          },
          {
            id: 'da-lat',
            title: 'Đà Lạt',
            image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
            hasCameraIcon: true,
            commentsCount: 142,
            url: '#'
          },
          {
            id: 'phu-quoc',
            title: 'Phú Quốc',
            image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
            hasCameraIcon: false,
            commentsCount: 89,
            url: '#'
          },
          {
            id: 'quy-nhon',
            title: 'Quy Nhơn',
            image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
            hasCameraIcon: true,
            commentsCount: 48,
            url: '#'
          },
          {
            id: 'hoi-an',
            title: 'Hội An',
            image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
            hasCameraIcon: false,
            commentsCount: 67,
            url: '#'
          },
          {
            id: 'can-tho',
            title: 'Cần Thơ',
            image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
            hasCameraIcon: true,
            commentsCount: 54,
            url: '#'
          }
        ]
      }
    },
    {
      type: 'quote',
      quoteText: 'Dinh Độc Lập không chỉ là một công trình kiến trúc tuyệt mỹ mà còn là nơi lưu giữ linh hồn và ký ức lịch sử hào hùng của Sài Gòn - TP HCM.',
      quoteAuthor: 'Ban Quản lý Di tích Lịch sử Dinh Độc Lập'
    },
    {
      type: 'paragraph',
      text: 'Du khách khi đến đây có thể tham quan phòng khánh tiết lộng lẫy, phòng họp nội các, khu nhà ở của gia đình tổng thống và hệ thống hầm chỉ huy kiên cố được trang bị bản đồ tác chiến và máy móc thông tin liên lạc nguyên bản thời kỳ trước 1975.'
    },
    {
      type: 'image',
      image: {
        url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80',
        caption: 'Từ ban công Dinh Độc Lập nhìn ra đại lộ Lê Duẩn thẳng tắp rợp bóng me bay tuyệt đẹp.',
        credit: 'Ảnh: Tuấn Anh'
      }
    },
    {
      type: 'infobox',
      infoboxTitle: 'Cẩm nang cho du khách ghé thăm Dinh Độc Lập',
      infoboxItems: [
        'Thời gian mở cửa: Từ 08:00 đến 16:30 hằng ngày, kể cả thứ 7, Chủ nhật và ngày lễ.',
        'Giá vé tham quan: 40.000 VNĐ / người lớn; 20.000 VNĐ / sinh viên; 10.000 VNĐ / trẻ em.',
        'Trang phục: Du khách mặc trang phục lịch sự, không mang vũ khí, chất cháy nổ hay động vật vào khuôn viên.',
        'Kết hợp lịch trình: Có thể dễ dàng đi bộ sang Bưu điện Trung tâm, Nhà thờ Đức Bà, Đường sách Nguyễn Văn Bình và bến tàu Saigon Waterbus.'
      ]
    },
    {
      type: 'paragraph',
      text: 'Sau chuyến tham quan Dinh Độc Lập, du khách có thể dễ dàng kết nối hành trình khám phá phố biển Vũng Tàu kề cận chỉ bằng một chuyến tàu cao tốc 2 giờ hoặc xe limousine êm ái.'
    }
  ],
  autoRecommendations: {
    handbookRegion: {
      id: 'handbook-vung-tau',
      title: 'Cẩm nang du lịch Vũng Tàu',
      subtitle: 'Thành phố biển ngập tràn nắng gió kề cận TP HCM',
      destinationName: 'Vũng Tàu',
      destinationType: 'region',
      coverImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
      summary: 'Tổng hợp trọn bộ kinh nghiệm khám phá Vũng Tàu: Tượng Chúa Kytô Vua, Hải đăng trăm tuổi, Mũi Nghinh Phong, Bãi Sau và thiên đường bánh khọt, lẩu cá đuối trứ danh.',
      readTime: '15 phút đọc • Cập nhật mới nhất',
      url: '/du-lich/tp-hcm/vung-tau/cam-nang',
      topics: [
        { label: 'Thời điểm đẹp nhất', iconName: 'Sun', url: '#thoi-diem' },
        { label: 'Tượng Chúa & Hải đăng', iconName: 'MapPin', url: '#diem-den' },
        { label: 'Bánh khọt & Lẩu cá đuối', iconName: 'Utensils', url: '#am-thuc' },
        { label: 'Khách sạn & Resort ven biển', iconName: 'Home', url: '#luu-tru' }
      ]
    },
    handbookProvince: {
      id: 'handbook-tp-hcm',
      title: 'Cẩm nang du lịch TP HCM',
      subtitle: 'Trái tim kinh tế & văn hóa sôi động phương Nam',
      destinationName: 'TP HCM',
      destinationType: 'province',
      coverImage: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=800&q=80',
      summary: 'Toàn bộ bí kíp khám phá Sài Gòn - TP HCM: Dinh Độc Lập, Landmark 81 SkyView, Saigon Waterbus, Chợ Bến Thành và bản đồ ẩm thực đường phố đến nhà hàng Michelin.',
      readTime: '18 phút đọc • Cập nhật mới nhất',
      url: '/du-lich/tp-hcm/cam-nang',
      topics: [
        { label: 'Di tích & Kiến trúc di sản', iconName: 'Calendar', url: '#di-tich' },
        { label: 'Saigon Waterbus trên sông', iconName: 'Compass', url: '#waterbus' },
        { label: 'Landmark 81 SkyView', iconName: 'Waves', url: '#landmark-81' },
        { label: 'Lịch trình 3 ngày 2 đêm', iconName: 'Navigation', url: '#lich-trinh' }
      ]
    },
    regionArticles: [
      {
        id: 'tuong-chua-kito-vua',
        title: 'Tượng Chúa Kytô Vua: Tượng Chúa lớn nhất châu Á trên đỉnh Núi Nhỏ',
        thumbnail: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80',
        publishTime: '2 giờ trước',
        category: 'Biểu tượng Núi Nhỏ',
        commentsCount: 53,
        url: '#',
        destinationTag: 'Vũng Tàu'
      },
      {
        id: 'hai-dang-vung-tau',
        title: 'Hải đăng Vũng Tàu: Tháp hải đăng cổ kính 160 năm tuổi ngắm trọn hoàng hôn',
        thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
        publishTime: '4 giờ trước',
        category: 'Di tích 160 năm',
        commentsCount: 68,
        url: '#',
        destinationTag: 'Vũng Tàu'
      },
      {
        id: 'mui-nghinh-phong',
        title: 'Mũi Nghinh Phong & Cổng Trời: Tọa độ đón gió bốn mùa tuyệt đẹp',
        thumbnail: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
        publishTime: '1 ngày trước',
        category: 'Check-in Cổng Trời',
        commentsCount: 47,
        url: '#',
        destinationTag: 'Vũng Tàu'
      },
      {
        id: 'bach-dinh',
        title: 'Bạch Dinh (Villa Blanche): Dinh thự Pháp cổ 120 năm tuổi soi bóng Bãi Trước',
        thumbnail: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80',
        publishTime: '2 ngày trước',
        category: 'Kiến trúc Pháp cổ',
        commentsCount: 38,
        url: '#',
        destinationTag: 'Vũng Tàu'
      },
      {
        id: 'hon-ba-vung-tau',
        title: 'Đảo Hòn Bà: Ngôi miếu cổ và con đường rẽ biển độc nhất vô nhị',
        thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
        publishTime: '3 ngày trước',
        category: 'Con đường rẽ biển',
        commentsCount: 29,
        url: '#',
        destinationTag: 'Vũng Tàu'
      },
      {
        id: 'ho-may-park',
        title: 'Khu du lịch Hồ Mây Park: Tổ hợp cáp treo vượt biển và giải trí trên đỉnh núi',
        thumbnail: 'https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=600&q=80',
        publishTime: '4 ngày trước',
        category: 'Cáp treo & Giải trí',
        commentsCount: 42,
        url: '#',
        destinationTag: 'Vũng Tàu'
      },
      {
        id: 'doi-con-heo',
        title: 'Đồi Con Heo: Điểm ngắm bình minh và toàn cảnh Bãi Sau hoang sơ tuyệt đẹp',
        thumbnail: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
        publishTime: '5 ngày trước',
        category: 'View trọn Bãi Sau',
        commentsCount: 35,
        url: '#',
        destinationTag: 'Vũng Tàu'
      },
      {
        id: 'thich-ca-phat-dai',
        title: 'Thích Ca Phật Đài: Quần thể kiến trúc Phật giáo tôn nghiêm trên sườn Núi Lớn',
        thumbnail: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80',
        publishTime: '6 ngày trước',
        category: 'Di tích Phật giáo',
        commentsCount: 31,
        url: '#',
        destinationTag: 'Vũng Tàu'
      }
    ],
    provinceArticles: [
      {
        id: 'tphcm-art-1',
        title: 'Dinh Độc Lập: Kiệt tác kiến trúc lịch sử giữa trung tâm Sài Gòn hoa lệ',
        thumbnail: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=600&q=80',
        publishTime: '4 giờ trước',
        category: 'Di tích TP HCM',
        commentsCount: 84,
        url: '#',
        destinationTag: 'TP HCM'
      },
      {
        id: 'tphcm-art-2',
        title: 'Trải nghiệm du thuyền Saigon Waterbus ngắm hoàng hôn rực rỡ buông xuống sông Sài Gòn',
        thumbnail: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
        publishTime: 'Hôm qua',
        category: 'Trải nghiệm',
        commentsCount: 56,
        url: '#',
        destinationTag: 'TP HCM'
      },
      {
        id: 'tphcm-art-3',
        title: 'Khám phá Landmark 81 SkyView: Đứng trên đài quan sát cao nhất Việt Nam',
        thumbnail: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80',
        publishTime: '2 ngày trước',
        category: 'Check-in',
        commentsCount: 31,
        url: '#',
        destinationTag: 'TP HCM'
      },
      {
        id: 'tphcm-art-4',
        title: 'Top 10 quán cơm tấm, bánh mì và hủ tiếu ngon bậc nhất Sài Gòn được du khách săn đón',
        thumbnail: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80',
        publishTime: '4 ngày trước',
        category: 'Ẩm thực TP HCM',
        commentsCount: 92,
        url: '#',
        destinationTag: 'TP HCM'
      }
    ],
    nearbyHandbook: {
      id: 'handbook-can-gio',
      title: 'Cẩm nang du lịch Cần Giờ',
      subtitle: 'Ốc đảo xanh dự trữ sinh quyển thế giới ven biển',
      destinationName: 'Cần Giờ (Địa điểm lân cận)',
      destinationType: 'region',
      coverImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
      summary: 'Khám phá rừng ngập mặn Vàm Sát, đảo Khỉ hoang dã, bãi biển Ba Động và chợ hải sản Hàng Dương tươi rói giá bình dân.',
      readTime: '12 phút đọc • Cập nhật mới nhất',
      url: '/du-lich/can-gio/cam-nang',
      topics: [
        { label: 'Khu sinh thái Vàm Sát', iconName: 'Compass', url: '#vam-sat' },
        { label: 'Chợ hải sản Hàng Dương', iconName: 'Utensils', url: '#cho-hang-duong' },
        { label: 'Đảo Khỉ tự nhiên', iconName: 'Camera', url: '#dao-khi' },
        { label: 'Lịch trình 1 ngày cuối tuần', iconName: 'BookOpen', url: '#kinh-nghiem' }
      ]
    },
    nearbyArticles: [
      {
        id: 'cangio-art-1',
        title: 'Kinh nghiệm phượt Cần Giờ 1 ngày cuối tuần chỉ với 300.000 đồng',
        thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
        publishTime: '3 giờ trước',
        category: 'Cẩm nang Cần Giờ',
        commentsCount: 38,
        url: '#',
        destinationTag: 'Cần Giờ'
      },
      {
        id: 'cangio-art-2',
        title: 'Ăn sập chợ hải sản Hàng Dương Cần Giờ: Tôm tích, cua ghẹ hấp nóng hổi tại chỗ',
        thumbnail: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80',
        publishTime: '1 ngày trước',
        category: 'Ẩm thực Cần Giờ',
        commentsCount: 51,
        url: '#',
        destinationTag: 'Cần Giờ'
      }
    ]
  },
  comments: [
    {
      id: 'cmt-1',
      author: 'Nguyễn Văn Hùng',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80',
      time: '19/8/2026, 09:12',
      content: 'Dinh Độc Lập khuôn viên rất rợp bóng cây xanh mát mẻ, kiến trúc bề thế và lưu giữ trọn vẹn những ký ức lịch sử hào hùng của dân tộc. Sau khi tham quan đi tàu cao tốc ra Vũng Tàu nghỉ dưỡng rất tiện lợi!',
      likes: 45,
      replies: [
        {
          id: 'rep-1',
          author: 'Minh Trang',
          time: '19/8/2026, 10:05',
          content: 'Đúng đó bạn, cuối tuần làm chuyến TP HCM - Vũng Tàu vừa ngắm di sản vừa tận hưởng biển xanh là chuẩn bài.',
          likes: 12
        }
      ]
    },
    {
      id: 'cmt-2',
      author: 'Phạm Thanh Sơn',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&h=100&q=80',
      time: '19/8/2026, 14:30',
      content: 'Hệ thống menu phân cấp "TP HCM > Vũng Tàu > Vui chơi • Lưu trú • Ẩm thực • Tin tức" rất trực quan, tìm kiếm tin tức và cẩm nang cực kỳ tiện.',
      likes: 68
    },
    {
      id: 'cmt-3',
      author: 'Hoàng Liên',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80',
      time: '19/8/2026, 11:15',
      content: 'Cẩm nang du lịch TP HCM và Vũng Tàu đầy đủ và chi tiết quá! Rất hữu ích cho ai đang lên kế hoạch du lịch.',
      likes: 29
    }
  ]
};

export const DESTINATION_PRESETS: DestinationPreset[] = [
  {
    id: 'preset-default',
    label: 'Chuẩn theo bài báo: TP HCM > Vũng Tàu > Vui chơi',
    hierarchy: {
      province: { name: 'TP HCM', slug: 'tp-hcm' },
      region: { name: 'Vũng Tàu', slug: 'vung-tau' },
      subCategory: { name: 'Vui chơi', slug: 'vui-choi' }
    },
    articleTitle: 'Dinh Độc Lập - Di tích lịch sử biểu tượng giữa trái tim TP HCM'
  },
  {
    id: 'preset-quan1',
    label: 'Thử nghiệm cấu trúc: TP HCM > Quận 1 > Cẩm nang',
    hierarchy: {
      province: { name: 'TP HCM', slug: 'tp-hcm' },
      region: { name: 'Quận 1', slug: 'quan-1' },
      subCategory: { name: 'Cẩm nang', slug: 'cam-nang' }
    },
    articleTitle: 'Lịch trình 3 ngày 2 đêm khám phá tinh hoa văn hóa và ẩm thực Sài Gòn'
  }
];
