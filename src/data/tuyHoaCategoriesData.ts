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
}

export interface WhyVisitPoint {
  title: string;
  description: string;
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
  items: SubCategoryItem[];
}

export const TUY_HOA_SUB_CATEGORIES: Record<string, SubCategoryData> = {
  'vui-choi': {
    id: 'vui-choi',
    slug: 'vui-choi',
    title: 'Vui chơi tại Tuy Hoà',
    overviewTitle: 'Tổng quan Điểm Vui chơi, Giải trí & Tham quan Tuy Hoà',
    overviewText: 'Tuy Hoà (Phú Yên) được ví như "viên ngọc thô" quyến rũ của vùng duyên hải Nam Trung Bộ. Không xô xồ hay hối hả như các thành phố du lịch sầm uất khác, các điểm vui chơi tham quan tại Tuy Hoà ghi dấu ấn sâu sắc nhờ sự kết hợp tài tình giữa tuyệt tác địa chất triệu năm, bờ biển dài xanh ngắt và những công trình kiến trúc độc đáo mang tính biểu tượng văn hóa.',
    overviewParagraphs: [
      'Tuy Hoà (Phú Yên) quyến rũ du khách nhờ sự kết hợp hài hòa giữa cảnh sắc thiên nhiên kỳ vĩ, bờ biển dài hiền hòa và những di tích kiến trúc độc đáo mang đậm dấu ấn văn hóa lịch sử. Khác với sự nhộn nhịp xô xồ ở các đô thị du lịch lớn, điểm đến tại Tuy Hoà mang lại cảm giác bình yên, hoang sơ nhưng vô cùng ấn tượng.',
      'Hệ thống các điểm tham quan vui chơi tại Tuy Hoà được chia thành hai dải rõ rệt: Khu vực nội thành rực rỡ với Quảng trường Tháp Nghinh Phong - kiệt tác kiến trúc hiện đại bên bờ biển, Tháp Nhạn cổ kính lung linh soi bóng bên sông Đà Rằng; và Khu vực ven biển ngoại thành với Gành Đá Đĩa (kiệt tác đá lục giác 200 triệu năm hiếm có thế giới), Bãi Xép mộng mơ rạng rỡ đồi cỏ hoa vàng xương rồng, Mũi Điện (Hải đăng Đại Lãnh) đón bình minh sớm nhất đất liền, cùng Cầu gỗ Ông Cọp mộc mạc trải dài trên dòng sông xanh.',
      'Dù bạn muốn tìm kiếm cảm giác chinh phục thiên nhiên hoang sơ, tận hưởng không gian biển xanh mát rượi, dạo chơi ngắm cảnh đêm hay chụp những bộ ảnh sống ảo triệu like, Tuy Hoà luôn sẵn sàng đáp ứng trọn vẹn sự mong đợi của du khách.'
    ],
    whyVisitPoints: [
      {
        title: 'Kỳ quan Thiên nhiên & Địa chất Độc nhất',
        description: 'Sở hữu Gành Đá Đĩa - một trong 4 ghềnh đá đĩa tự nhiên kỳ vĩ nhất thế giới cùng dải bờ biển Bãi Xép hoang sơ ngập tràn xương rồng dại.'
      },
      {
        title: 'Trải nghiệm Văn hóa & Di sản Đong đầy',
        description: 'Từ Tháp Nhạn Champa cổ kính ngàn năm tuổi đến Quảng trường Tháp Nghinh Phong đạt giải thưởng kiến trúc châu Á.'
      },
      {
        title: 'Không gian Yên bình & Môi trường Trong lành',
        description: 'Môi trường sinh thái chưa bị thương mại hóa, con người Tuy Hoà chân chất hiền hòa, chi phí tham quan cực kỳ hợp lý.'
      }
    ],
    audienceGuide: [
      {
        target: 'Gia đình có trẻ nhỏ & Người cao tuổi',
        recommendation: 'Nên ưu tiên các điểm di chuyển thuận tiện, không gian rộng rãi bằng phẳng như Quảng trường Tháp Nghinh Phong và Tháp Nhạn.',
        suitableDestinations: 'Tháp Nghinh Phong, Tháp Nhạn, Công viên ven biển Tuy Hòa'
      },
      {
        target: 'Giới trẻ, Phượt thủ & Tín đồ Nhiếp ảnh',
        recommendation: 'Thích hợp chinh phục các danh thắng thiên nhiên kỳ vĩ, săn khung hình đại dương ngoại cảnh góc rộng ngoạn mục.',
        suitableDestinations: 'Gành Đá Đĩa, Bãi Xép, Mũi Điện, Cầu gỗ Ông Cọp'
      },
      {
        target: 'Cặp đôi & Khách yêu Văn hóa Lịch sử',
        recommendation: 'Lựa chọn tuyệt vời cho các buổi chiều ngắm hoàng hôn lãng mạn bên sông Đà Rằng và thưởng thức nghệ thuật Chăm cổ.',
        suitableDestinations: 'Tháp Nhạn chiều muộn, Bãi Xép hoàng hôn, Vịnh Vũng Rô'
      }
    ],
    overviewCoverImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    items: [
      {
        id: 'item-nghinh-phong',
        title: 'Quảng trường Tháp Nghinh Phong - Biểu tượng du lịch Tuy Hòa',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
        summary: 'Công trình kiến trúc độc đáo lấy cảm hứng từ truyền thuyết Trăm trứng nở trăm con và Gành Đá Đĩa, điểm tập trung dạo biển & ngắm trình diễn ánh sáng khói sương về đêm hấp dẫn nhất Tuy Hoà.',
        categoryTag: 'Biểu tượng Tuy Hòa',
        readTime: '5 phút đọc',
        rating: 4.9,
        location: 'Đường Độc Lập, Phường 9, Thành phố Tuy Hòa',
        highlights: ['Kiến trúc đạt giải quốc tế', 'Trình diễn ánh sáng laser về đêm', 'Sát mặt biển lộng gió']
      },
      {
        id: 'item-ganh-da-dia',
        title: 'Gành Đá Đĩa - Kiệt tác địa chất hiếm có trên thế giới',
        image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
        summary: 'Các cột đá bazan hình lục giác xếp chồng tự nhiên vươn xa ra đại dương xanh thẫm, tạo nên khung cảnh ngoạn mục thu hút đông đảo du khách trong và ngoài nước.',
        categoryTag: 'Danh thắng Quốc gia',
        readTime: '7 phút đọc',
        rating: 4.95,
        location: 'Xã An Đông, Huyện Tuy An, Phú Yên (cách Tuy Hòa 30km)',
        highlights: ['Kiệt tác đá lục giác 200 triệu năm', 'Góc chụp ảnh đại dương kỳ vĩ', 'Hít thở không khí biển trong lành']
      },
      {
        id: 'item-bai-xep',
        title: 'Bãi Xép - Đồi cỏ hoa vàng "Tôi thấy hoa vàng trên cỏ xanh"',
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
        summary: 'Thảm cỏ xanh ngắt sát vách đá dựng đứng rô rộ những rặng xương rồng dại nở hoa vàng thơ mộng, bối cảnh phim điện ảnh nổi tiếng thu hút triệu trái tim du khách.',
        categoryTag: 'Check-in Điện ảnh',
        readTime: '6 phút đọc',
        rating: 4.85,
        location: 'Xã An Chấn, Huyện Tuy An (cách Tuy Hòa 12km)',
        highlights: ['Đồi cỏ rặng xương rồng độc đáo', 'Bờ biển cát vàng mịn', 'Ngắm hoàng hôn thơ mộng']
      },
      {
        id: 'item-mui-dien',
        title: 'Mũi Điện (Hải đăng Đại Lãnh) - Nơi đón bình minh đầu tiên trên đất liền',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        summary: 'Trải nghiệm đón những tia nắng đầu tiên của ngày mới từ ngọn hải đăng cổ kính vươn mình giữa biển trời Đông Hòa, ngắm toàn cảnh Bãi Môn hoang sơ.',
        categoryTag: 'Cực Đông Đất Liền',
        readTime: '8 phút đọc',
        rating: 4.9,
        location: 'Xã Hòa Tâm, Thị xã Đông Hòa (cách Tuy Hòa 35km)',
        highlights: ['Đón bình minh sớm nhất Việt Nam', 'Bãi Môn nước xanh ngọc bích', 'Ngọn hải đăng lịch sử 130 năm']
      },
      {
        id: 'item-thap-nhan',
        title: 'Tháp Nhạn - Di tích kiến trúc Nghệ thuật Chăm cổ kính',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        summary: 'Ngọn tháp Chăm lung linh soi bóng bên dòng sông Đà Rằng, điểm thưởng thức toàn cảnh thành phố Tuy Hoà về đêm và các đêm diễn múa Chăm truyền thống.',
        categoryTag: 'Văn hóa Di tích',
        readTime: '4 phút đọc',
        rating: 4.75,
        location: 'Đỉnh núi Nhạn, Phường 1, Thành phố Tuy Hòa',
        highlights: ['Kiến trúc Champa thế kỷ XII', 'Ngắm trọn toàn cảnh Tuy Hòa', 'Biểu diễn văn hóa dân gian cuối tuần']
      },
      {
        id: 'item-cau-ong-cop',
        title: 'Cầu gỗ Ông Cọp - Cầu gỗ dài nhất Việt Nam',
        image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
        summary: 'Cây cầu gỗ tuy thô sơ dài gần 800m bắc qua sông Bình Định, tọa độ check-in chiều tà soi bóng mộc mạc yên bình quyến rũ biết bao nhiếp ảnh gia.',
        categoryTag: 'Độc đáo Mộc mạc',
        readTime: '5 phút đọc',
        rating: 4.8,
        location: 'Thị xã Sông Cầu - Tuy An (gần QL1A)',
        highlights: ['Cầu gỗ mộc mạc dài 800m', 'Khung cảnh hoàng hôn sông nước', 'Thích hợp phượt xe máy']
      }
    ]
  },

  'luu-tru': {
    id: 'luu-tru',
    slug: 'luu-tru',
    title: 'Lưu trú tại Tuy Hoà',
    overviewTitle: 'Tổng quan Khách sạn, Resort & Homestay Nghỉ dưỡng Tuy Hoà',
    overviewText: 'Tuy Hoà cung cấp hệ thống lưu trú phát triển hiện đại với đa dạng phân khúc từ 5 sao sang trọng đến homestay trẻ trung. Việc chọn điểm lưu trú phù hợp sẽ nâng tầm chuyến đi của bạn thêm phần trọn vẹn.',
    overviewParagraphs: [
      'Hạ tầng lưu trú tại Tuy Hoà (Phú Yên) đang có sự bứt phá mạnh mẽ cả về chất lượng lẫn số lượng. Từ những khu nghỉ dưỡng 5 sao sang trọng trải dài mặt biển Độc Lập đến các chuỗi homestay decor phong cách vintage trẻ trung, Tuy Hoà sẵn sàng đáp ứng mọi nhu cầu nghỉ ngơi và ngân sách du lịch của du khách.',
      'Sự phân hóa lưu trú ở Tuy Hoà rất rõ ràng: Dải đường biển ven đại dương (đường Độc Lập và Lê Duẩn) quy tụ các resort cao cấp bậc nhất như Rosa Alba Resort, Stelia Beach Resort và Sala Tuy Hoa Hotel — nơi sở hữu hồ bơi vô cực tràn bờ, đường hầm thông ra bãi tắm riêng và các villa ẩn mình dưới rặng phi lao. Trong khi đó, khu vực trung tâm thành phố (đại lộ Hùng Vương, Trần Hưng Đạo, Nguyễn Huệ) tập trung các tòa tháp khách sạn hiện đại như Mandala Wyndham Tuy Hòa và hàng chục homestay xinh xắn giá mềm.',
      'Du khách có thể dễ dàng lựa chọn chốn dừng chân phù hợp dựa vào mục đích chuyến đi: Nghỉ dưỡng sang trọng thư thái cùng gia đình hay chuyến đi phượt tự do khám phá phố phường cùng nhóm bạn.'
    ],
    whyVisitPoints: [
      {
        title: 'Vị trí Đa dạng & View Biển Tuyệt Đẹp',
        description: 'Nhiều khách sạn & resort nằm sát biển Độc Lập, cho phép du khách ngắm nhìn bình minh rực rỡ ngay từ ban công phòng ngủ.'
      },
      {
        title: 'Chi phí Lưu trú Cực kỳ Hợp lý',
        description: 'Giá phòng tại Tuy Hoà luôn dễ chịu hơn rõ rệt so với Nha Trang hay Quy Nhơn, chi phí dịch vụ đi kèm vô cùng bình dân.'
      },
      {
        title: 'Dịch vụ Thân thiện & Hiếu khách',
        description: 'Đội ngũ nhân viên và chủ homestay bản địa luôn nồng hậu, sẵn sàng tư vấn lịch trình ăn uống và hỗ trợ thuê xe máy giá rẻ.'
      }
    ],
    audienceGuide: [
      {
        target: 'Gia đình & Du khách Nghỉ dưỡng Cao cấp',
        recommendation: 'Nên ưu tiên các Resort 5 sao mặt biển đường Độc Lập để hưởng thụ tiện nghi hồ bơi, buffet ăn sáng và bãi tắm riêng an toàn.',
        suitableDestinations: 'Rosa Alba Resort, Stelia Beach Resort, Sala Tuy Hoa'
      },
      {
        target: 'Doanh nhân & Khách thích Tiện nghi Hiện đại',
        recommendation: 'Phù hợp với các khách sạn căn hộ cao tầng ngay trung tâm đại lộ Hùng Vương, dễ di chuyển và view toàn cảnh thành phố.',
        suitableDestinations: 'Mandala Wyndham Tuy Hòa, Kaya Hotel Tuy Hòa'
      },
      {
        target: 'Giới trẻ, Phượt thủ & Nhóm bạn tự túc',
        recommendation: 'Nên chọn các Homestay vintage gần biển hoặc gần chợ đêm với chi phí hợp lý, góc chụp ảnh đẹp và tự do nấu nướng.',
        suitableDestinations: 'Sam House, Joy House, Juliet\'s House Homestay'
      }
    ],
    overviewCoverImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    items: [
      {
        id: 'item-rosa-alba',
        title: 'Rosa Alba Resort Tuy Hòa - Resort 5 sao mặt biển Độc Lập',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        summary: 'Khu nghỉ dưỡng sang trọng bậc nhất sở hữu đường hầm thông ra biển, hồ bơi vô cực rộng lớn và các villa biệt lập cao cấp phù hợp gia đình & cặp đôi.',
        categoryTag: 'Resort 5 Sao',
        readTime: '5 phút đọc',
        rating: 4.9,
        location: '88 Độc Lập, Phường 9, Tuy Hòa',
        price: 'Từ 1.800.000 VNĐ / đêm',
        highlights: ['Đường hầm riêng ra bãi biển', 'Hồ bơi vô cực tràn bờ', 'Buffet hải sản phong phú']
      },
      {
        id: 'item-stelia',
        title: 'Stelia Beach Resort - Phong cách Địa Trung Hải ngợp sắc xanh',
        image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        summary: 'Khu villa màu trắng xanh đặc trưng ẩn mình dưới rặng phi lao xanh mát, nằm ngay sát bờ biển Quảng trường Nghinh Phong thơ mộng.',
        categoryTag: 'Resort Cao Cấp',
        readTime: '4 phút đọc',
        rating: 4.88,
        location: 'Lô C1 Đường Độc Lập, Tuy Hòa',
        price: 'Từ 2.200.000 VNĐ / đêm',
        highlights: ['Kiến trúc Địa Trung Hải đẹp mắt', 'Nhà hàng Aroma biển sang trọng', 'Rặng phi lao ngợp bóng mát']
      },
      {
        id: 'item-mandala',
        title: 'Mandala Wyndham Tuy Hòa - Căn hộ Khách sạn hiện đại',
        image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
        summary: 'Tòa tháp căn hộ du lịch cao tầng tầm nhìn ôm trọn đại dương Tuy Hoà, trang bị đầy đủ tiện nghi bếp, gym, spa và sky bar đẳng cấp.',
        categoryTag: 'Khách sạn 4-5 Sao',
        readTime: '4 phút đọc',
        rating: 4.82,
        location: 'Đại lộ Hùng Vương, Tuy Hòa',
        price: 'Từ 1.100.000 VNĐ / đêm',
        highlights: ['View biển ôm trọn thành phố', 'Tiện nghi căn hộ thông minh', 'Skybar ngắm cảnh đêm']
      },
      {
        id: 'item-sam-house',
        title: 'Sam House & Joy House Homestay - Tọa độ xinh xắn cho giới trẻ',
        image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
        summary: 'Chuỗi homestay tone màu pastel vintage rực rỡ, góc sân vườn trồng hoa xinh xắn và chủ nhà thân thiện mến khách hỗ trợ thuê xe máy giá rẻ.',
        categoryTag: 'Homestay Trẻ Trung',
        readTime: '3 phút đọc',
        rating: 4.85,
        location: 'Phường 7 & Phường 9, Tuy Hòa',
        price: 'Từ 350.000 VNĐ / đêm',
        highlights: ['Thiết kế vintage xinh xắn', 'Gần các quán ăn đặc sản', 'Cho thuê xe máy tại chỗ']
      },
      {
        id: 'item-juliet-house',
        title: 'Juliet\'s House Homestay Tuy Hòa',
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
        summary: 'Căn nhà nhỏ xinh nằm gần bãi biển Tuy Hòa, trang trí mộc mạc ấm cúng, thích hợp nhóm bạn thân đi phượt thư giãn.',
        categoryTag: 'Homestay Ven Biển',
        readTime: '3 phút đọc',
        rating: 4.78,
        location: 'Đường Lê Duẩn, Tuy Hòa',
        price: 'Từ 400.000 VNĐ / đêm',
        highlights: ['Chỉ 3 phút đi bộ ra biển', 'Bếp nấu tự do cho nhóm', 'Chủ nhà hướng dẫn ăn uống nhiệt tình']
      }
    ]
  },

  'am-thuc': {
    id: 'am-thuc',
    slug: 'am-thuc',
    title: 'Ẩm thực Tuy Hoà',
    overviewTitle: 'Tổng quan Văn hóa Ẩm thực & Đặc sản Tuy Hoà',
    overviewText: 'Ẩm thực Tuy Hoà (Phú Yên) là hành trình vị giác đầy mê hoặc với nguồn hải sản tươi rói từ biển khơi cùng những món ăn dân dã đậm đà tình người miền Trung.',
    overviewParagraphs: [
      'Nền ẩm thực Tuy Hoà (Phú Yên) được giới sành ăn đánh giá là một trong những điểm sáng độc đáo nhất vùng biển Nam Trung Bộ. Nhờ bờ biển dài và nguồn hải sản tươi rói được ngư dân đánh bắt trong ngày, món ăn nơi đây luôn giữ trọn vị ngọt tự nhiên, đậm đà nhưng vô cùng mộc mạc.',
      'Biểu tượng ẩm thực trứ danh hàng đầu ở Tuy Hoà chính là "Mắt cá ngừ đại dương hầm thuốc bắc" - món ăn độc quyền béo ngậy bổ dưỡng gói trọn hương vị đại dương trong hũ đất nung. Bên cạnh đó, hành trình ẩm thực Tuy Hoà còn chinh phục du khách bởi đĩa Sò huyết Đầm O Loan béo ngọt dầy thịt, đĩa Bánh hỏi lòng heo mắm hẹ ngạt ngào thơm lừng món ăn sáng, Bún chả cá thu thanh ngọt vị biển, hay bánh xèo tôm nhảy giòn rụm đúc khuôn đất nung.',
      'Đặc biệt, giá cả ẩm thực tại Tuy Hoà vô cùng bình dân. Chỉ với 200.000 - 300.000 VNĐ, du khách đã có thể thực hiện chuyến Food Tour trọn vẹn từ sáng sớm tới đêm muộn dọc các con phố ăn uống nổi tiếng Lê Duẩn, Nguyễn Huệ và Trần Hưng Đạo.'
    ],
    whyVisitPoints: [
      {
        title: 'Hải sản Đại dương Tươi Rói Đánh bắt Trong Ngày',
        description: 'Phú Yên là thủ phủ cá ngừ đại dương của Việt Nam, hải sản từ cá, sò huyết đến mực tươi đều vô cùng chất lượng.'
      },
      {
        title: 'Hương vị Nêm nếm Độc đáo & Khác biệt',
        description: 'Sự kết hợp tinh tế giữa hẹ tươi, mắm nêm đậm đà và các loại rau thơm bản địa tạo nên phong vị không đâu sánh bằng.'
      },
      {
        title: 'Mức giá Bình dân & Không lo Bóp giá',
        description: 'Tất cả các quán ăn ngon từ bình dân đến nhà hàng đều niêm yết giá công khai, chi phí cực kỳ thân thiện.'
      }
    ],
    audienceGuide: [
      {
        target: 'Tín đồ Hải sản & Sành ăn',
        recommendation: 'Bắt buộc phải ghé nhà chòi Đầm O Loan ăn sò huyết tươi nướng mỡ hành và chuỗi quán Mắt cá ngừ đại dương Bà Tám.',
        suitableDestinations: 'Đầm O Loan, Quán Bà Tám Lê Duẩn, Hải sản Trần Phú'
      },
      {
        target: 'Gia đình & Đoàn đông người',
        recommendation: 'Nên chọn các nhà hàng cơm niêu đặc sản hoặc nhà hàng hải sản ven biển đường Độc Lập để không gian thoáng mát.',
        suitableDestinations: 'Cơm niêu Tuy Hòa, Nhà hàng Chúc Xói, Hải sản Quảng Đức'
      },
      {
        target: 'Giới trẻ & Du khách thích Khám phá Đường phố',
        recommendation: 'Thích hợp trải nghiệm foodtour đêm càn quét bánh hỏi mắm hẹ, bánh xèo tôm nhảy, chè mâm 10 món và chả dăm cuốn lá lốt.',
        suitableDestinations: 'Chợ đêm Tuy Hòa, Phố ăn uống Nguyễn Huệ & Lê Thánh Tôn'
      }
    ],
    overviewCoverImage: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80',
    items: [
      {
        id: 'item-mat-ca-ngu',
        title: 'Mắt cá ngừ đại dương hầm thuốc bắc - Độc nhất vô nhị Tuy Hoà',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
        summary: 'Mắt cá ngừ đại dương tươi ngon được làm sạch hầm trong hũ đất nung cùng kỷ tử, táo tàu, ăn kèm hẹ tươi xắt nhỏ và bánh tráng nướng giòn rụm.',
        categoryTag: 'Đặc sản Tinh túy',
        readTime: '4 phút đọc',
        rating: 4.95,
        location: 'Quán Bà Tám - 289 Lê Duẩn, Tuy Hòa',
        price: '40.000 - 50.000 VNĐ / hũ',
        highlights: ['Độc quyền ẩm thực Phú Yên', 'Thịt cá béo ngậy bổ dưỡng', 'Nước dùng thuốc bắc thơm lừng']
      },
      {
        id: 'item-so-huyet-o-loan',
        title: 'Sò huyết Đầm O Loan - Béo ngậy ngọt đằm vị biển',
        image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80',
        summary: 'Sò huyết đánh bắt tự nhiên từ Đầm O Loan có ruột dầy béo ngọt. Chế biến phong phú từ nướng mỡ hành, xào me, rang muối ớt đến hấp sả.',
        categoryTag: 'Hải sản Trứ danh',
        readTime: '5 phút đọc',
        rating: 4.9,
        location: 'Các quán cầu An Hải, Đầm O Loan, Tuy An',
        price: '150.000 - 250.000 VNĐ / đĩa',
        highlights: ['Sò huyết ruột dầy tự nhiên', 'Ăn tại nhà chòi trên đầm', 'Cảnh quan đầm nước thơ mộng']
      },
      {
        id: 'item-banh-hoi-mam-he',
        title: 'Bánh hỏi lòng heo mắm hẹ Nguyễn Huệ',
        image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=800&q=80',
        summary: 'Món ăn sáng quốc dân của người dân Tuy Hòa. Bánh hỏi dẻo thơm thoa lớp dầu hẹ xanh mướt, ăn kèm đĩa lòng heo luộc giòn ngọt đậm đà.',
        categoryTag: 'Ăn sáng Quốc dân',
        readTime: '3 phút đọc',
        rating: 4.88,
        location: '123 Nguyễn Huệ hoặc Chợ Tuy Hòa',
        price: '30.000 - 45.000 VNĐ / dĩa',
        highlights: ['Bánh hỏi dẻo thơm thoa dầu hẹ', 'Lòng heo làm sạch giòn ngọt', 'Giá cả cực kỳ bình dân']
      },
      {
        id: 'item-bun-cha-ca',
        title: 'Bún chả cá & Bún sứa tươi Tuy Hoà',
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
        summary: 'Tô bún nghi ngút khói nấu từ nước dùng xương cá ngừ thanh trong, chả cá thu chiên dai ngọt cùng sứa biển giòn sần sật mộc mạc.',
        categoryTag: 'Món ngon Phố biển',
        readTime: '3 phút đọc',
        rating: 4.82,
        location: 'Quán Đất Phú - 169 Lê Thánh Tôn, Tuy Hòa',
        price: '30.000 - 40.000 VNĐ / tô',
        highlights: ['Chả cá thu nguyên chất', 'Sứa biển giòn sần sật', 'Nước dùng ngọt thanh tự nhiên']
      },
      {
        id: 'item-banh-xeo-tom-nhay',
        title: 'Bánh xèo tôm nhảy giòn rụm Lê Duẩn',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
        summary: 'Bánh xèo nhỏ đúc khuôn đất giòn tan, nhân tôm đất nhảy tanh tách cùng giá đậu, cuộn bánh tráng rau sống chấm mắm nêm chua cay.',
        categoryTag: 'Ăn vặt Chiều tối',
        readTime: '4 phút đọc',
        rating: 4.85,
        location: 'Đường Lê Duẩn & Trần Quý Cáp, Tuy Hòa',
        price: '10.000 - 15.000 VNĐ / cái',
        highlights: ['Vỏ bánh giòn tan đúc khuôn', 'Tôm tươi ngọt thịt', 'Mắm nêm chuẩn vị miền Trung']
      }
    ]
  },

  'check-in': {
    id: 'check-in',
    slug: 'check-in',
    title: 'Check-in Tuy Hoà',
    overviewTitle: 'Tổng quan Tọa độ "Sống ảo" & Check-in Rực rỡ Tuy Hoà',
    overviewText: 'Tuy Hoà là thiên đường chụp ảnh check-in bối cảnh đa dạng bậc nhất miền Trung, nơi sự hoang sơ tự nhiên hòa quyện cùng công trình biểu tượng hiện đại.',
    overviewParagraphs: [
      'Trong giới trẻ và các tín đồ mê nhiếp ảnh du lịch, Tuy Hoà (Phú Yên) được mệnh danh là "thánh địa sống ảo" bởi khả năng cho ra đời những bức ảnh ngoại cảnh đẹp không góc chết. Tùy thuộc vào phong cách bạn hướng đến, Tuy Hoà luôn có những tọa độ tương ứng nâng tầm bộ ảnh du lịch của bạn.',
      'Nếu yêu thích phong cách hiện đại, cá tính: Quảng trường Tháp Nghinh Phong rực rỡ dưới ánh nắng ban ngày và hiệu ứng đèn laser ảo diệu về đêm là bối cảnh góc rộng hoàn hảo. Nếu say đắm vẻ đẹp mộng mơ, trong trẻo: Bãi Xép với đồi cỏ hoa vàng nhô ra biển ngợp bóng xương rồng dại sẽ mang đến cảm giác chuẩn phim điện ảnh. Nếu ưa thích nét đẹp hoài niệm mộc mạc: Cầu gỗ Ông Cọp lúc chiều tà soi bóng mặt nước hay Ngọn Hải Đăng Mũi Điện với con đường đá uốn lượn ven bờ biển xanh ngọc bích sẽ lưu lại trọn vẹn những khoảnh khắc thanh xuân đắt giá.'
    ],
    whyVisitPoints: [
      {
        title: 'Đa dạng Bối cảnh & Tông màu Chụp ảnh',
        description: 'Tụ hội đủ cả phong cảnh hiện đại, cổ kính, đồi cỏ mộng mơ, vách đá kỳ vĩ và đại dương xanh bao la.'
      },
      {
        title: 'Ánh sáng Biển Tự nhiên Tuyệt đẹp',
        description: 'Nắng Tuy Hoà chan hòa rạng rỡ, giúp các bức ảnh luôn đạt độ trong trẻo cao mà không cần chỉnh sửa phức tạp.'
      },
      {
        title: 'Không gian Thoáng đãng không Chen chúc',
        description: 'Nhiều điểm check-in có diện tích rất rộng, giúp bạn dễ dàng canh góc máy cá nhân mà không vướng nhiều người.'
      }
    ],
    audienceGuide: [
      {
        target: 'Tín đồ Phong cách Mộng mơ / Vintage',
        recommendation: 'Nên diện trang phục váy maxi nhẹ nhàng, nón lá khi chụp ảnh tại đồi cỏ Bãi Xép và Cầu gỗ Ông Cọp.',
        suitableDestinations: 'Bãi Xép, Cầu gỗ Ông Cọp, Đồi cát Từ Vân'
      },
      {
        target: 'Tín đồ Phong cách Hiện đại / Chic & High-Fashion',
        recommendation: 'Lựa chọn outfit đơn sắc cá tính, tận dụng mảng đá hình trụ ngoạn mục của Tháp Nghinh Phong làm nền.',
        suitableDestinations: 'Quảng trường Tháp Nghinh Phong, Công viên bờ biển Tuy Hòa'
      },
      {
        target: 'Nhiếp ảnh gia & Khách săn Bức ảnh Đại dương kỳ vĩ',
        recommendation: 'Mang theo ống kính góc rộng, flycam để bắt trọn đường cong đại dương tại Gành Đá Đĩa và Mũi Điện.',
        suitableDestinations: 'Gành Đá Đĩa, Mũi Điện - Bãi Môn, Vịnh Vũng Rô'
      }
    ],
    overviewCoverImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    items: [
      {
        id: 'checkin-nghinh-phong-dem',
        title: 'Tháp Nghinh Phong lên đèn lung linh về đêm',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
        summary: 'Góc máy quay ngược sáng từ Quảng trường biển ngắm tòa tháp Nghinh Phong rực rỡ sắc màu laser khói sương, góc check-in không thể thiếu khi đến Tuy Hoà.',
        categoryTag: 'Góc Đêm Rực Rỡ',
        readTime: '3 phút đọc',
        rating: 4.9,
        location: 'Quảng trường Nghinh Phong, Tuy Hòa',
        highlights: ['Trình diễn ánh sáng laser', 'Không gian quảng trường biển rộng rãi', 'Góc chụp góc rộng ngoạn mục']
      },
      {
        id: 'checkin-bai-xep-xuong-rong',
        title: 'Bãi Xép - Rặng xương rồng đồi cỏ view biển xanh',
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
        summary: 'Tọa độ đồi cỏ nhô ra biển rộn ràng hoa vàng và hàng xương rồng gai góc, tạo nên background thiên nhiên mộng mơ chuẩn phim Hàn Quốc.',
        categoryTag: 'Background Điện ảnh',
        readTime: '4 phút đọc',
        rating: 4.92,
        location: 'Bãi Xép, Tuy An',
        highlights: ['Khung cảnh đồi cỏ xương rồng', 'Biển xanh cát trắng trải dài', 'Thích hợp outfit váy maxi, nón lá']
      },
      {
        id: 'checkin-hoang-hon-cau-ong-cop',
        title: 'Khung cảnh hoàng hôn Cầu gỗ Ông Cọp',
        image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
        summary: 'Bóng cầu gỗ mộc mạc trải dài trên mặt nước mênh mông lúc ánh chiều tà buông xuống, bức tranh bình yên đậm chất làng quê miền Trung.',
        categoryTag: 'Góc Chiều Tà',
        readTime: '3 phút đọc',
        rating: 4.85,
        location: 'Cầu gỗ Ông Cọp, Tuy An',
        highlights: ['Hoàng hôn soi bóng sông', 'Cầu gỗ dài 800m mộc mạc', 'Góc chụp silhouette ngược sáng']
      },
      {
        id: 'checkin-mui-dien-binh-minh',
        title: 'Ngọn Hải Đăng Mũi Điện - Đoạn đường uốn lượn ven biển',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        summary: 'Cung đường bậc thang đá dẫn lên hải đăng ngợp bóng cây cối, mở ra tầm nhìn xuống bãi Môn nước xanh trong vắt tận đáy.',
        categoryTag: 'Cực Đông Rực Rỡ',
        readTime: '4 phút đọc',
        rating: 4.88,
        location: 'Mũi Điện, Đông Hòa',
        highlights: ['Bậc thang đá ven biển', 'Biển xanh ngọc bích Bãi Môn', 'Cột mốc Cực Đông đất liền']
      }
    ]
  },

  'lich-trinh-24h': {
    id: 'lich-trinh-24h',
    slug: 'lich-trinh-24h',
    title: 'Lịch trình 24h Tuy Hoà',
    overviewTitle: 'Tổng quan Lịch trình & Hành trình 24h Tối ưu Tuy Hoà',
    overviewText: 'Sắp xếp lịch trình khoa học giúp bạn tối ưu hóa thời gian di chuyển, thu trọn những khung giờ đẹp nhất của đại dương và tận hưởng tối đa cảnh sắc Tuy Hoà.',
    overviewParagraphs: [
      'Do các điểm tham quan nổi tiếng của Phú Yên trải dài trên cung đường biển từ Phía Bắc (Tuy An, Sông Cầu) đến Phía Nam (Đông Hòa), việc thiết lập một lịch trình khoa học đóng vai trò quyết định giúp bạn có một chuyến đi vừa vui vẻ, vừa tiết kiệm sức lực và chi phí.',
      'Dù bạn chọn hành trình siêu tốc 24h hay thong dong 48h nghỉ cuối tuần, nguyên tắc vàng khi du lịch Tuy Hoà là: Sáng sớm dành cho các điểm thiên nhiên cực Đông đón ánh bình minh rạng rỡ (Mũi Điện, Bãi Môn); Trưa dừng chân thưởng thức tiệc hải sản tại các nhà chòi ven đầm (Đầm O Loan); Chiều muộn ghé thăm danh thắng địa chất (Gành Đá Đĩa, Bãi Xép); và Tối mát mẻ hòa mình vào không gian Quảng trường Tháp Nghinh Phong hoặc càn quét các quán đặc sản nội thành.'
    ],
    whyVisitPoints: [
      {
        title: 'Tối ưu Thời gian Di chuyển',
        description: 'Thiết kế theo dạng tuyến liên tục (Bắc - Nam - Nội thành), loại bỏ quãng đường di chuyển vòng quanh lãng phí.'
      },
      {
        title: 'Bắt trọn Khung Giờ Đẹp Nhất',
        description: 'Giúp bạn có mặt ở Mũi Điện đúng lúc bình minh mọc và Bãi Xép/Cầu Ông Cọp đúng lúc hoàng hôn buông xuống.'
      },
      {
        title: 'Phù hợp mọi Quỹ Thời gian & Ngân sách',
        description: 'Tùy chỉnh linh hoạt từ chuyến đi phượt bụi 300k đến kỳ nghỉ dưỡng gia đình bằng xe ô tô du lịch.'
      }
    ],
    audienceGuide: [
      {
        target: 'Phượt thủ & Giới trẻ đi Xe máy',
        recommendation: 'Nên chọn Lịch trình 24h Siêu tốc (Săn bình minh Mũi Điện + Bãi Xép + Foodtour 300k).',
        suitableDestinations: 'Mũi Điện, Bãi Xép, Gành Đá Đĩa, Phố ăn uống đêm'
      },
      {
        target: 'Gia đình & Đoàn du khách Ô tô',
        recommendation: 'Nên chọn Lịch trình 48h thong dong nghỉ tại Resort Tuy Hòa và đi xe du lịch tham quan danh thắng Bắc Phú Yên.',
        suitableDestinations: 'Resort Độc Lập, Đầm O Loan, Tháp Nghinh Phong, Tháp Nhạn'
      }
    ],
    overviewCoverImage: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80',
    items: [
      {
        id: 'lt-24h-tron-ven',
        title: 'Lịch trình 24h trọn vẹn Tuy Hoà: Bình minh Mũi Điện đến đêm Nghinh Phong',
        image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
        summary: 'Hành trình 24h đong đầy cảm xúc dành cho các bạn trẻ phượt xe máy: 4h30 săn bình minh Mũi Điện -> Ăn sáng bánh hỏi mắm hẹ -> Chiều vi vu Gành Đá Đĩa & Bãi Xép -> Tối ăn mắt cá ngừ & dạo biển.',
        categoryTag: '24h Siêu Tốc',
        readTime: '6 phút đọc',
        rating: 4.9,
        location: 'Khắp các điểm Tuy Hòa & phụ cận',
        highlights: ['Đón bình minh Cực Đông', 'Thưởng thức trọn vẹn đặc sản', 'Check-in đủ các điểm hot nhất']
      },
      {
        id: 'lt-48h-tuy-hoa-quy-nhon',
        title: 'Lịch trình 48h kết nối tuyến du lịch Tuy Hoà - Quy Nhơn',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        summary: 'Tuyến đường di chuyển ven biển nối liền Tuy Hoà và Quy Nhơn qua Cầu gỗ Ông Cọp, Đầm O Loan, Kỳ Co và Eo Gió — hành trình kết nối 2 thiên đường biển xanh Nam Trung Bộ.',
        categoryTag: 'Liên Tuyến 2 Tỉnh',
        readTime: '8 phút đọc',
        rating: 4.93,
        location: 'Tuy Hòa (Phú Yên) - Quy Nhơn (Bình Định)',
        highlights: ['Cung đường biển đẹp nhất miền Trung', 'Thưởng thức ẩm thực 2 tỉnh', 'Tiết kiệm thời gian di chuyển']
      },
      {
        id: 'lt-am-thuc-24h',
        title: 'Lịch trình Food Tour 24h "Oanh tạc" ẩm thực Tuy Hoà với 300k',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
        summary: 'Gợi ý chuỗi 6 cữ ăn từ sáng đến đêm muộn tại Tuy Hòa: Bánh hỏi mắm hẹ, Bún chả cá, Bánh xèo tôm nhảy, Chè mâm 10 món, Mắt cá ngừ hầm thuốc bắc & Chả dăm cuốn lá lốt.',
        categoryTag: 'Food Tour 300k',
        readTime: '5 phút đọc',
        rating: 4.88,
        location: 'Nội thành Tuy Hòa',
        highlights: ['Ăn no nê chỉ 300k/người', 'Toàn các quán truyền thống lâu đời', 'Bản đồ quán chi tiết']
      }
    ]
  },

  'tour-trai-nghiem': {
    id: 'tour-trai-nghiem',
    slug: 'tour-trai-nghiem',
    title: 'Tour & Trải nghiệm Tuy Hoà',
    overviewTitle: 'Tổng quan Tour Du Lịch & Trải nghiệm Thực Tế Tuy Hoà',
    overviewText: 'Lựa chọn các chương trình Tour & Trải nghiệm giúp bạn tận hưởng trọn vẹn chuyến đi Tuy Hoà an nhàn, an toàn và tràn ngập những kỉ niệm giàu cảm xúc.',
    overviewParagraphs: [
      'Đối với du khách đi cùng gia đình, nhóm người lớn tuổi hoặc những ai muốn chuyến đi thư thái không cần tự mày mò đường xá, dịch vụ Tour & Trải nghiệm trọn gói 1 ngày tại Tuy Hoà chính là lựa chọn tối ưu hàng đầu.',
      'Các chương trình tour ghép 1 ngày được thiết kế vô cùng bài bản: Xe ô tô du lịch đời mới đưa đón tận nơi tại khách sạn, hướng dẫn viên am hiểu địa phương thuyết minh lôi cuốn và nhiệt tình chụp ảnh cho du khách. Thêm vào đó, du khách còn được thưởng thức tiệc hải sản tươi ngon đầy đặn tại Đầm O Loan và trải nghiệm các hoạt động thể thao biển năng động như chèo SUP ngắm bình minh hay chài lưới cùng ngư dân bản địa.'
    ],
    whyVisitPoints: [
      {
        title: 'An toàn & Thuận tiện Tuyệt đối',
        description: 'Xe máy lạnh đưa đón tận nơi, không lo nắng nóng, mưa gió hay trắc trở đường xá.'
      },
      {
        title: 'Dịch vụ Bao trọn & Tiết kiệm Chi phí',
        description: 'Bao gồm trọn gói vé tham quan, bữa ăn hải sản Đầm O Loan, bảo hiểm du lịch và hdv đồng hành.'
      },
      {
        title: 'Trải nghiệm Độc đáo Đáng nhớ',
        description: 'Cung cấp các hoạt động thể thao biển như chèo SUP, đi thuyền ngư dân chài lưới độc đáo.'
      }
    ],
    audienceGuide: [
      {
        target: 'Khách Gia đình & Người lớn tuổi',
        recommendation: 'Nên đặt Tour ghép 1 ngày danh thắng Bắc Phú Yên để đi lại thoải mái, có xe máy lạnh và ăn uống chu đáo.',
        suitableDestinations: 'Tour Gành Đá Đĩa - Bãi Xép - Đầm O Loan 1 ngày'
      },
      {
        target: 'Giới trẻ Năng động & Thích Thể thao',
        recommendation: 'Nên tham gia Tour chèo SUP ngắm bình minh Bãi Môn để có khoảnh khắc vận động rực rỡ và ảnh flycam chất lượng.',
        suitableDestinations: 'Tour chèo SUP Bãi Môn, Tour ngư dân Đầm O Loan'
      }
    ],
    overviewCoverImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    items: [
      {
        id: 'tour-1day-phu-yen',
        title: 'Tour ghép 1 ngày: Gành Đá Đĩa - Bãi Xép - Đầm O Loan - Mằng Lăng',
        image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
        summary: 'Tour 1 ngày đong đầy nhất khám phá trọn vẹn danh thắng Bắc Phú Yên, bao gồm xe đưa đón tại khách sạn Tuy Hòa, vé tham quan & ăn trưa tiệc hải sản Đầm O Loan.',
        categoryTag: 'Tour Hot 1 Ngày',
        readTime: '5 phút đọc',
        rating: 4.95,
        price: 'Từ 650.000 VNĐ / khách',
        highlights: ['Khám phá trọn gói danh thắng Bắc Phú Yên', 'Ăn trưa hải sản Đầm O Loan tươi ngon', 'Hướng dẫn viên chụp ảnh nhiệt tình']
      },
      {
        id: 'tour-binh-minh-sup',
        title: 'Tour chèo SUP ngắm bình minh Bãi Môn - Mũi Điện',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        summary: 'Trải nghiệm thể thao biển sôi động chèo thuyền SUP trên làn nước ngọc bích Bãi Môn lúc mặt trời mọc, chụp ảnh flycam ấn tượng từ trên cao.',
        categoryTag: 'Trải nghiệm Thể thao',
        readTime: '4 phút đọc',
        rating: 4.9,
        price: 'Từ 450.000 VNĐ / khách',
        highlights: ['Chèo SUP trên biển ngọc bích', 'Tặng bộ ảnh & clip flycam cao cấp', 'An toàn có hdv đi kèm']
      },
      {
        id: 'tour-ngu-dan-o-loan',
        title: 'Trải nghiệm đi thuyền bắt hải sản cùng ngư dân Đầm O Loan',
        image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80',
        summary: 'Hóa thân thành ngư dân bản địa đi thuyền chài vớt sò huyết, bắt cua đầm và thưởng thức hải sản chế biến ngay trên chòi gỗ giữa đại dương.',
        categoryTag: 'Trải nghiệm Độc đáo',
        readTime: '5 phút đọc',
        rating: 4.88,
        price: 'Từ 350.000 VNĐ / khách',
        highlights: ['Hóa thân ngư dân chài lưới', 'Thưởng thức hải sản vừa đánh bắt', 'Cảnh quan hoàng hôn trên đầm']
      }
    ]
  }
};
