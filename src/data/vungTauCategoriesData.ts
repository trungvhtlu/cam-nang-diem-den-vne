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

export const VUNG_TAU_FAMOUS_DESTINATIONS_8: SubCategoryItem[] = [
  {
    id: 'tuong-chua-kito-vua',
    title: 'Tượng Chúa Kytô Vua',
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
    title: 'Hải đăng Vũng Tàu',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    summary: 'Tháp hải đăng trắng muốt cổ kính 160 năm tuổi với cung đường rợp bóng hoa giấy và hoa sứ, điểm ngắm hoàng hôn biển lãng mạn nhất.',
    categoryTag: 'Di tích cổ',
    readTime: '4 phút đọc',
    rating: 4.8,
    location: 'Đỉnh Núi Nhỏ, Phường 2',
    price: 'Miễn phí tham quan',
    highlights: ['Cung đường hoa giấy sống ảo', 'Ngắm hoàng hôn lãng mạn', 'Thưởng thức sữa chua & trứng lòng đào Cô Tiên']
  },
  {
    id: 'mui-nghinh-phong',
    title: 'Mũi Nghinh Phong & Cổng Trời',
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
    title: 'Bạch Dinh (Villa Blanche)',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80',
    summary: 'Tòa dinh thự sơn trắng thanh lịch giữa rừng hoa sứ cổ thụ sườn Núi Lớn, lưu giữ 19 khẩu thần công cổ và gốm sứ thời Khang Hy.',
    categoryTag: 'Lịch sử văn hóa',
    readTime: '4 phút đọc',
    rating: 4.6,
    location: 'Số 4 đường Trần Phú, Phường 1',
    price: '15.000 VNĐ / vé',
    highlights: ['Kiến trúc tân cổ điển Pháp', 'Vườn hoa sứ ngát hương', 'Bộ sưu tập súng thần công cổ']
  },
  {
    id: 'hon-ba-vung-tau',
    title: 'Đảo Hòn Bà',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    summary: 'Ngôi miếu cổ linh thiêng giữa biển Bãi Sau với con đường đá rẽ nước độc đáo xuất hiện mỗi khi thủy triều rút xuống.',
    categoryTag: 'Tâm linh biển',
    readTime: '4 phút đọc',
    rating: 4.7,
    location: 'Bãi Sau, Phường 2, TP Vũng Tàu',
    price: 'Miễn phí tham quan',
    highlights: ['Con đường đi bộ rẽ biển', 'Ngôi miếu cổ thiêng liêng', 'Trải nghiệm canh triều rút']
  },
  {
    id: 'ho-may-park',
    title: 'Khu du lịch Hồ Mây Park',
    image: 'https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=800&q=80',
    summary: 'Tổ hợp vui chơi giải trí phức hợp trên đỉnh Núi Lớn với tuyến cáp treo vượt biển, công viên nước, xe trượt dốc và hồ sinh thái.',
    categoryTag: 'Giải trí phức hợp',
    readTime: '5 phút đọc',
    rating: 4.8,
    location: 'Số 1A Trần Phú, Phường 1',
    price: '400.000 VNĐ / vé trọn gói',
    highlights: ['Cáp treo ngắm toàn cảnh biển', 'Trò chơi mạo hiểm & xe trượt', 'Công viên nước trên núi']
  },
  {
    id: 'doi-con-heo',
    title: 'Đồi Con Heo',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    summary: 'Ngọn đồi đá hoang sơ nhìn bao quát đường bờ biển cong vút của Bãi Sau, góc ngắm bình minh và hoàng hôn lý tưởng.',
    categoryTag: 'Check-in view cao',
    readTime: '3 phút đọc',
    rating: 4.6,
    location: 'Hẻm 222 Phan Chu Trinh, Phường 2',
    price: 'Miễn phí',
    highlights: ['Dải rào chắn sống ảo độc lạ', 'View ôm trọn cung đường Bãi Sau', 'Gió biển mát rượi']
  },
  {
    id: 'thich-ca-phat-dai',
    title: 'Thích Ca Phật Đài',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80',
    summary: 'Quần thể kiến trúc Phật giáo uy nghiêm trải rộng 28 hecta sườn Núi Lớn, tái hiện cuộc đời Đức Phật Thích Ca.',
    categoryTag: 'Di tích tôn giáo',
    readTime: '4 phút đọc',
    rating: 4.8,
    location: 'Số 608 đường Trần Phú, Phường 5',
    price: 'Miễn phí',
    highlights: ['Tượng Phật Thích Ca cao 10m', 'Không gian thanh tịnh sườn núi', 'Di tích lịch sử văn hóa cấp Quốc gia']
  }
];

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
    items: VUNG_TAU_FAMOUS_DESTINATIONS_8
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
        price: 'Từ 2.200.000 VNĐ / đêm',
        highlights: ['Bãi biển riêng tư Bãi Sau', 'Kiến trúc phong cách lâu đài Anh', 'Beach Club sôi động']
      },
      {
        id: 'pullman-vung-tau',
        title: 'Pullman Vũng Tàu – Khách sạn quốc tế 5 sao hiện đại',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
        summary: 'Khách sạn thương hiệu Accor cao cấp với kiến trúc mái vòm độc đáo, trung tâm hội nghị quốc tế và nhà hàng ẩm thực đa phong cách.',
        categoryTag: 'Khách sạn 5 sao',
        readTime: '4 phút đọc',
        rating: 4.8,
        location: '15 Thi Sách, Phường Thắng Tam',
        price: 'Từ 1.800.000 VNĐ / đêm',
        highlights: ['Kiến trúc mái vòm sang trọng', 'Hồ bơi ngoài trời rộng lớn', 'Tiêu chuẩn quốc tế Accor']
      },
      {
        id: 'marina-bay-vung-tau-resort-spa',
        title: 'Marina Bay Vung Tau Resort & Spa – Thiên đường ngắm hoàng hôn',
        image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
        summary: 'Khu nghỉ dưỡng 5 sao nằm biệt lập bên bờ biển Bãi Dâu với 100% phòng nghỉ hướng biển và 2 hồ bơi vô cực ngắm hoàng hôn lộng lẫy.',
        categoryTag: 'Resort biển',
        readTime: '5 phút đọc',
        rating: 4.9,
        location: '115 Trần Phú, Phường 5',
        price: 'Từ 2.500.000 VNĐ / đêm',
        highlights: ['Hồ bơi vô cực ngắm hoàng hôn', 'Không gian riêng tư yên tĩnh', 'Spa trị liệu cao cấp']
      },
      {
        id: 'ibis-styles-vung-tau',
        title: 'ibis Styles Vũng Tàu – Khách sạn trẻ trung view biển Bãi Sau',
        image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80',
        summary: 'Khách sạn sắc màu rực rỡ mang phong cách Pop Art tươi mới ngay mặt tiền đường Thùy Vân, sở hữu rooftop bar và hồ bơi vô cực tầng cao.',
        categoryTag: 'Boutique Hotel',
        readTime: '3 phút đọc',
        rating: 4.7,
        location: '117 Thùy Vân, Phường Thắng Tam',
        price: 'Từ 1.200.000 VNĐ / đêm',
        highlights: ['Hồ bơi vô cực rooftop', 'Sát bãi tắm Bãi Sau', 'Thiết kế trẻ trung sống ảo']
      }
    ]
  },
  'am-thuc': {
    id: 'am-thuc',
    slug: 'am-thuc',
    title: 'Ẩm thực tại Vũng Tàu',
    overviewTitle: 'Bản đồ Ẩm thực, Hải sản Tươi sống & Đặc sản Phố biển Vũng Tàu',
    overviewText: 'Thiên đường ẩm thực biển trứ danh với hải sản tươi ngon đậm đà, bánh khọt giòn rụm bọc tôm nhảy, lẩu cá đuối nấu măng chua cay nồng và bánh bông lan trứng muối thơm nức mũi.',
    overviewParagraphs: [
      'Ẩm thực Vũng Tàu là sự hòa quyện tuyệt vời giữa nguồn thủy hải sản dồi dào của biển Đông và bí quyết chế biến dân dã đặc trưng của người dân miền biển.',
      'Từ những quán ốc đêm tấp nập tại chợ Xóm Lưới, bánh khọt vàng ươm trên đường Hoàng Hoa Thám đến các nhà hàng hải sản ven biển đường Trần Phú, du khách sẽ không bao giờ thất vọng trước hương vị tươi ngon khó quên.'
    ],
    items: [
      {
        id: 'banh-khot-goc-vu-sua-vung-tau',
        title: 'Bánh khọt Vũng Tàu – Vỏ giòn rụm, nhân tôm biển tươi ngọt',
        image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
        summary: 'Món ăn biểu tượng với lớp vỏ chiên vàng giòn rụm, bên trên đặt tôm tươi ngọt thịt rắc mỡ hành và bột tôm chấy, ăn kèm rau sống và nước mắm chua ngọt.',
        categoryTag: 'Món ăn biểu tượng',
        readTime: '3 phút đọc',
        rating: 4.9,
        location: 'Đường Hoàng Hoa Thám / Trần Đồng',
        price: '60.000 – 80.000 VNĐ / đĩa',
        highlights: ['Bánh chiên tại chỗ nóng hổi', 'Tôm biển tươi giòn', 'Rau sống ăn kèm tươi non dồi dào']
      },
      {
        id: 'lau-ca-duoi-vung-tau',
        title: 'Lẩu cá đuối lá giang & măng chua cay nồng',
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
        summary: 'Thịt cá đuối tươi mềm ngọt sần sật sụn cá nấu cùng lá giang hoặc măng chua cay nồng nàn, ăn kèm bún tươi và rau muống giòn rụm.',
        categoryTag: 'Hải sản đặc sản',
        readTime: '4 phút đọc',
        rating: 4.8,
        location: 'Khu Trương Công Định / Hoàng Hoa Thám',
        price: '180.000 – 250.000 VNĐ / nồi',
        highlights: ['Cá đuối tươi giòn sụn', 'Nước dùng chua thanh đậm đà', 'Bữa tối ấm cúng cùng bạn bè']
      },
      {
        id: 'hai-san-cho-xom-luoi',
        title: 'Hải sản tươi sống Chợ Xóm Lưới – Chế biến thưởng thức tại chỗ',
        image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80',
        summary: 'Khu chợ hải sản nhộn nhịp nơi ghe tàu cập bến mỗi chiều: ghẹ xanh, tôm tích, mực trứng, ốc hương tươi rói hấp nướng mỡ hành ngay trước mắt du khách.',
        categoryTag: 'Chợ đêm hải sản',
        readTime: '4 phút đọc',
        rating: 4.7,
        location: 'Góc đường Nguyễn Công Trứ - Phan Bội Châu',
        price: '100.000 – 350.000 VNĐ / món',
        highlights: ['Tự tay chọn hải sản sống', 'Phí chế biến bình dân từ 20k', 'Không khí tấp nập sôi động']
      },
      {
        id: 'banh-bong-lan-trung-muoi-goc-cot-dien',
        title: 'Bánh bông lan trứng muối chà bông – Quà tặng ngọt ngào phố biển',
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
        summary: 'Bánh bông lan nướng lò than mềm xốp thơm lừng mùi bơ sữa kết hợp trứng muối bùi béo ngậy và phô mai kéo sợi thơm phức.',
        categoryTag: 'Quà biếu đặc sản',
        readTime: '3 phút đọc',
        rating: 4.9,
        location: 'Số 17B Nguyễn Tri Phương, Phường 7',
        price: '30.000 – 50.000 VNĐ / hộp',
        highlights: ['Nướng than truyền thống', 'Vị ngọt dịu quyện mằn mặn', 'Đóng hộp đẹp mắt làm quà']
      }
    ]
  }
};
