export interface FoodToplistItem {
  id: string;
  title: string;
  foodType: string;
  image: string;
  itemCount: string;
  summary: string;
  featuredRestaurants: string[];
  priceRange: string;
  readTime: string;
  rating: number;
}

export interface FoodNewsItem {
  id: string;
  title: string;
  publishDate: string;
  author: string;
  category: string;
  image: string;
  summary: string;
  commentsCount: number;
  readTime: string;
  contentParagraphs?: string[];
}

export const TP_HCM_FOOD_TOPLIST_8: FoodToplistItem[] = [
  {
    id: 'top-banh-mi-tphcm',
    title: 'Top 10 quán bánh mì ngon lâu đời nức tiếng tại TP HCM',
    foodType: 'Bánh mì Sài Gòn',
    image: 'https://images.unsplash.com/photo-1626804475297-41608e074eb1?auto=format&fit=crop&w=800&q=80',
    itemCount: '10 quán tiêu biểu',
    summary: 'Từ bánh mì pate bơ béo ngậy Huỳnh Hoa, bánh mì chảo Hòa Mã hơn 65 năm, đến bánh mì Bảy Hổ gia truyền từ 1930 với nước sốt thịt đậm đà trứ danh.',
    featuredRestaurants: ['Bánh mì Huỳnh Hoa (Lê Thị Riêng)', 'Bánh mì Hòa Mã (Cao Thắng)', 'Bánh mì Bảy Hổ (Huỳnh Khương Ninh)', 'Bánh mì Như Lan (Hàm Nghi)'],
    priceRange: '25.000 - 75.000 VNĐ',
    readTime: '4 phút đọc',
    rating: 4.9
  },
  {
    id: 'top-pho-tphcm',
    title: 'Gợi ý 8 quán phở TP HCM nhiều khách hàng khen ngon',
    foodType: 'Phở bò & Phở gà',
    image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=800&q=80',
    itemCount: '8 quán tiêu biểu',
    summary: 'Tổng hợp các thương hiệu phở trứ danh từ phong cách miền Nam nước dùng béo ngọt ăn kèm tương đen đến phở gốc Bắc thanh trong gia truyền nhiều thập kỷ.',
    featuredRestaurants: ['Phở Lệ (Nguyễn Trãi & Võ Văn Tần - Michelin Selected)', 'Phở Hòa Pasteur (Quận 3)', 'Phở Phú Vương (Lê Văn Sỹ)', 'Phở Dậu (Cư xá 288 Nam Kỳ Khởi Nghĩa)'],
    priceRange: '60.000 - 110.000 VNĐ',
    readTime: '4 phút đọc',
    rating: 4.8
  },
  {
    id: 'top-com-tam-tphcm',
    title: 'Top 8 quán cơm tấm sườn nướng mỡ hành nức tiếng Sài Gòn',
    foodType: 'Cơm tấm',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
    itemCount: '8 quán tiêu biểu',
    summary: 'Món ăn "quốc hồn quốc túy" đất phương Nam với hạt tấm thơm dẻo, miếng sườn cốt lết ướp than hồng đẫm vị, chả trứng bùi béo và mỡ hành tóp mỡ giòn rụm.',
    featuredRestaurants: ['Cơm tấm Ba Ghiền (Đặng Văn Ngữ - Michelin Bib Gourmand)', 'Cơm tấm Nguyễn Văn Cừ (Quận 5)', 'Cơm tấm Thuận Kiều (Quận 11)', 'Cơm tấm Ba Cường (Tôn Thất Tùng)'],
    priceRange: '45.000 - 140.000 VNĐ',
    readTime: '5 phút đọc',
    rating: 4.9
  },
  {
    id: 'top-hu-tieu-tphcm',
    title: 'Top 7 quán hủ tiếu Nam Vang & hủ tiếu Chợ Lớn chuẩn vị',
    foodType: 'Hủ tiếu & Mì gia',
    image: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=800&q=80',
    itemCount: '7 quán tiêu biểu',
    summary: 'Nước lèo ninh xương ngọt thanh tủy, sợi hủ tiếu dai mướt kết hợp tôm sú tươi, tim gan béo bùi và hành phi vàng ươm thơm nức mũi.',
    featuredRestaurants: ['Hủ tiếu Nam Vang Nhân Quán (Nguyễn Trãi)', 'Hủ tiếu Hồng Phát (Võ Văn Tần)', 'Hủ tiếu sa tế Quảng Ký (Chợ Lớn)', 'Hủ tiếu mì cá Thanh Xuân (Tôn Thất Thiệp)'],
    priceRange: '50.000 - 95.000 VNĐ',
    readTime: '4 phút đọc',
    rating: 4.8
  },
  {
    id: 'top-quan-oc-tphcm',
    title: 'Gợi ý 8 quán ốc đêm tươi ngon, đông khách nhất Quận 4 & Quận 3',
    foodType: 'Ốc & Hải sản đêm',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    itemCount: '8 quán tiêu biểu',
    summary: 'Khám phá văn hóa "ăn ốc vỉa hè" sôi động thâu đêm với hàng chục cách chế biến mê hoặc: sốt trứng muối hoàng kim, sốt bơ tỏi cay nồng, xào me chua ngọt.',
    featuredRestaurants: ['Ốc Đào (Nguyễn Trãi, Quận 1)', 'Ốc Oanh (Phố ẩm thực Vĩnh Khánh, Quận 4)', 'Ốc Như (Điện Biên Phủ, Quận 10)', 'Ốc Khánh (Nguyễn Bỉnh Khiêm, Quận 1)'],
    priceRange: '60.000 - 180.000 VNĐ',
    readTime: '5 phút đọc',
    rating: 4.8
  },
  {
    id: 'top-lau-nuong-tphcm',
    title: 'Top 6 quán lẩu & đồ nướng vỉa hè được giới trẻ Sài Gòn yêu thích',
    foodType: 'Lẩu & Nướng',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
    itemCount: '6 quán tiêu biểu',
    summary: 'Nồi lẩu bốc khói nghi ngút cùng vỉ nướng xèo xèo giữa tiết trời mát mẻ ban đêm là điểm hẹn tụ tập bạn bè không thể thiếu của người dân thành phố.',
    featuredRestaurants: ['Lẩu dê Trương Định (Quận 3)', 'Lẩu bò Nhà Gỗ (Lý Chính Thắng)', 'Lẩu cá Dân Ích (Châu Văn Liêm, Quận 5)', 'Nướng ngói Cô Điệp (Quận 4)'],
    priceRange: '150.000 - 300.000 VNĐ / người',
    readTime: '4 phút đọc',
    rating: 4.7
  },
  {
    id: 'top-dimsum-cho-lon',
    title: 'Top 8 nhà hàng dimsum & ẩm thực người Hoa danh tiếng Quận 5',
    foodType: 'Dimsum & Ẩm thực Quảng Đông',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80',
    itemCount: '8 nhà hàng tiêu biểu',
    summary: 'Trải nghiệm không gian trà quán truyền thống với những xửng há cảo tôm thủy tinh bóng bẩy, bánh bao kim sa thơm lừng, xíu mại và vịt quay da giòn rụm.',
    featuredRestaurants: ['Tiến Phát Điểm Tâm (Ký Hòa, Quận 5)', 'Baoz Dimsum (Nguyễn Tri Phương)', 'Nhà hàng Ái Huê (Trần Hưng Đạo)', 'Vịt quay Vĩnh Phong (Chợ Lớn)'],
    priceRange: '55.000 - 250.000 VNĐ',
    readTime: '5 phút đọc',
    rating: 4.9
  },
  {
    id: 'top-ca-phe-sai-gon',
    title: 'Gợi ý 6 quán cà phê bệt và cà phê vợt hoài niệm đất Sài Gòn',
    foodType: 'Cà phê & Đồ uống truyền thống',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    itemCount: '6 quán tiêu biểu',
    summary: 'Ngồi bên chiếc vợt vải sôi sùng sục đượm khói bếp than hay nhâm nhi ly cà phê sữa đá góc công viên Nhà thờ Đức Bà là trải nghiệm văn hóa đậm chất Sài Gòn.',
    featuredRestaurants: ['Cà phê vợt Cheo Leo (từ 1938 - Nguyễn Thiện Thuật, Quận 3)', 'Cà phê vợt Ba Lù (Chợ Phùng Hưng, Quận 5)', 'Cà phê bệt Công viên 30/4', 'Cà phê Đỗ Phủ - Cơm tấm Đại Hàn (Đặng Dung)'],
    priceRange: '15.000 - 45.000 VNĐ',
    readTime: '4 phút đọc',
    rating: 4.8
  }
];

