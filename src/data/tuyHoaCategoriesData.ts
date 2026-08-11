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
        description: 'Sở hữu Gành Đá Đĩa - một trong 4 ghềnh đá đĩa tự nhiên kỳ vĩ nhất thế giới cùng dải bờ biển Bãi Xép hoang sơ ngập tràn xương rồng dại. Những vách đá bazan uốn lượn nhô ra biển trời xanh ngắt tạo nên không gian tuyệt mỹ hiếm nơi nào so sánh được.',
        image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80',
        imageCaption: 'Gành Đá Đĩa — Kiệt tác địa chất tự nhiên 200 triệu năm độc đáo bên bờ biển Phú Yên.'
      },
      {
        title: 'Trải nghiệm Văn hóa & Di sản Đong đầy',
        description: 'Thành phố mang đậm chiều sâu di sản với Tháp Nhạn Champa cổ kính ngàn năm tuổi đứng sừng sững trên đỉnh núi Nhạn, soi bóng xuống dòng sông Đà Rằng hiền hòa. Ngay sát đó là Quảng trường Tháp Nghinh Phong — công trình đại diện cho sự vươn mình hiện đại đã đoạt giải thưởng kiến trúc thế giới.',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
        imageCaption: 'Tháp Nghinh Phong rực rỡ ánh đèn về đêm bên bờ biển Tuy Hoà.'
      },
      {
        title: 'Không gian Yên bình & Môi trường Trong lành',
        description: 'Môi trường sinh thái biển tại Tuy Hoà còn giữ nguyên nét hoang sơ, hoàn toàn không bị bê tông hóa hay thương mại hóa xô xồ. Du khách đến đây dễ dàng cảm nhận nhịp sống chậm rãi, không khí mặn mòi dễ chịu và sự mến khách chân chất của con người xứ Nẫu.',
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80',
        imageCaption: 'Đồi cỏ Bãi Xép rợp bóng xương rồng nhìn ra đại dương bao la.'
      }
    ],
    audienceGuide: [
      {
        target: 'Gia đình có trẻ nhỏ & Người cao tuổi',
        recommendation: 'Nên ưu tiên các tuyến điểm di chuyển bằng phẳng, hạ tầng giao thông thuận tiện và không gian thoáng đãng rộng rãi. Quảng trường Tháp Nghinh Phong và khu vực Công viên biển Tuy Hòa là nơi lý tưởng để dạo bộ hít thở không khí biển, trong khi Tháp Nhạn có đường bê tông và xe điện hỗ trợ đưa lên tận đỉnh núi.',
        suitableDestinations: 'Tháp Nghinh Phong, Tháp Nhạn, Công viên ven biển Tuy Hòa',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
        imageCaption: 'Bờ biển Tuy Hoà rộng lớn bằng phẳng phù hợp cho các gia đình dạo chơi an toàn.'
      },
      {
        target: 'Giới trẻ, Phượt thủ & Tín đồ Nhiếp ảnh',
        recommendation: 'Hành trình tuyệt vời nhất là thuê xe máy vi vu các tuyến đường ven biển nối liền từ Nam ra Bắc. Bạn có thể dậy sớm lúc 4h sáng chinh phục Mũi Điện đón bình minh sớm nhất đất liền, ghé Bãi Xép ngắm thảm cỏ hoa vàng xương rồng, và kết thúc ngày bằng buổi chiều lộng gió trên Cầu gỗ Ông Cọp.',
        suitableDestinations: 'Gành Đá Đĩa, Bãi Xép, Mũi Điện, Cầu gỗ Ông Cọp',
        image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
        imageCaption: 'Cầu gỗ Ông Cọp mộc mạc - điểm dừng chân lý tưởng cho các bạn trẻ mê nhiếp ảnh.'
      },
      {
        target: 'Cặp đôi & Khách yêu Văn hóa Lịch sử',
        recommendation: 'Tuy Hoà mang lại không gian vô cùng lãng mạn cho những chuyến đi hai người. Hãy dành khoảng thời gian chiều muộn lắng nghe tiếng sóng biển vỗ về tại Bãi Xép, hay ngắm nhìn ánh hoàng hôn buông xuống dòng sông Đà Rằng rực rỡ từ chân Tháp Nhạn Champa.',
        suitableDestinations: 'Tháp Nhạn chiều muộn, Bãi Xép hoàng hôn, Vịnh Vũng Rô',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
        imageCaption: 'Hoàng hôn thanh bình lung linh soi bóng bên Tháp Nhạn Champa.'
      }
    ],
    overviewCoverImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    overviewCoverCaption: 'Khung cảnh bãi biển Tuy Hoà tuyệt đẹp rợp bóng dừa xanh bãi cát vàng. Ảnh: VnExpress',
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
        title: 'Vị trí Đa dạng & Tầm nhìn Đại dương Tuyệt đẹp',
        description: 'Tuyến đường biển Độc Lập quy tụ hàng loạt resort và khách sạn tầm nhìn hướng biển. Từ ban công phòng nghỉ, du khách có thể đón trọn bình minh rực rỡ nhô lên từ biển Đông và lắng nghe tiếng sóng vỗ rì rào suốt đêm.',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
        imageCaption: 'Resort 5 sao ven biển Độc Lập với hồ bơi vô cực nhìn ra đại dương.'
      },
      {
        title: 'Chi phí Lưu trú Cực kỳ Hợp lý',
        description: 'So với các thành phố biển lân cận như Quy Nhơn hay Nha Trang, giá phòng nghỉ tại Tuy Hoà mềm hơn đáng kể ở tất cả các phân khúc. Với ngân sách từ 1.200.000 đến 2.000.000 VNĐ, du khách đã có thể tận hưởng không gian nghỉ dưỡng chuẩn 4-5 sao đẳng cấp.',
        image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80',
        imageCaption: 'Khu biệt thự nghỉ dưỡng Địa Trung Hải Stelia Beach Resort.'
      },
      {
        title: 'Dịch vụ Thân thiện & Nồng hậu Bản địa',
        description: 'Bên cạnh hạ tầng hiện đại, lòng hiếu khách của đội ngũ nhân viên dịch vụ và các chủ homestay là điểm cộng rất lớn. Du khách luôn được hỗ trợ tư vấn nhiệt tình về bản đồ ăn uống, thuê xe máy chất lượng cao và đặt tour du lịch giá tốt.',
        image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80',
        imageCaption: 'Không gian homestay xinh xắn gần gũi như ở nhà tại Tuy Hoà.'
      }
    ],
    audienceGuide: [
      {
        target: 'Gia đình & Du khách Nghỉ dưỡng Cao cấp',
        recommendation: 'Các Resort 5 sao mặt biển đường Độc Lập là lựa chọn hoàn hảo. Khu nghỉ dưỡng cung cấp đầy đủ tiện ích như hồ bơi vô cực riêng cho trẻ em, nhà hàng buffet phong phú, spa chăm sóc sức khỏe và lối đi riêng ra bãi tắm biển an toàn.',
        suitableDestinations: 'Rosa Alba Resort, Stelia Beach Resort, Sala Tuy Hoa',
        image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
        imageCaption: 'Các khách sạn và resort cao cấp mặt biển đáp ứng hoàn hảo cho kỳ nghỉ gia đình.'
      },
      {
        target: 'Doanh nhân & Khách thích Tiện nghi Hiện đại',
        recommendation: 'Lựa chọn các tòa tháp khách sạn căn hộ cao tầng ngay mặt tiền Đại lộ Hùng Vương giúp di chuyển đến sân bay Tuy Hòa và các trung tâm hành chính chỉ trong vài phút, đồng thời thưởng thức tầm nhìn ôm trọn toàn cảnh thành phố.',
        suitableDestinations: 'Mandala Wyndham Tuy Hòa, Kaya Hotel Tuy Hòa',
        image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
        imageCaption: 'Căn hộ khách sạn cao tầng đại lộ Hùng Vương sang trọng.'
      },
      {
        target: 'Giới trẻ, Phượt thủ & Nhóm bạn tự túc',
        recommendation: 'Các homestay vintage nằm sâu trong các con phố nhỏ gần biển hoặc gần chợ đêm Tuy Hòa mang đến không gian cực kỳ trẻ trung với giá chỉ từ 300.000 - 500.000 VNĐ/đêm, cho phép nhóm bạn tự do nấu nướng và giao lưu.',
        suitableDestinations: 'Sam House, Joy House, Juliet\'s House Homestay',
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
        imageCaption: 'Homestay phong cách mộc mạc ấm cúng thu hút giới trẻ.'
      }
    ],
    overviewCoverImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    overviewCoverCaption: 'Khu resort nghỉ dưỡng ven biển Độc Lập với không gian hồ bơi hướng biển Đông. Ảnh: VnExpress',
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
        description: 'Tuy Hoà nói riêng và Phú Yên nói chung được mệnh danh là thủ phủ cá ngừ đại dương của Việt Nam. Hải sản từ cá ngừ, sò huyết, tôm hùm cho đến mực ống đều được ngư dân đưa trực tiếp từ thuyền vào bến cảng mỗi sáng sớm, giữ nguyên độ ngọt thanh mặn mòi tự nhiên.',
        image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1200&q=80',
        imageCaption: 'Hải sản tươi sống vừa đánh bắt từ đại dương tại bến Tuy Hoà.'
      },
      {
        title: 'Hương vị Nêm nếm Độc đáo & Phong vị Bản địa',
        description: 'Sự tài tình của người dân Tuy Hoà thể hiện ở cách kết hợp nguyên liệu dân dã như hẹ lá nhỏ ngạt ngào hương thơm, mắm nêm nguyên chất đượm vị biển và bánh tráng nướng giòn rụm. Món ăn mang hương vị vừa vặn, vừa đậm đà lại không gây cảm giác ngấy.',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80',
        imageCaption: 'Mắt cá ngừ đại dương hầm thuốc bắc béo ngậy bổ dưỡng.'
      },
      {
        title: 'Mức giá Bình dân & Khó nơi nào Sánh bằng',
        description: 'Thưởng thức ẩm thực tại Tuy Hoà luôn mang lại niềm vui bất ngờ cho du khách nhờ mức giá rất bình dân. Từ các món ăn sáng nổi tiếng như bánh hỏi lòng heo (30k/dĩa) đến các thố mắt cá ngừ đại dương (40k/thố) hay đĩa sò huyết nướng mỡ hành đầy đặn đều vô cùng vừa túi tiền.',
        image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=1200&q=80',
        imageCaption: 'Đĩa Bánh hỏi lòng heo thoa dầu hẹ mộc mạc thơm lừng.'
      }
    ],
    audienceGuide: [
      {
        target: 'Tín đồ Hải sản & Giới sành ăn',
        recommendation: 'Không thể bỏ qua trải nghiệm ngồi trên nhà chòi gỗ bồng bềnh tại Đầm O Loan thưởng thức đĩa sò huyết nướng mỡ hành thơm lừng béo ngậy, kết hợp ghé nhà hàng Bà Tám trên đường Lê Duẩn thử hũ mắt cá ngừ hầm thuốc bắc trứ danh.',
        suitableDestinations: 'Đầm O Loan, Quán Bà Tám Lê Duẩn, Hải sản Trần Phú',
        image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1200&q=80',
        imageCaption: 'Thở cùng không khí biển và thưởng thức hải sản tại nhà chòi Đầm O Loan.'
      },
      {
        target: 'Gia đình & Đoàn du khách đông người',
        recommendation: 'Lựa chọn các nhà hàng cơm niêu đặc sản miền Trung hoặc các khu ẩm thực hải sản ven biển đường Độc Lập để có không gian rộng rãi, thoáng mát, phục vụ nhanh chóng và thực đơn đa dạng phù hợp cả khẩu vị người lớn lẫn trẻ em.',
        suitableDestinations: 'Cơm niêu Tuy Hòa, Nhà hàng Chúc Xói, Hải sản Quảng Đức',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
        imageCaption: 'Các nhà hàng ẩm thực địa phương thoáng mát phù hợp cho đoàn đông người.'
      },
      {
        target: 'Giới trẻ & Du khách thích Khám phá Đường phố',
        recommendation: 'Hành trình Food Tour đêm càn quét khắp các ngóc ngách Tuy Hoà: Từ dĩa bánh xèo tôm nhảy giòn rụm đúc khuôn đất nung trên đường Lê Duẩn, tô bún sứa chả cá thanh ngọt trên phố Lê Thánh Tôn, đến mâm chè 10 món đủ hương vị béo ngọt.',
        suitableDestinations: 'Chợ đêm Tuy Hòa, Phố ăn uống Nguyễn Huệ & Lê Thánh Tôn',
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=80',
        imageCaption: 'Bún chả cá thu sứa tươi thanh ngọt đậm đà hương vị Tuy Hoà.'
      }
    ],
    overviewCoverImage: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80',
    overviewCoverCaption: 'Món đặc sản Mắt cá ngừ đại dương hầm thuốc bắc béo ngậy bổ dưỡng Tuy Hoà. Ảnh: Ngọc Ngân',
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
  }
};
