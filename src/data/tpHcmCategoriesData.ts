export interface SubCategoryItem {
  id: string;
  title: string;
  image: string;
  summary: string;
  categoryTag: string;
  readTime: string;
  rating?: number;
  location?: string;
  price?: string;
  url?: string;
  highlights?: string[];
}

export interface AudienceGuideItem {
  target: string;
  recommendation: string;
  suitableDestinations: string;
  image?: string;
  imageCaption?: string;
}

export interface WhyVisitPoint {
  title: string;
  description: string;
  image?: string;
  imageCaption?: string;
}

export interface SubCategoryData {
  id: string;
  slug: string;
  title: string;
  overviewTitle: string;
  overviewText: string;
  overviewParagraphs: string[];
  whyVisitPoints?: WhyVisitPoint[];
  audienceGuide?: AudienceGuideItem[];
  overviewCoverImage?: string;
  overviewCoverCaption?: string;
  items: SubCategoryItem[];
}

export const TP_HCM_SUB_CATEGORIES: Record<string, SubCategoryData> = {
  'vui-choi': {
    id: 'vui-choi',
    slug: 'vui-choi',
    title: 'Vui chơi tại TP HCM',
    overviewTitle: 'Tổng quan Điểm Vui chơi, Giải trí & Di tích Lịch sử TP HCM',
    overviewText: 'TP HCM (Sài Gòn) là trung tâm giải trí và văn hóa sôi động bậc nhất Việt Nam, nơi hội tụ từ các di tích lịch sử trăm năm như Dinh Độc Lập, Bưu điện Trung tâm đến các biểu tượng kiến trúc hiện đại chọc trời như Landmark 81 và buýt đường sông Saigon Waterbus.',
    overviewParagraphs: [
      'Được mệnh danh là "thành phố không ngủ", TP HCM luôn tràn đầy sức sống từ sáng sớm tinh mơ đến đêm khuya với vô vàn hoạt động vui chơi, tham quan và thưởng thức nghệ thuật.',
      'Du khách có thể khám phá lịch sử hào hùng tại Dinh Độc Lập, Bảo tàng Chứng tích Chiến tranh, Địa đạo Củ Chi; chiêm ngưỡng kiến trúc Gothic cổ kính của Nhà thờ Đức Bà, Bưu điện Trung tâm; hay trải nghiệm nhịp sống trẻ trung tại Phố đi bộ Nguyễn Huệ, Landmark 81 SkyView và tuyến buýt sông Waterbus.'
    ],
    whyVisitPoints: [
      {
        title: 'Di tích Lịch sử & Kiến trúc Di sản Bề thế',
        description: 'Dinh Độc Lập, Bưu điện Trung tâm Sài Gòn, Nhà hát Thành phố mang đậm dấu ấn kiến trúc Đông Dương và Pháp cổ điển tráng lệ.',
        image: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1200&q=80',
        imageCaption: 'Dinh Độc Lập - Di tích lịch sử quốc gia đặc biệt giữa trung tâm TP HCM.'
      },
      {
        title: 'Trải nghiệm Đô thị Hiện đại & Sông nước Sài Gòn',
        description: 'Tận hưởng tầm nhìn 360 độ từ đỉnh tháp Landmark 81 hay thả mình trên chuyến tàu Saigon Waterbus lướt sóng ngắm hoàng hôn rực rỡ.',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80',
        imageCaption: 'Hoàng hôn buông xuống trên dòng sông Sài Gòn nhìn về phía trung tâm hoa lệ.'
      }
    ],
    items: [
      {
        id: 'dinh-doc-lap',
        title: 'Dinh Độc Lập – Di tích lịch sử quốc gia đặc biệt',
        image: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=800&q=80',
        summary: 'Kiến trúc biểu tượng kết hợp triết lý phương Đông và hiện đại, nơi lưu giữ những hiện vật lịch sử quý giá của ngày thống nhất non sông.',
        categoryTag: 'Di tích Lịch sử',
        readTime: '5 phút đọc',
        rating: 4.9,
        location: '135 Nam Kỳ Khởi Nghĩa, Quận 1',
        price: '40.000 - 65.000 VNĐ / vé',
        highlights: ['Khám phá tầng hầm chỉ huy', 'Khuôn viên rợp bóng cây cổ thụ', 'Phòng khánh tiết và phòng trình quốc thư']
      },
      {
        id: 'saigon-waterbus',
        title: 'Saigon Waterbus – Buýt đường sông ngắm Sài Gòn',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
        summary: 'Trải nghiệm ngắm toàn cảnh các tòa nhà chọc trời và cầu Ba Son lộng lẫy từ mặt nước sông Sài Gòn với giá vé siêu tiết kiệm.',
        categoryTag: 'Trải nghiệm sông nước',
        readTime: '4 phút đọc',
        rating: 4.8,
        location: 'Ga tàu thủy Bạch Đằng, Quận 1',
        price: '15.000 VNĐ / lượt',
        highlights: ['Ngắm Landmark 81 từ sông', 'Gió mát trong lành', 'Ga tàu thủy check-in hiện đại']
      },
      {
        id: 'landmark-81-skyview',
        title: 'Landmark 81 SkyView – Đài quan sát cao nhất Việt Nam',
        image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
        summary: 'Đài quan sát ở tầng 79 - 81 đưa du khách chạm tay vào mây trời với cầu kính SkyTouch và kính viễn vọng quan sát toàn thành phố.',
        categoryTag: 'Check-in Hiện đại',
        readTime: '4 phút đọc',
        rating: 4.9,
        location: '720A Điện Biên Phủ, Quận Bình Thạnh',
        price: '300.000 - 500.000 VNĐ / vé',
        highlights: ['Cầu kính SkyTouch mạo hiểm', 'Tầm nhìn 360 độ từ độ cao 400m', 'Khu game thực tế ảo VR']
      },
      {
        id: 'dia-dao-cu-chi',
        title: 'Địa đạo Củ Chi – Mê cung ngầm huyền thoại',
        image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=800&q=80',
        summary: 'Hệ thống công sự ngầm dài hơn 250km được đào thủ công, kỳ tích lịch sử được thế giới khâm phục và bình chọn là điểm đến hàng đầu Đông Nam Á.',
        categoryTag: 'Di tích Lịch sử',
        readTime: '5 phút đọc',
        rating: 4.8,
        location: 'Xã Phú Hiệp, Huyện Củ Chi',
        price: '70.000 VNĐ / vé',
        highlights: ['Chui hầm địa đạo thực tế', 'Thưởng thức khoai mì chấm muối mè', 'Bắn súng thể thao quốc phòng']
      }
    ]
  },
  'luu-tru': {
    id: 'luu-tru',
    slug: 'luu-tru',
    title: 'Lưu trú tại TP HCM',
    overviewTitle: 'Hệ thống Khách sạn Cao cấp & Lưu trú Di sản TP HCM',
    overviewText: 'TP HCM sở hữu hệ sinh thái lưu trú đẳng cấp nhất cả nước, từ các khách sạn 5 sao mang tính di sản lịch sử tại trung tâm Quận 1 đến các khách sạn boutique nghệ thuật ven sông Sài Gòn.',
    overviewParagraphs: [
      'Tại trung tâm TP HCM, các khách sạn di sản như Caravelle Saigon, Hotel Majestic, Continental Saigon đưa du khách trở về không gian thanh lịch thế kỷ XX.',
      'Trong khi đó, The Reverie Saigon, Park Hyatt, Mia Saigon mang đến chuẩn mực nghỉ dưỡng xa hoa, tiện nghi chuẩn quốc tế.'
    ],
    items: [
      {
        id: 'the-reverie-saigon',
        title: 'The Reverie Saigon – Khách sạn siêu sang phong cách Ý hoàng gia',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        summary: 'Khách sạn 6 sao duy nhất nằm trong tòa nhà Times Square trên phố đi bộ Nguyễn Huệ với nội thất thủ công nhập khẩu hoàn toàn từ Ý.',
        categoryTag: 'Khách sạn 6 sao',
        readTime: '4 phút đọc',
        rating: 4.9,
        location: '22-36 Nguyễn Huệ, Quận 1',
        price: 'Từ 6.500.000 VNĐ/đêm',
        highlights: ['Nội thất Ý hoàng gia', 'Hồ bơi tràn viền ngoài trời', 'Nhà hàng ẩm thực cao cấp']
      },
      {
        id: 'caravelle-saigon',
        title: 'Caravelle Saigon – Biểu tượng khách sạn lịch sử từ năm 1959',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
        summary: 'Khách sạn 5 sao mang bề dày lịch sử tọa lạc ngay quảng trường Lam Sơn đối diện Nhà hát Thành phố, nơi lưu dấu nhiều nhà báo và ngoại giao quốc tế.',
        categoryTag: 'Khách sạn Di sản',
        readTime: '4 phút đọc',
        rating: 4.8,
        location: '19-23 Công trường Lam Sơn, Quận 1',
        price: 'Từ 3.500.000 VNĐ/đêm',
        highlights: ['Saigon Saigon Rooftop Bar huyền thoại', 'Vị trí đắc địa cạnh Nhà hát Lớn', 'Dịch vụ chuẩn mực quốc tế']
      }
    ]
  },
  'am-thuc': {
    id: 'am-thuc',
    slug: 'am-thuc',
    title: 'Ẩm thực TP HCM',
    overviewTitle: 'Bản đồ Ẩm thực TP HCM: Từ Ẩm thực Hẻm phố đến Sao Michelin',
    overviewText: 'TP HCM là kinh đô ẩm thực hội tụ tinh hoa của mọi miền đất nước và quốc tế: từ đĩa cơm tấm sườn nướng mỡ hành thơm nức, bánh mì giòn tan, hủ tiếu Nam Vang, ốc hẻm chợ đêm đến các nhà hàng fine dining đạt sao Michelin danh giá.',
    overviewParagraphs: [
      'Ẩm thực Sài Gòn - TP HCM có sự phóng khoáng, dung nạp mọi hương vị nhưng luôn giữ được cái chất đậm đà, tươi ngon và hào sảng đặc trưng phương Nam.',
      'Bất kể ngày hay đêm, du khách luôn có thể tìm thấy những món ngon nóng hổi tại các khu phố ẩm thực nức tiếng như Vĩnh Khánh (Quận 4), Phan Xích Long (Phú Nhuận), hay khu Chợ Lớn (Quận 5).'
    ],
    items: [
      {
        id: 'com-tam-ba-ghien',
        title: 'Cơm tấm Ba Ghiền – Đĩa cơm sườn nướng khổng lồ đạt Michelin Bib Gourmand',
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
        summary: 'Miếng sườn nướng than hoa to choán hết cả đĩa cơm, ướp gia vị đậm đà thơm lừng cả góc phố Đặng Văn Ngữ từ sáng đến tối.',
        categoryTag: 'Michelin Bib Gourmand',
        readTime: '3 phút đọc',
        rating: 4.8,
        location: '84 Đặng Văn Ngữ, Quận Phú Nhuận',
        price: '80.000 - 120.000 VNĐ / đĩa',
        highlights: ['Miếng sườn to đẫm sốt', 'Nước mắm tỏi ớt kẹo dẻo', 'Được Michelin vinh danh']
      },
      {
        id: 'banh-mi-huynh-hoa',
        title: 'Bánh mì Huỳnh Hoa – Ổ bánh mì "ô môi" nhân thịt chả nặng gần nửa ký',
        image: 'https://images.unsplash.com/photo-1626804475297-41608e074eb1?auto=format&fit=crop&w=800&q=80',
        summary: 'Ổ bánh mì giòn rụm nhồi đầy 5-6 lớp giò chả, thịt nguội, pate béo ngậy, bơ tươi và dưa leo đồ chua đặc trưng Sài Gòn.',
        categoryTag: 'Bánh mì Sài Gòn',
        readTime: '3 phút đọc',
        rating: 4.7,
        location: '26 Lê Thị Riêng, Quận 1',
        price: '65.000 - 75.000 VNĐ / ổ',
        highlights: ['Pate và bơ béo ngậy thơm lừng', 'Nhân thịt chả ngập tràn', 'Thương hiệu ẩm thực đường phố nổi tiếng']
      }
    ]
  }
};
