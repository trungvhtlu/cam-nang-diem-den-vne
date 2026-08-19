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

export const VUNG_TAU_SUB_CATEGORIES: Record<string, SubCategoryData> = {
  'vui-choi': {
    id: 'vui-choi',
    slug: 'vui-choi',
    title: 'Vui chơi tại Vũng Tàu',
    overviewTitle: 'Tổng quan Điểm Vui chơi, Giải trí & Tham quan Vũng Tàu',
    overviewText: 'Vũng Tàu là thành phố biển năng động kề cận TP HCM, nổi bật với sự giao thoa hài hòa giữa núi non và biển cả. Nơi đây sở hữu các danh thắng biểu tượng nổi tiếng như Tượng Chúa Kytô Vua lớn nhất châu Á, Ngọn Hải đăng trăm tuổi, Mũi Nghinh Phong lộng gió, Bạch Dinh cổ kính và tổ hợp giải trí Hồ Mây Park.',
    overviewParagraphs: [
      'Nằm cách TP HCM chỉ khoảng 2 giờ di chuyển bằng ô tô hoặc tàu cao tốc, Vũng Tàu từ lâu đã là điểm đến nghỉ dưỡng biển hàng đầu của du khách phương Nam. Với khí hậu ôn hòa nắng ấm quanh năm cùng đường bờ biển dài uốn lượn, thành phố sở hữu cảnh quan thiên nhiên kỳ thú kết hợp hài hòa giữa núi rừng và đại dương.',
      'Các điểm vui chơi tại Vũng Tàu trải rộng từ khu vực Núi Nhỏ với Tượng Chúa Kytô Vua, Ngọn Hải đăng Vũng Tàu ngắm trọn vẹn bình minh và hoàng hôn; Mũi Nghinh Phong với chiếc Cổng Trời huyền bí sát biển; Đồi Con Heo mộc mạc; đến khu vực Núi Lớn với di tích Bạch Dinh cổ kính và khu phức hợp giải trí cáp treo Hồ Mây Park.',
      'Dù bạn đi cùng gia đình, nhóm bạn trẻ hay tìm kiếm không gian lãng mạn lướt sóng biển chiều, Vũng Tàu luôn mang đến nguồn năng lượng tươi mát và trải nghiệm du lịch trọn vẹn.'
    ],
    whyVisitPoints: [
      {
        title: 'Biểu tượng Văn hóa & Danh thắng Biển Đặc sắc',
        description: 'Tượng Chúa Kytô Vua trên đỉnh Núi Nhỏ với chiều cao 32m đem lại tầm nhìn bao quát toàn cảnh thành phố biển, kết hợp Ngọn Hải đăng cổ kính được xây dựng từ thế kỷ XIX.',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
        imageCaption: 'Tượng Chúa Kytô Vua vươn mình trên đỉnh Núi Nhỏ bao quát trọn vẹn biển Vũng Tàu.'
      },
      {
        title: 'Check-in Độc đáo Giữa Núi & Đại Dương',
        description: 'Mũi Nghinh Phong với Cổng Trời rêu phong, Đồi Con Heo phóng khoáng và con đường đi bộ rẽ biển kỳ diệu sang Hòn Bà khi thủy triều rút.',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
        imageCaption: 'Mũi Nghinh Phong lộng gió quanh năm với chiếc Cổng Trời nhìn thẳng ra đại dương.'
      }
    ],
    items: [
      {
        id: 'tuong-chua-kito-vua',
        title: 'Tượng Chúa Kytô Vua – Biểu tượng đỉnh cao Núi Nhỏ',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
        summary: 'Tượng Chúa lớn nhất châu Á với 811 bậc thang leo núi và 133 bậc thang xoắn ốc bên trong thân tượng lên tới 2 cánh tay vươn ra biển.',
        categoryTag: 'Biểu tượng',
        readTime: '5 phút đọc',
        rating: 4.9,
        location: 'Đỉnh Núi Nhỏ, TP Vũng Tàu',
        price: 'Miễn phí vé vào cửa',
        highlights: ['Tầm nhìn 360 độ ngắm biển', 'Biểu tượng du lịch Vũng Tàu', '811 bậc thang leo núi rèn sức khỏe']
      },
      {
        id: 'hai-dang-vung-tau',
        title: 'Hải đăng Vũng Tàu – Ngọn hải đăng cổ 160 năm tuổi',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        summary: 'Tháp hải đăng trắng muốt cổ kính với cung đường đèo rợp bóng hoa giấy và hoa sứ, điểm ngắm hoàng hôn tuyệt mỹ nhất phố biển.',
        categoryTag: 'Di tích cổ',
        readTime: '4 phút đọc',
        rating: 4.8,
        location: 'Đỉnh Núi Nhỏ, Phường 2',
        price: 'Miễn phí tham quan',
        highlights: ['Cung đường hoa giấy sống ảo', 'Ngắm hoàng hôn lãng mạn', 'Thưởng thức sữa chua & trứng lòng đào Cô Tiên']
      },
      {
        id: 'mui-nghinh-phong',
        title: 'Mũi Nghinh Phong & Cổng Trời Vũng Tàu',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
        summary: 'Mũi đất vươn dài đón gió bốn mùa, một bên là Bãi Vọng Nguyệt, một bên là Bãi Hương Phong cùng chiếc Cổng Trời check-in nổi tiếng.',
        categoryTag: 'Check-in biển',
        readTime: '4 phút đọc',
        rating: 4.7,
        location: 'Số 1 đường Hạ Long, Phường 2',
        price: 'Miễn phí',
        highlights: ['Cổng Trời nhìn ra biển', 'Gió biển lộng mát quanh năm', 'Điểm chụp ảnh cưới & sống ảo']
      },
      {
        id: 'bach-dinh',
        title: 'Bạch Dinh (Villa Blanche) – Biệt thự kiến trúc Pháp cổ',
        image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80',
        summary: 'Tòa dinh thự sơn trắng thanh lịch giữa rừng hoa sứ cổ thụ sườn Núi Lớn, lưu giữ 19 khẩu thần công cổ và gốm sứ thời Khang Hy.',
        categoryTag: 'Lịch sử văn hóa',
        readTime: '4 phút đọc',
        rating: 4.6,
        location: 'Số 4 đường Trần Phú, Phường 1',
        price: '15.000 VNĐ / vé',
        highlights: ['Kiến trúc tân cổ điển Pháp', 'Vườn hoa sứ ngát hương', 'Bộ sưu tập súng thần công cổ']
      }
    ]
  },
  'luu-tru': {
    id: 'luu-tru',
    slug: 'luu-tru',
    title: 'Lưu trú tại Vũng Tàu',
    overviewTitle: 'Hệ thống Khách sạn, Resort & Homestay Biển Vũng Tàu',
    overviewText: 'Vũng Tàu sở hữu chuỗi khách sạn và khu nghỉ dưỡng ven biển đẳng cấp đa dạng phân khúc: từ resort 5 sao sang trọng hướng biển Bãi Sau, khách sạn boutique phong cách châu Âu tại Bãi Trước, đến các villa nguyên căn có hồ bơi riêng biệt.',
    overviewParagraphs: [
      'Với lợi thế bờ biển dài, hệ thống lưu trú tại Vũng Tàu phát triển rất hoàn chỉnh và phong phú, đáp ứng trọn vẹn nhu cầu từ du lịch gia đình, cặp đôi nghỉ dưỡng cuối tuần đến các đoàn khách hội nghị MICE.',
      'Dải đường ven biển Thùy Vân (Bãi Sau), Hạ Long và Trần Phú (Bãi Trước - Bãi Dâu) tập trung các khách sạn cao cấp bậc nhất với view trực diện biển, hồ bơi vô cực và bãi tắm riêng tư.'
    ],
    items: [
      {
        id: 'the-imperial-hotel-vung-tau',
        title: 'The Imperial Hotel Vung Tau – Khách sạn 5 sao cổ điển kiểu Anh',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        summary: 'Khách sạn 5 sao mang phong cách hoàng gia Victoria duy nhất tại Bãi Sau, sở hữu hồ bơi ngoài trời sát biển và cầu bộ hành riêng ra bãi cát.',
        categoryTag: 'Resort 5 sao',
        readTime: '4 phút đọc',
        rating: 4.9,
        location: '159 Thùy Vân, Phường Thắng Tam',
        price: 'Từ 2.500.000 VNĐ/đêm',
        highlights: ['Kiến trúc Hoàng gia sang trọng', 'Beach Club riêng tư', 'Bữa sáng buffet thượng hạng']
      },
      {
        id: 'marina-bay-vung-tau-resort',
        title: 'Marina Bay Vung Tau Resort & Spa – Thiên đường ngắm hoàng hôn Bãi Dâu',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
        summary: 'Khu nghỉ dưỡng 5 sao sang trọng nép mình bên bờ biển Trần Phú yên bình, sở hữu hồ bơi vô cực nước mặn nhìn thẳng ra biển cả bao la.',
        categoryTag: 'Resort nghỉ dưỡng',
        readTime: '4 phút đọc',
        rating: 4.8,
        location: '115 Trần Phú, Phường 5',
        price: 'Từ 2.200.000 VNĐ/đêm',
        highlights: ['Hồ bơi vô cực ngắm hoàng hôn', 'Không gian yên tĩnh biệt lập', 'Dịch vụ spa cao cấp']
      }
    ]
  },
  'am-thuc': {
    id: 'am-thuc',
    slug: 'am-thuc',
    title: 'Ẩm thực Vũng Tàu',
    overviewTitle: 'Thiên đường Ẩm thực Hải sản & Món ngon Đặc sản Phố biển Vũng Tàu',
    overviewText: 'Ẩm thực Vũng Tàu nổi danh với nguồn hải sản tươi ngon bậc nhất vừa đánh bắt trong ngày cùng các món ăn đường phố đậm đà khó quên như bánh khọt tôm tít, lẩu cá đuối măng chua, bánh bông lan trứng muối và gỏi cá mai.',
    overviewParagraphs: [
      'Đến Vũng Tàu mà chưa thưởng thức đĩa bánh khọt giòn rụm nóng hổi hay nồi lẩu cá đuối sôi sùng sục thì xem như chưa trọn vẹn chuyến đi.',
      'Các khu chợ đêm hải sản và nhà hàng bè nổi ven biển mang đến trải nghiệm thưởng thức hải sản sống được chế biến tại chỗ với hương vị tươi ngọt tự nhiên.'
    ],
    items: [
      {
        id: 'banh-khot-goc-vu-sua',
        title: 'Bánh khọt Gốc Vú Sữa – Quán bánh khọt lâu đời nhất Vũng Tàu',
        image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
        summary: 'Bánh đổ trên khuôn đất nung truyền thống với lớp vỏ ngoài vàng rụm, tôm biển tươi ngọt ăn cùng đu đủ bào chua ngọt và rau sống xanh mướt.',
        categoryTag: 'Đặc sản trứ danh',
        readTime: '3 phút đọc',
        rating: 4.8,
        location: '14 Nguyễn Trường Tộ, Phường 2',
        price: '60.000 - 80.000 VNĐ / phần',
        highlights: ['Đổ bánh trên khuôn lò than', 'Tôm biển tươi giòn ngọt', 'Nước mắm pha gia truyền']
      },
      {
        id: 'lau-ca-duoi-truong-cong-dinh',
        title: 'Lẩu cá đuối Trương Công Định – Món lẩu trứ danh sưởi ấm đêm biển',
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
        summary: 'Thịt cá đuối săn chắc, sụn giòn sần sật ninh trong nước dùng măng chua đậm đà ngọt thanh ăn kèm bún tươi và rau muống giòn.',
        categoryTag: 'Lẩu hải sản',
        readTime: '3 phút đọc',
        rating: 4.7,
        location: '40 Trương Công Định, Phường 3',
        price: '180.000 - 250.000 VNĐ / nồi',
        highlights: ['Cá đuối tươi giòn sụn', 'Nước lẩu chua ngọt cay nồng', 'Không gian quán ăn gia đình']
      }
    ]
  }
};
