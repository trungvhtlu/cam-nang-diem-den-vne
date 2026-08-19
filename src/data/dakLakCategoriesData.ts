import { SubCategoryData } from './tuyHoaCategoriesData';

export const DAK_LAK_SUB_CATEGORIES: Record<string, SubCategoryData> = {
  'vui-choi': {
    id: 'vui-choi',
    slug: 'vui-choi',
    title: 'Vui chơi & Khám phá Đăk Lăk',
    overviewTitle: 'Tổng quan Điểm Vui chơi, Trải nghiệm & Danh lam Thắng cảnh Đăk Lăk',
    overviewText: 'Đắk Lắk được mệnh danh là "Thủ phủ cà phê" và là trái tim của đại ngàn Tây Nguyên hùng vĩ. Nơi đây quy tụ hệ thống cảnh quan thiên nhiên tráng lệ từ cụm thác liên hoàn sông Sêrêpôk, hồ nước ngọt nguyên sinh Hồ Lắk rộng lớn, đến không gian văn hóa cồng chiêng di sản thế giới cùng các buôn làng truyền thống trăm năm tuổi.',
    overviewParagraphs: [
      'Đắk Lắk sở hữu sự pha trộn diệu kỳ giữa vẻ đẹp thiên nhiên hoang sơ và không gian văn hóa bản địa lâu đời của 49 dân tộc anh em. Du khách tới đây không chỉ được chiêm ngưỡng những công trình kiến trúc độc bản như Bảo tàng Thế giới Cà phê hay Chùa Sắc Tứ Khải Đoan, mà còn được đắm mình vào những cuộc phiêu lưu giữa rừng già Yok Đôn và các dòng thác cuộn sóng.',
      'Đặc biệt, Đắk Lắk nổi tiếng với mô hình du lịch thân thiện với loài voi tại Vườn quốc gia Yok Đôn và Buôn Đôn, giúp du khách quan sát voi dạo bộ tự nhiên trong rừng nguyên sinh thay vì cưỡi voi truyền thống.',
      'Bên cạnh đó, các trải nghiệm chèo kayak trên Hồ Lắk, trekking leo đỉnh Đá Voi Mẹ Yang-Tao, cắm trại săn mây trên đồi thông Cư H\'lâm hay dạo chơi buôn Akô Dhông hoa lệ sẽ mang lại cho bạn một chuyến đi Tây Nguyên trọn vẹn và đầy ắp cảm xúc.'
    ],
    whyVisitPoints: [
      {
        title: 'Cụm Thác Hùng Vĩ Bậc Nhất Tây Nguyên',
        description: 'Dòng sông Sêrêpôk huyền thoại kiến tạo nên hệ thống thác nước tráng lệ gồm Dray Nur, Dray Sáp và Gia Long với vách đá bazan dựng đứng và làn nước trong xanh màu ngọc bích.',
        image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
        imageCaption: 'Thác Dray Nur tung bọt trắng xóa giữa rừng nguyên sinh Đắk Lắk.'
      },
      {
        title: 'Không Gian Văn Hóa & Di Sản Cà Phê Thế Giới',
        description: 'Bảo tàng Thế giới Cà phê là điểm đến biểu tượng với kiến trúc uốn lượn lấy cảm hứng từ nhà dài Ê Đê, lưu giữ hơn 10.000 hiện vật văn hóa cà phê toàn cầu và không gian thưởng thức cà phê thượng hạng.',
        image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80',
        imageCaption: 'Kiến trúc nhà dài cách tân ấn tượng tại Bảo tàng Cà phê Buôn Ma Thuột.'
      },
      {
        title: 'Du Lịch Nhân Văn & Gần Gũi Động Vật Tự Nhiên',
        description: 'Đi đầu trong việc chuyển đổi sang mô hình du lịch thân thiện với voi tại Yok Đôn: du khách cùng voi bách bộ trong rừng khộp, ngắm nhìn voi kiếm ăn và tắm mát thanh thản giữa thiên nhiên.',
        image: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1200&q=80',
        imageCaption: 'Mô hình trải nghiệm dạo bộ thân thiện cùng voi nhà tại VQG Yok Đôn.'
      }
    ],
    audienceGuide: [
      {
        target: 'Gia đình & Người tìm kiếm sự thư thái',
        recommendation: 'Nên ghé thăm Bảo tàng Cà phê, Làng cà phê Trung Nguyên, Chùa Sắc Tứ Khải Đoan và dạo chơi Buôn Akô Dhông. Các điểm này có đường đi thuận lợi, nhiều cây xanh bóng mát và khuôn viên rộng rãi.',
        suitableDestinations: 'Bảo tàng Thế giới Cà phê, Chùa Khải Đoan, Buôn Akô Dhông'
      },
      {
        target: 'Giới trẻ, Phượt thủ & Tín đồ Check-in',
        recommendation: 'Hãy thuê xe máy hoặc ô tô tự lái khám phá cụm thác Dray Nur, trekking Đá Voi Mẹ Yang-Tao ngắm toàn cảnh thung lũng, và trải nghiệm chèo thuyền kayak đón hoàng hôn lãng mạn trên Hồ Lắk.',
        suitableDestinations: 'Thác Dray Nur, Đá Voi Mẹ Yang-Tao, Hồ Lắk, Đồi thông Cư H\'lâm'
      }
    ],
    items: [
      {
        id: 'bao-tang-the-gioi-ca-phe-buon-ma-thuot',
        title: 'Bảo tàng Thế giới Cà phê',
        image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
        summary: 'Kiến trúc nhà dài phá cách với các phòng trưng bày hiện đại, không gian thưởng thức cà phê và góc chụp ảnh triệu view.',
        categoryTag: 'Văn hóa & Check-in',
        readTime: '3 phút đọc',
        rating: 4.9,
        location: 'Đường Nguyễn Đình Chiểu, P. Tân Lợi, TP. Buôn Ma Thuột'
      },
      {
        id: 'kham-pha-thac-dray-nur-hung-vi',
        title: 'Thác Dray Nur',
        image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
        summary: 'Ngọn thác hùng vĩ bậc nhất Đắk Lắk với dòng nước đổ trắng xóa, hang động kỳ bí phía sau thác và cầu treo ngắm cảnh.',
        categoryTag: 'Thiên nhiên',
        readTime: '4 phút đọc',
        rating: 4.8,
        location: 'Huyện Krông Ana, Đắk Lắk'
      },
      {
        id: 'trai-nghiem-cheo-thuyen-kayak-ho-lak',
        title: 'Hồ Lắk & Buôn Jun',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
        summary: 'Hồ nước ngọt tự nhiên lớn thứ hai Việt Nam, nơi du khách chèo kayak ngắm hoàng hôn và tìm hiểu nếp nhà dài M\'Nông.',
        categoryTag: 'Trải nghiệm',
        readTime: '4 phút đọc',
        rating: 4.9,
        location: 'Thị trấn Liên Sơn, Huyện Lắk, Đắk Lắk'
      },
      {
        id: 'chua-sac-tu-khai-doan-kien-truc-go',
        title: 'Chùa Sắc Tứ Khải Đoan',
        image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80',
        summary: 'Ngôi chùa cổ kính bằng gỗ lim tráng lệ mang đậm dấu ấn kiến trúc cung đình Huế kết hợp nhà sàn Tây Nguyên.',
        categoryTag: 'Tâm linh & Di sản',
        readTime: '3 phút đọc',
        rating: 4.9,
        location: 'Đường Phan Bội Châu, TP. Buôn Ma Thuột'
      }
    ]
  },
  'luu-tru': {
    id: 'luu-tru',
    slug: 'luu-tru',
    title: 'Lưu trú tại Đăk Lăk',
    overviewTitle: 'Khách sạn, Resort Sinh Thái & Homestay Bản Địa Tại Đăk Lăk',
    overviewText: 'Hệ thống cơ sở lưu trú tại Đắk Lắk phát triển phong phú từ các khách sạn 4-5 sao sang trọng ngay trung tâm Buôn Ma Thuột đến những khu nghỉ dưỡng lều sinh thái ven hồ Lắk thơ mộng và homestay nhà dài đậm chất buôn làng.',
    overviewParagraphs: [
      'Nếu thích sự tiện nghi và thuận tiện di chuyển trong thành phố, các khách sạn trung tâm như Mường Thanh Luxury, Elephants Hotel, Sài Gòn Ban Mê là lựa chọn hoàn hảo.',
      'Với những ai yêu thích thiên nhiên và sự yên tĩnh, khu glamping nghỉ dưỡng LAK Tented Camp ven Hồ Lắk hoặc các homestay sinh thái như Lee\'s House, Zan Homestay, Cư H\'lâm sẽ mang lại trải nghiệm hòa mình giữa đồi hoa cà phê và vườn cây ăn trái trù phú.'
    ],
    items: [
      {
        id: 'muong-thanh-luxury-buon-ma-thuot',
        title: 'Mường Thanh Luxury Buôn Ma Thuột',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        summary: 'Khách sạn 5 sao sang trọng bậc nhất Buôn Ma Thuột với hồ bơi ngoài trời, spa cao cấp và tầm nhìn ngắm trọn thành phố.',
        categoryTag: 'Khách sạn 5 sao',
        readTime: '3 phút đọc',
        rating: 4.8,
        price: 'Từ 1.200.000đ/đêm',
        location: 'Đường Nguyễn Tất Thành, P. Tân An, TP. Buôn Ma Thuột'
      },
      {
        id: 'lak-tented-camp-ho-lak',
        title: 'LAK Tented Camp Resort Hồ Lắk',
        image: 'https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=800&q=80',
        summary: 'Khu nghỉ dưỡng lều sinh thái cao cấp nép mình trên bán đảo Hồ Lắk, mang đến trải nghiệm nghỉ dưỡng giữa thiên nhiên hoang sơ.',
        categoryTag: 'Resort Sinh Thái',
        readTime: '4 phút đọc',
        rating: 4.9,
        price: 'Từ 1.800.000đ/đêm',
        location: 'Hồ Lắk, Huyện Lắk, Đắk Lắk'
      },
      {
        id: 'lees-house-homestay-buon-ma-thuot',
        title: 'Lee\'s House Homestay Đắk Lắk',
        image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
        summary: 'Được mệnh danh là "tiểu Bali" giữa lòng Buôn Ma Thuột với hồ bơi vô cực nhìn ra thung lũng cà phê xanh ngát.',
        categoryTag: 'Homestay Check-in',
        readTime: '3 phút đọc',
        rating: 4.7,
        price: 'Từ 650.000đ/đêm',
        location: 'Xã Cư Ebur, TP. Buôn Ma Thuột'
      }
    ]
  },
  'am-thuc': {
    id: 'am-thuc',
    slug: 'am-thuc',
    title: 'Ẩm thực & Đặc sản Đăk Lăk',
    overviewTitle: 'Khám Phá Hương Vị Ẩm Thực Đại Ngàn Tây Nguyên',
    overviewText: 'Ẩm thực Đắk Lắk là sự giao thoa hài hòa giữa phong vị núi rừng Tây Nguyên nguyên bản và nét tinh tế của các vùng miền hội tụ. Từ tô bún đỏ ấm nồng buổi chiều lạnh đến cơm lam gà nướng muối kiến vàng và tách cà phê Robusta đậm đà say đắm lòng người.',
    overviewParagraphs: [
      'Đến Buôn Ma Thuột, nhất định bạn phải thử món bún đỏ trứ danh ở ngã tư Phan Đình Giót - Lê Hồng Phong, bánh ướt thịt nướng đĩa chồng đĩa Lê Hồng Phong, hay lẩu cá lăng sông Sêrêpôk thơm lừng.',
      'Tại các buôn làng, món gà nướng than hoa bản Đôn chấm muối ớt rừng kiến vàng, cơm lam nướng ống tre dẻo quánh, canh cà đắng cá trích cùng ché rượu cần men lá Y Miên sẽ mang đến bữa tiệc vị giác khó quên.'
    ],
    items: [
      {
        id: 'bun-do-buon-ma-thuot',
        title: 'Bún đỏ Buôn Ma Thuột',
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
        summary: 'Món ăn đường phố biểu tượng với sợi bún to màu gạch cua điều, nước dùng ngọt đậm đà ninh từ xương và riêu cua đồng thơm phức.',
        categoryTag: 'Món ngon bản địa',
        readTime: '3 phút đọc',
        rating: 4.9,
        price: '25.000đ - 40.000đ/bát',
        location: 'Khu ẩm thực Phan Đình Giót, TP. Buôn Ma Thuột'
      },
      {
        id: 'ga-nuong-ban-don-com-lam',
        title: 'Gà nướng Bản Đôn & Cơm lam ống tre',
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
        summary: 'Gà thả đồi ướp lá rừng nướng trên than hồng da giòn thịt ngọt lịm, chấm cùng muối ớt kiến vàng độc đáo và cơm lam dẻo thơm.',
        categoryTag: 'Đặc sản đại ngàn',
        readTime: '4 phút đọc',
        rating: 5.0,
        price: '250.000đ - 350.000đ/con',
        location: 'Khu du lịch Buôn Đôn & Hồ Lắk'
      },
      {
        id: 'ca-phe-robusta-nguyen-chat',
        title: 'Cà phê Robusta Buôn Ma Thuột hảo hạng',
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
        summary: 'Thưởng thức ly cà phê phin nguyên chất thơm nồng nàn, sánh mịn và đượm vị đắng ngọt thanh tao của vùng đất đỏ bazan màu mỡ.',
        categoryTag: 'Thức uống di sản',
        readTime: '3 phút đọc',
        rating: 5.0,
        price: '20.000đ - 65.000đ/ly',
        location: 'Làng cà phê Trung Nguyên & Các quán cà phê view đẹp Buôn Ma Thuột'
      }
    ]
  }
};