export const TP_HCM_FOOD_NEWS_10: FoodNewsItem[] = [
  {
    id: 'food-news-1',
    title: 'Michelin Guide 2026: TP HCM ghi nhận thêm 4 nhà hàng mới đạt giải thưởng ẩm thực danh giá',
    publishDate: '19/8/2026, 09:30',
    author: 'Khánh Linh',
    category: 'Sự kiện Ẩm thực',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80',
    summary: 'Danh sách Michelin Guide vinh danh các nhà hàng sáng tạo kết hợp nguyên liệu nông sản Việt Nam với kỹ thuật ẩm thực đương đại tại trung tâm TP HCM.',
    commentsCount: 42,
    readTime: '4 phút đọc'
  },
  {
    id: 'food-news-2',
    title: 'Khai mạc Lễ hội Ẩm thực Chợ Lớn Food Tour 2026 quy tụ hơn 100 món ngon gia truyền',
    publishDate: '18/8/2026, 16:45',
    author: 'Trần Tuấn Anh',
    category: 'Lễ hội Ẩm thực',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80',
    summary: 'Không gian ẩm thực Hoa - Việt rực rỡ sắc màu tại Quận 5 thu hút hàng nghìn thực khách trải nghiệm làm há cảo, thưởng thức vịt quay và chè mè đen truyền thống.',
    commentsCount: 38,
    readTime: '3 phút đọc'
  },
  {
    id: 'food-news-3',
    title: 'Hàng bánh mì chảo Hòa Mã hơn 65 năm giữa lòng Sài Gòn nườm nượp khách Tây lẫn khách ta',
    publishDate: '17/8/2026, 11:20',
    author: 'Ngọc Bích',
    category: 'Quán ăn lâu đời',
    image: 'https://images.unsplash.com/photo-1626804475297-41608e074eb1?auto=format&fit=crop&w=800&q=80',
    summary: 'Quán ăn vỉa hè Cao Thắng phục vụ chảo trứng ốp la lòng đào kèm pate, xúc xích chiên giòn và dưa chua đu đủ giữ trọn vẹn hương vị từ năm 1958.',
    commentsCount: 29,
    readTime: '4 phút đọc'
  },
  {
    id: 'food-news-4',
    title: 'Phố ốc Vĩnh Khánh Quận 4: Điểm hẹn ẩm thực đêm bốc khói thơm lừng không ngủ',
    publishDate: '16/8/2026, 20:15',
    author: 'Minh Trí',
    category: 'Ẩm thực đường phố',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    summary: 'Cung đường dài gần 1km tập trung hơn 30 quán ốc hải sản tươi rói, nơi thực khách vừa thưởng thức ốc hương sốt trứng muối vừa hòa mình vào nhịp sống sôi động.',
    commentsCount: 35,
    readTime: '3 phút đọc'
  },
  {
    id: 'food-news-5',
    title: 'Bí quyết nước dùng thanh trong của quán phở Lệ hơn 50 năm được Michelin vinh danh',
    publishDate: '15/8/2026, 08:30',
    author: 'Hoàng Long',
    category: 'Bí quyết ẩm thực',
    image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=800&q=80',
    summary: 'Chủ quán chia sẻ công thức ninh xương bò liên tục 18 tiếng cùng thảo mộc hồi, quế, đinh hương để tạo ra bát phở bò tái nạm béo ngọt đặc trưng phương Nam.',
    commentsCount: 51,
    readTime: '5 phút đọc'
  },
  {
    id: 'food-news-6',
    title: 'Khám phá quán cà phê vợt Cheo Leo 88 năm tuổi đỏ lửa bếp than từ rạng sáng',
    publishDate: '14/8/2026, 07:15',
    author: 'Thu Thảo',
    category: 'Văn hóa Cà phê',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    summary: 'Trong con hẻm nhỏ đường Nguyễn Thiện Thuật, những chiếc siêu đất ủ cà phê bằng búp vợt vải vẫn giữ nguyên phong thái thư thái của người Sài Gòn xưa.',
    commentsCount: 27,
    readTime: '4 phút đọc'
  },
  {
    id: 'food-news-7',
    title: 'Cơm tấm Ba Ghiền: Miếng sườn nướng khổng lồ choán đĩa cơm hút khách quốc tế',
    publishDate: '13/8/2026, 12:40',
    author: 'Đăng Khoa',
    category: 'Đặc sản Sài Gòn',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
    summary: 'Từng thớ thịt sườn cốt lết dày dặn nướng đều tay trên than hồng đỏ rực, ăn cùng chả trứng hấp bùi béo và mỡ hành tóp mỡ khiến thực khách nhớ mãi.',
    commentsCount: 46,
    readTime: '3 phút đọc'
  },
  {
    id: 'food-news-8',
    title: 'Trải nghiệm ẩm thực Fine Dining đỉnh cao ngắm sông Sài Gòn và cầu Ba Son rực rỡ',
    publishDate: '12/8/2026, 19:10',
    author: 'Quỳnh Trang',
    category: 'Nhà hàng Cao cấp',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    summary: 'Không gian ẩm thực lãng mạn bên bến du thuyền với thực đơn Tasting Menu 7 món kết hợp rượu vang hảo hạng đem đến trải nghiệm ẩm thực thượng lưu.',
    commentsCount: 19,
    readTime: '4 phút đọc'
  },
  {
    id: 'food-news-9',
    title: 'Hủ tiếu sa tế nai và hủ tiếu cá Chợ Lớn: Nét chấm phá độc đáo của ẩm thực Triều Châu',
    publishDate: '11/8/2026, 10:25',
    author: 'Văn Chung',
    category: 'Ẩm thực Chợ Lớn',
    image: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=800&q=80',
    summary: 'Bát hủ tiếu màu vàng sánh đậm vị sa tế cay the, thơm nồng đậu phộng rang giã nhuyễn ăn cùng lát thịt nai mềm mọng tạo nên sức hút khó cưỡng.',
    commentsCount: 31,
    readTime: '4 phút đọc'
  },
  {
    id: 'food-news-10',
    title: 'Top các món ăn vặt đường phố Sài Gòn được du khách nước ngoài chấm điểm 10/10',
    publishDate: '10/8/2026, 15:50',
    author: 'Hà My',
    category: 'Ăn vặt Sài Gòn',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    summary: 'Bánh tráng trộn, bắp xào bơ tôm khô, gỏi cuốn tôm thịt, bột chiên giòn rụm và súp cua trứng bắc thảo luôn nằm trong danh sách "must-try" của du khách.',
    commentsCount: 44,
    readTime: '3 phút đọc'
  }
];

