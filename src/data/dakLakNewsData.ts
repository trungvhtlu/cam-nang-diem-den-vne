import { ArticleData } from '../types';
import { PRIMARY_ARTICLE_DATA } from './articleData';

export interface DakLakNewsItem {
  id: string;
  title: string;
  summary: string;
  image: string;
  publishDate: string;
  author: string;
  category: string;
  readTime: string;
  commentsCount: number;
}

export const DAK_LAK_NEWS_LIST: DakLakNewsItem[] = [
  {
    id: 'bao-tang-the-gioi-ca-phe-buon-ma-thuot',
    title: 'Bảo tàng Thế giới Cà phê - Công trình kiến trúc nhà dài Tây Nguyên phá cách',
    summary: 'Lấy cảm hứng từ không gian nhà dài truyền thống của người Ê-đê và sóng âm nhà rông, Bảo tàng Thế giới Cà phê tại Buôn Ma Thuột trở thành điểm đến văn hóa biểu tượng thu hút hàng triệu lượt khách.',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
    publishDate: '15/08/2026, 09:30',
    author: 'Tuấn Anh',
    category: 'Điểm đến',
    readTime: '4 phút',
    commentsCount: 38
  },
  {
    id: 'kham-pha-thac-dray-nur-hung-vi',
    title: 'Khám phá Dray Nur - Thác nước hùng vĩ bậc nhất cao nguyên Đắk Lắk',
    summary: 'Với chiều dài hơn 250m và độ cao trên 30m, dòng thác Dray Nur tuôn bọt trắng xóa giữa đại ngàn xanh biếc, mang theo câu chuyện tình huyền thoại của đôi trai gái miền sơn cước.',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    publishDate: '14/08/2026, 14:15',
    author: 'Minh Hoàng',
    category: 'Thiên nhiên',
    readTime: '5 phút',
    commentsCount: 45
  },
  {
    id: 'trai-nghiem-cheo-thuyen-kayak-ho-lak',
    title: 'Trải nghiệm chèo thuyền kayak và ngắm hoàng hôn thanh bình trên Hồ Lắk',
    summary: 'Hồ nước ngọt tự nhiên lớn thứ hai Việt Nam nép mình bên dãy Chư Yang Sin hùng vĩ, nơi du khách có thể thong thả chèo thuyền, chiêm ngưỡng biệt điện vua Bảo Đại và làng cổ Jun.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    publishDate: '13/08/2026, 16:45',
    author: 'Thuỳ Linh',
    category: 'Trải nghiệm',
    readTime: '4 phút',
    commentsCount: 29
  },
  {
    id: 'chua-sac-tu-khai-doan-kien-truc-go',
    title: 'Chùa Sắc Tứ Khải Đoan - Ngôi chùa gỗ nghìn góc check-in tuyệt đẹp',
    summary: 'Được ghép từ tên của vua Khải Định và hoàng thái hậu Đoan Huy, đây là ngôi chùa cuối cùng tại Việt Nam được phong sắc tứ với toàn bộ kiến trúc bằng gỗ lim tinh xảo.',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80',
    publishDate: '12/08/2026, 08:20',
    author: 'Khánh Hà',
    category: 'Văn hóa - Tâm linh',
    readTime: '3 phút',
    commentsCount: 52
  },
  {
    id: 'buon-ako-dhong-buon-lang-giau-nhat-tay-nguyen',
    title: 'Buôn Akô Dhông - Buôn làng hoa lệ lưu giữ nguyên vẹn 30 ngôi nhà dài Ê Đê',
    summary: 'Nằm ngay trung tâm thành phố Buôn Ma Thuột, buôn Ako Dhong được ví như thung lũng xanh thanh bình với những ngôi nhà dài trăm tuổi rợp bóng cây xanh và tiếng cồng chiêng rộn rã.',
    image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80',
    publishDate: '11/08/2026, 11:00',
    author: 'Quốc Bảo',
    category: 'Văn hóa bản địa',
    readTime: '4 phút',
    commentsCount: 34
  },
  {
    id: 'chinh-phuc-da-voi-me-yang-tao',
    title: 'Chinh phục Đá Voi Mẹ Yang-tao - Tảng đá nguyên khối lớn nhất Việt Nam',
    summary: 'Nằm sừng sững giữa thung lũng xã Yang Tao (huyện Lắk), hòn đá voi nguyên khối khổng lồ mang hình dáng chú voi nằm ngủ, đem lại góc nhìn 360 độ ngắm trọn dải rừng bạt ngàn.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    publishDate: '10/08/2026, 15:30',
    author: 'Đức Trọng',
    category: 'Check-in',
    readTime: '3 phút',
    commentsCount: 41
  },
  {
    id: 'mo-hinh-du-lich-than-thien-voi-voi-buon-don',
    title: 'Chuyển đổi mô hình du lịch thân thiện cùng đàn voi nhà tại Vườn quốc gia Yok Đôn',
    summary: 'Tạm biệt những chuyến cưỡi voi truyền thống, du khách ngày nay hào hứng đồng hành cùng voi đi dạo trong rừng, tắm suối và tìm hiểu tập tính tự nhiên đầy nhân văn.',
    image: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=800&q=80',
    publishDate: '09/08/2026, 09:10',
    author: 'Thanh Hằng',
    category: 'Sinh thái',
    readTime: '5 phút',
    commentsCount: 67
  },
  {
    id: 'thuong-thuc-am-thuc-com-lam-ga-sa-lua',
    title: 'Mê mẩn ẩm thực Tây Nguyên: Cơm lam dẻo thơm, gà nướng sa lửa và đọt mây xào',
    summary: 'Những món ăn đậm hương vị núi rừng nấu trong ống nứa kết hợp muối ớt kiến vàng và rượu cần say nồng làm say lòng mọi thực khách sành ăn ghé thăm xứ cà phê.',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    publishDate: '08/08/2026, 18:00',
    author: 'Bảo Trân',
    category: 'Ẩm thực',
    readTime: '4 phút',
    commentsCount: 23
  },
  {
    id: 'check-in-canh-dong-dien-gio-dlieyang',
    title: 'Check-in cánh đồng quạt gió Ea H’leo - Tọa độ chụp ảnh phong cách châu Âu',
    summary: 'Hàng chục tuabin quạt gió khổng lồ vươn mình trên nền trời xanh biếc và đồi đất đỏ bazan bạt ngàn tạo nên khung cảnh điện ảnh độc nhất vô nhị ở huyện Ea H’leo.',
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=800&q=80',
    publishDate: '07/08/2026, 10:40',
    author: 'Hoàng Phong',
    category: 'Check-in',
    readTime: '3 phút',
    commentsCount: 31
  },
  {
    id: 'trekking-dinh-chu-yang-sin-noc-nha-dak-lak',
    title: 'Trekking đỉnh Chư Yang Sin 2.442m - Chinh phục nóc nhà hùng vĩ của Đắk Lắk',
    summary: 'Hành trình vượt qua những cánh rừng rêu ma mị, rừng thông cổ thụ ba lá và suối thác nguyên sinh dành cho những tín đồ đam mê du lịch mạo hiểm và khám phá.',
    image: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=800&q=80',
    publishDate: '06/08/2026, 07:30',
    author: 'Văn Chung',
    category: 'Phượt - Trekking',
    readTime: '6 phút',
    commentsCount: 19
  },

  // PAGE 2 (Articles 11 - 20)
  {
    id: 'lang-ca-phe-trung-nguyen-khong-gian-van-hoa',
    title: 'Làng cà phê Trung Nguyên - Điểm hẹn văn hóa và hương vị cà phê Robusta hảo hạng',
    summary: 'Khu phức hợp rộng hơn 20.000m² với nhà cổ Huế, vườn cà phê cổ thụ và không gian thưởng thức nghệ thuật pha chế cà phê đặc sản hàng đầu thế giới.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
    publishDate: '05/08/2026, 14:20',
    author: 'Ngọc Mai',
    category: 'Cà phê & Văn hóa',
    readTime: '4 phút',
    commentsCount: 28
  },
  {
    id: 'du-thuyen-kham-pha-thac-dray-sap-gia-long',
    title: 'Chùm thác liên hoàn Dray Sáp - Gia Long: Bức tranh thủy mặc giữa dòng Sêrêpôk',
    summary: 'Dòng sông chảy ngược Sêrêpôk huyền thoại kiến tạo nên hệ thống thác nước kỳ vĩ với hồ tắm tự nhiên xanh màu ngọc bích và hang động núi lửa nguyên sơ.',
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80',
    publishDate: '04/08/2026, 09:50',
    author: 'Đình Quân',
    category: 'Thiên nhiên',
    readTime: '5 phút',
    commentsCount: 37
  },
  {
    id: 'kham-pha-vuon-ca-cao-ea-kar-socola-ngon-nhat',
    title: 'Khám phá nông trại ca cao Ea Kar - Nơi làm ra những thanh socola đạt chuẩn quốc tế',
    summary: 'Trải nghiệm hái quả ca cao chín vàng tại vườn, thưởng thức sinh tố thịt quả ngọt dịu và trực tiếp tự tay làm socola thủ công cùng các nghệ nhân bản địa.',
    image: 'https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=800&q=80',
    publishDate: '03/08/2026, 15:10',
    author: 'Phương Uyên',
    category: 'Trải nghiệm Nông nghiệp',
    readTime: '4 phút',
    commentsCount: 18
  },
  {
    id: 'ngam-hoa-ca-phe-no-trang-tay-nguyen',
    title: 'Mùa hoa cà phê nở trắng trời Đắk Lắk: Thời điểm đẹp nhất trong năm của phố núi',
    summary: 'Vào những ngày tháng 2 - tháng 3, những đồi cà phê bạt ngàn bung nở sắc trắng tinh khôi như tuyết phủ, tỏa hương thơm ngát tựa hoa nhài quyến rũ du khách.',
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80',
    publishDate: '02/08/2026, 08:45',
    author: 'Trần Tâm',
    category: 'Mùa hoa du lịch',
    readTime: '4 phút',
    commentsCount: 64
  },
  {
    id: 'ho-ea-kao-chieu-hoang-hon-tho-mong',
    title: 'Hồ Ea Kao - Điểm cắm trại và ngắm hoàng hôn thơ mộng ngoại ô Buôn Ma Thuột',
    summary: 'Không gian mặt nước mênh mông, bãi cỏ xanh ngát và những hàng cây rủ bóng tạo nên tọa độ dã ngoại, chèo sup và tiệc nướng BBQ cuối tuần được giới trẻ yêu thích.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    publishDate: '01/08/2026, 17:00',
    author: 'Hải Đăng',
    category: 'Cắm trại - Dã ngoại',
    readTime: '3 phút',
    commentsCount: 22
  },
  {
    id: 'thac-thuy-tien-ba-tang-kieu-sa-krong-nang',
    title: 'Thác Thủy Tiên (Thác Ba Tầng) - Dải lụa kiêu sa giữa rừng rậm Krông Năng',
    summary: 'Ngọn thác 3 tầng đá mềm mại uốn lượn với những khối đá gối lên nhau và thảm thực vật phong phú, là viên ngọc thô còn giữ trọn vẹn nét hoang dã của Đắk Lắk.',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80',
    publishDate: '31/07/2026, 10:15',
    author: 'Vũ Long',
    category: 'Thiên nhiên',
    readTime: '4 phút',
    commentsCount: 16
  },
  {
    id: 'le-hoi-cong-chieng-di-san-phi-vat-the',
    title: 'Đắm mình trong không gian văn hóa cồng chiêng Tây Nguyên - Di sản thế giới UNESCO',
    summary: 'Tìm hiểu nghi lễ đâm trâu cổ xưa, lễ cúng bến nước và lắng nghe âm vang hùng tráng của dàn chiêng đồng ngân vang dưới ánh lửa bập bùng giữa đêm đại ngàn.',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80',
    publishDate: '30/07/2026, 19:30',
    author: 'Lê Minh Tâm',
    category: 'Di sản UNESCO',
    readTime: '5 phút',
    commentsCount: 58
  },
  {
    id: 'doi-che-cu-mgar-xanh-muot-mat',
    title: 'Đồi chè Cư M’gar - Thảm xanh ngút ngàn ít người biết tới ở xứ bazan',
    summary: 'Những luống chè xanh mướt uốn lượn theo sườn đồi thoai thoải trong làn sương sớm Buôn Ma Thuột đem đến cảm giác an yên nhẹ nhàng cho du khách.',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    publishDate: '29/07/2026, 08:00',
    author: 'Hà My',
    category: 'Check-in',
    readTime: '3 phút',
    commentsCount: 14
  },
  {
    id: 'biet-dien-bao-dai-ho-lak-lich-su',
    title: 'Biệt điện Bảo Đại trên đỉnh đồi Hồ Lắk - Dấu ấn nghỉ dưỡng của vị hoàng đế cuối cùng',
    summary: 'Ngôi biệt thự nghỉ mát sang trọng xây dựng từ năm 1951 sở hữu vị trí đắc địa nhìn bao quát 360 độ toàn cảnh hồ Lắk và những cánh rừng nguyên sinh bao la.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    publishDate: '28/07/2026, 11:30',
    author: 'Quốc Cường',
    category: 'Lịch sử - Di tích',
    readTime: '4 phút',
    commentsCount: 39
  },
  {
    id: 'rung-khop-yok-don-mua-thay-la',
    title: 'Rừng khộp Yok Đôn mùa trút lá: Chiêm ngưỡng bức tranh mùa thu vàng rực rỡ',
    summary: 'Hệ sinh thái rừng khộp lá rộng duy nhất tại Việt Nam chuyển sắc vàng đỏ rực rỡ vào mùa khô, tạo nên cảnh sắc thiên nhiên kỳ ảo tựa thảo nguyên châu Phi.',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
    publishDate: '27/07/2026, 14:40',
    author: 'Bảo Long',
    category: 'Sinh thái học',
    readTime: '5 phút',
    commentsCount: 26
  },

  // PAGE 3 (Articles 21 - 30)
  {
    id: 'cho-dem-buon-ma-thuot-am-thuc-duong-pho',
    title: 'Oanh tạc chợ đêm Buôn Ma Thuột: Bún đỏ, bánh ướt thịt nướng và kem bơ sầu riêng',
    summary: 'Khu ẩm thực đêm nhộn nhịp nằm ngay ngã 6 trung tâm hội tụ hàng trăm món ăn đường phố hấp dẫn với mức giá chỉ từ 15.000 - 45.000 đồng/món.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
    publishDate: '26/07/2026, 20:10',
    author: 'Kim Chi',
    category: 'Ẩm thực đường phố',
    readTime: '4 phút',
    commentsCount: 47
  },
  {
    id: 'vuon-quoc-gia-chu-yang-sin-da-dang-sinh-hoc',
    title: 'Vườn quốc gia Chư Yang Sin - Kho tàng đa dạng sinh học quý giá của dãy Trường Sơn',
    summary: 'Ngôi nhà chung của hàng trăm loài động thực vật quý hiếm trong Sách Đỏ, với hệ thống sông suối ngầm và những thác ghềnh hùng tráng tuyệt mỹ.',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80',
    publishDate: '25/07/2026, 09:20',
    author: 'Hoàng Nhân',
    category: 'Bảo tồn thiên nhiên',
    readTime: '5 phút',
    commentsCount: 18
  },
  {
    id: 'nha-day-buon-ma-thuot-di-tich-lich-su-quoc-gia',
    title: 'Nhà đày Buôn Ma Thuột - Bản anh hùng ca bất khuất của các chiến sĩ cách mạng',
    summary: 'Khu di tích lịch sử quốc gia đặc biệt với kiến trúc nhà lao kiên cố do thực dân Pháp xây dựng năm 1930, nơi giam giữ nhiều nhà cách mạng tiền bối xuất sắc.',
    image: 'https://images.unsplash.com/photo-1590059390047-ee64619d6729?auto=format&fit=crop&w=800&q=80',
    publishDate: '24/07/2026, 15:00',
    author: 'Văn Phúc',
    category: 'Lịch sử',
    readTime: '4 phút',
    commentsCount: 32
  },
  {
    id: 'homestay-dep-buon-ma-thuot-nghi-duong',
    title: 'Top 5 homestay phong cách mộc mạc ẩn mình giữa vườn cà phê tại Buôn Ma Thuột',
    summary: 'Những căn nhà gỗ bungalow xinh xắn view đồi rừng mộng mơ, có hồ bơi vô cực và phục vụ cà phê pha phin thơm nức mỗi sáng tinh sương.',
    image: 'https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=800&q=80',
    publishDate: '23/07/2026, 16:30',
    author: 'Lan Anh',
    category: 'Lưu trú',
    readTime: '4 phút',
    commentsCount: 51
  },
  {
    id: 'le-hoi-ca-phe-buon-ma-thuot-hoi-tu',
    title: 'Lễ hội Cà phê Buôn Ma Thuột: Ngày hội tôn vinh tinh hoa hạt cà phê Việt Nam',
    summary: 'Sự kiện văn hóa quy mô quốc tế với lễ hội đường phố sôi động, hội thi pha chế cà phê, hội chợ triển lãm và hành trình khám phá di sản cà phê Tây Nguyên.',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    publishDate: '22/07/2026, 10:00',
    author: 'Quang Dũng',
    category: 'Lễ hội',
    readTime: '5 phút',
    commentsCount: 63
  }
];