export const INITIAL_TP_HCM_FOOD_COMMENTS = [
  {
    id: 'cmt-food-1',
    author: 'Trần Hoàng Nam',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80',
    time: '19/8/2026, 10:15',
    content: 'Ẩm thực Sài Gòn đúng là số 1 Việt Nam về độ phong phú! Đĩa cơm tấm Ba Ghiền sườn to ăn no căng bụng, còn bánh mì Huỳnh Hoa thì pate với bơ béo ngậy khó nơi nào sánh được. Đọc bài xong lại thèm làm một vòng Chợ Lớn ăn dimsum!',
    likes: 64,
    replies: [
      {
        id: 'rep-food-1',
        author: 'Nguyễn Bích Ngọc',
        time: '19/8/2026, 10:45',
        content: 'Chuẩn luôn bạn ơi, tối nào cũng phải ghé hẻm ốc Vĩnh Khánh làm đĩa ốc hương sốt trứng muối chấm bánh mì nữa mới chuẩn bài!',
        likes: 21
      }
    ]
  },
  {
    id: 'cmt-food-2',
    author: 'Phan Minh Tuấn',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&h=100&q=80',
    time: '18/8/2026, 17:30',
    content: 'Phở Lệ ở Võ Văn Tần và phở Hòa Pasteur nước dùng ngọt thanh, thịt bò mềm và thơm phức. Ai vào TP HCM du lịch nhất định phải ghé thử.',
    likes: 49
  },
  {
    id: 'cmt-food-3',
    author: 'Lê Diệu Linh',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80',
    time: '17/8/2026, 14:20',
    content: 'Sáng sớm ngồi uống ly cà phê vợt Cheo Leo hơn 80 năm tuổi, ngắm phố phường chậm rãi là trải nghiệm hoài niệm tuyệt vời nhất của Sài Gòn.',
    likes: 38
  }
];