export const DAK_LAK_FAMOUS_DESTINATIONS = [
  {
    id: 'bao-tang-the-gioi-ca-phe-buon-ma-thuot',
    title: 'Bảo tàng Thế giới Cà phê - Công trình kiến trúc nhà dài Tây Nguyên phá cách',
    thumbnail: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80',
    publishTime: '15/08/2026',
    category: 'Điểm đến',
    commentsCount: 38,
    url: '#',
    destinationTag: 'Đăk Lăk'
  },
  {
    id: 'kham-pha-thac-dray-nur-hung-vi',
    title: 'Khám phá Dray Nur - Thác nước hùng vĩ bậc nhất cao nguyên Đắk Lắk',
    thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
    publishTime: '14/08/2026',
    category: 'Thiên nhiên',
    commentsCount: 45,
    url: '#',
    destinationTag: 'Đăk Lăk'
  },
  {
    id: 'trai-nghiem-cheo-thuyen-kayak-ho-lak',
    title: 'Trải nghiệm chèo thuyền kayak và ngắm hoàng hôn thanh bình trên Hồ Lắk',
    thumbnail: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
    publishTime: '13/08/2026',
    category: 'Trải nghiệm',
    commentsCount: 29,
    url: '#',
    destinationTag: 'Đăk Lăk'
  },
  {
    id: 'chua-sac-tu-khai-doan-kien-truc-go',
    title: 'Chùa Sắc Tứ Khải Đoan - Ngôi chùa gỗ lim cổ kính nghìn góc check-in tuyệt đẹp',
    thumbnail: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80',
    publishTime: '12/08/2026',
    category: 'Văn hóa - Tâm linh',
    commentsCount: 52,
    url: '#',
    destinationTag: 'Đăk Lăk'
  }
];

// Helper to convert a Dak Lak news item into a full ArticleData format for viewing
export function createDakLakArticleData(item: DakLakNewsItem): ArticleData {
  return {
    id: item.id,
    title: item.title,
    lead: item.summary,
    publishDate: item.publishDate,
    author: item.author,
    authorRole: 'Phóng viên VnExpress Du Lịch',
    destination: {
      province: { name: 'Đăk Lăk', slug: 'dak-lak' },
      region: { name: 'Đăk Lăk', slug: 'dak-lak' },
      subCategory: { name: item.category, slug: 'diem-den' }
    },
    tags: ['Đắk Lắk', 'Du lịch Đắk Lắk', item.category, 'Tây Nguyên', 'VnExpress Du Lịch'],
    audioReaders: [
      { voice: 'Nữ miền Bắc (Hà Nội)', label: 'Giọng Nữ miền Bắc', duration: '3:50' },
      { voice: 'Nam miền Nam (Sài Gòn)', label: 'Giọng Nam miền Nam', duration: '3:45' }
    ],
    manualRelatedArticles: [],
    contentSections: [
      {
        type: 'paragraph',
        text: item.summary
      },
      {
        type: 'image',
        image: {
          url: item.image,
          caption: `${item.title} - Điểm đến nổi tiếng không thể bỏ qua khi du lịch Đắk Lắk.`,
          credit: 'Ảnh: VnExpress Du Lịch'
        }
      },
      {
        type: 'paragraph',
        text: `Nằm ở trung tâm vùng Tây Nguyên, Đắk Lắk sở hữu cảnh quan thiên nhiên tráng lệ của núi rừng đại ngàn, các thác nước hùng vĩ và nền văn hóa đậm đà bản sắc của 49 dân tộc anh em. Điểm đến này thu hút du khách bởi khí hậu mát mẻ quanh năm cùng con người đôn hậu, mến khách.`
      },
      {
        type: 'quote',
        quoteText: `Về với Đắk Lắk là về với không gian sử thi hào hùng, thưởng thức hương vị cà phê nồng nàn và cảm nhận trọn vẹn nhịp thở đại ngàn.`,
        quoteAuthor: 'Chia sẻ của du khách trải nghiệm'
      },
      {
        type: 'paragraph',
        text: `Du khách đến đây có thể dễ dàng di chuyển bằng đường hàng không đến sân bay Buôn Ma Thuột hoặc xe khách chất lượng cao từ TP HCM, Đà Nẵng, Hà Nội. Các dịch vụ lưu trú, ẩm thực địa phương ngày càng phát triển đa dạng, đáp ứng trọn vẹn nhu cầu của du khách trong nước và quốc tế.`
      }
    ],
    autoRecommendations: {
      handbookProvince: PRIMARY_ARTICLE_DATA.autoRecommendations.handbookProvince,
      // handbookRegion omitted - no Tuy Hoa handbook on Dak Lak articles
      regionArticles: DAK_LAK_FAMOUS_DESTINATIONS,
      provinceArticles: PRIMARY_ARTICLE_DATA.autoRecommendations.provinceArticles,
      nearbyHandbook: PRIMARY_ARTICLE_DATA.autoRecommendations.nearbyHandbook,
      nearbyArticles: PRIMARY_ARTICLE_DATA.autoRecommendations.nearbyArticles
    },
    comments: [
      {
        id: `cmt-${item.id}-1`,
        author: 'Nguyễn Văn Hùng',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80',
        time: item.publishDate,
        content: `Bài viết rất hay và chi tiết! Đắk Lắk thực sự là một điểm đến tuyệt vời của Tây Nguyên, cảnh đẹp và đồ ăn rất ngon.`,
        likes: item.commentsCount
      }
    ]
  };
}
