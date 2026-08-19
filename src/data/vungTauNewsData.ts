import { ArticleData } from '../types';
import { PRIMARY_ARTICLE_DATA } from './articleData';

export interface VungTauNewsItem {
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

export const VUNG_TAU_NEWS_LIST: VungTauNewsItem[] = [
  {
    id: 'tuong-chua-kito-vua-vung-tau-bieu-tuong',
    title: 'Tượng Chúa Kytô Vua Vũng Tàu – Tượng Chúa lớn nhất châu Á thu hút hàng triệu du khách',
    summary: 'Công trình biểu tượng sừng sững trên đỉnh Núi Nhỏ với chiều cao 32m, sải tay 18,3m và tầm nhìn 360 độ ngắm trọn vẹn biển xanh cùng toàn cảnh phố biển Vũng Tàu tuyệt đẹp.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
    publishDate: '19/08/2026, 09:15',
    author: 'Khánh An',
    category: 'Biểu tượng - Điểm đến',
    readTime: '4 phút',
    commentsCount: 42
  },
  {
    id: 'hai-dang-vung-tau-ngon-hai-dang-co-kinh',
    title: 'Ngọn Hải đăng Vũng Tàu – Ngọn hải đăng cổ kính nhất Việt Nam trên đỉnh Núi Nhỏ',
    summary: 'Được xây dựng từ năm 1862 theo lối kiến trúc Pháp cổ điển, ngọn hải đăng trắng tinh khôi là điểm check-in ngắm hoàng hôn đỏ rực buông xuống biển Đông không thể bỏ lỡ.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    publishDate: '18/08/2026, 14:30',
    author: 'Hoàng Nam',
    category: 'Danh thắng',
    readTime: '5 phút',
    commentsCount: 56
  },
  {
    id: 'mui-nghinh-phong-cong-troi-vung-tau',
    title: 'Mũi Nghinh Phong – Mũi đất đón gió bốn mùa và chiếc Cổng Trời huyền ảo sát biển',
    summary: 'Mũi đất vươn dài ra biển tạo thế tựa lưng vào núi trước mặt là đại dương, nơi tọa lạc chiếc Cổng Trời rêu phong mở ra góc nhìn ngút ngàn sóng vỗ.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    publishDate: '17/08/2026, 05:45',
    author: 'Tuấn Minh',
    category: 'Check-in',
    readTime: '4 phút',
    commentsCount: 68
  },
  {
    id: 'thuong-thuc-banh-khot-goc-vu-sua-vung-tau',
    title: 'Thưởng thức bánh khọt giòn rụm tôm tươi – Tinh hoa ẩm thực phố biển Vũng Tàu',
    summary: 'Chiếc bánh khọt vàng ươm giòn rụm bên ngoài mềm ngọt bên trong, bên trên là tôm tươi đỏ au rắc mỡ hành thơm nức, ăn kèm rau sống và nước mắm đu đủ bào giòn sần sật.',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    publishDate: '16/08/2026, 11:20',
    author: 'Phương Thảo',
    category: 'Ẩm thực',
    readTime: '3 phút',
    commentsCount: 37
  },
  {
    id: 'lau-ca-duoi-truong-cong-dinh-dac-san-vung-tau',
    title: 'Lẩu cá đuối chua cay Trương Công Định – Món ngon sưởi ấm buổi tối gió biển',
    summary: 'Nồi lẩu cá đuối bốc khói nghi ngút với thịt cá săn chắc, sụn giòn sần sật ninh cùng măng chua, lá giang và ớt xiêm cay nồng kích thích mọi giác quan.',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
    publishDate: '15/08/2026, 16:10',
    author: 'Đức Huy',
    category: 'Ẩm thực',
    readTime: '4 phút',
    commentsCount: 49
  },
  {
    id: 'bach-dinh-vung-tau-biet-thu-phap-co',
    title: 'Bạch Dinh (Villa Blanche) – Dinh thự Pháp cổ 120 năm tuổi soi bóng bãi Trước',
    summary: 'Công trình kiến trúc tân cổ điển châu Âu từng là nơi nghỉ mát của Toàn quyền Đông Dương và vua Thành Thái, lưu giữ bộ sưu tập gốm sứ cổ quý giá vớt từ biển.',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80',
    publishDate: '14/08/2026, 08:30',
    author: 'Lê Mai',
    category: 'Văn hóa - Lịch sử',
    readTime: '4 phút',
    commentsCount: 31
  },
  {
    id: 'doi-con-heo-vung-tau-ngam-toan-canh-bai-sau',
    title: 'Đồi Con Heo – Điểm cắm trại và ngắm trọn vẹn cung đường biển Bãi Sau từ trên cao',
    summary: 'Ngọn đồi đá hoang sơ mang nét phong trần độc đáo, nơi giới trẻ đổ về săn mây sớm, đón hoàng hôn và lưu lại những khung hình đậm chất điện ảnh.',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
    publishDate: '13/08/2026, 17:00',
    author: 'Văn Chung',
    category: 'Check-in',
    readTime: '3 phút',
    commentsCount: 24
  },
  {
    id: 'hon-ba-vung-tau-con-duong-di-bo-duoi-bien',
    title: 'Khám phá Hòn Bà Vũng Tàu – Trải nghiệm đi bộ trên con đường đá dưới đáy biển khi thủy triều rút',
    summary: 'Hòn đảo nhỏ linh thiêng giữa biển khơi chỉ cách bờ chừng 200m, nơi du khách có thể đi bộ trên con đường đá gập ghềnh độc đáo chỉ lộ ra vào những ngày nước rút.',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
    publishDate: '12/08/2026, 12:40',
    author: 'Bảo Trâm',
    category: 'Trải nghiệm',
    readTime: '4 phút',
    commentsCount: 45
  },
  {
    id: 'ho-may-park-vung-tau-cap-treo-tren-nui',
    title: 'Khu du lịch Hồ Mây Park – Đi cáp treo vượt biển ngắm Vũng Tàu từ độ cao 250m',
    summary: 'Tổ hợp vui chơi giải trí trên đỉnh Núi Lớn với công viên nước, vườn thú sinh thái, rạp chiếu phim 7D và khu cắm trại nghỉ dưỡng trong lành.',
    image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80',
    publishDate: '11/08/2026, 15:20',
    author: 'Quốc Bảo',
    category: 'Vui chơi',
    readTime: '3 phút',
    commentsCount: 38
  },
  {
    id: 'banh-bong-lan-trung-muoi-goc-cot-dien-vung-tau',
    title: 'Bánh bông lan trứng muối Gốc Cột Điện – Món quà ngọt ngào nức tiếng phố biển',
    summary: 'Chiếc bánh bông lan nướng lò than thủ công xốp mềm thơm lừng mùi bơ sữa, kết hợp vị mặn bùi của trứng muối và chà bông béo ngậy.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    publishDate: '10/08/2026, 10:00',
    author: 'Thu Hằng',
    category: 'Đặc sản làm quà',
    readTime: '3 phút',
    commentsCount: 52
  },
  {
    id: 'tau-cao-toc-sai-gon-vung-tau-trai-nghiem-2-gio',
    title: 'Tàu cao tốc Sài Gòn – Vũng Tàu: Trải nghiệm 2 giờ vi vu đường thủy ngắm sông biển',
    summary: 'Hành trình di chuyển thuận tiện và thư thái từ bến Bạch Đằng (Quận 1, TP HCM) đến bến tàu Hồ Mây Vũng Tàu, tránh hoàn toàn kẹt xe cuối tuần.',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
    publishDate: '09/08/2026, 08:30',
    author: 'Minh Trang',
    category: 'Cẩm nang di chuyển',
    readTime: '4 phút',
    commentsCount: 61
  },
  {
    id: 'cho-dem-hai-san-vung-tau-thien-duong-an-dem',
    title: 'Chợ đêm hải sản Vũng Tàu – Thiên đường ăn uống về đêm tấp nập sau Bãi Sau',
    summary: 'Khu chợ đêm rực rỡ ánh đèn quy tụ hàng chục gian hàng bày bán tôm tích, ghẹ xanh, hàu nướng mỡ hành, ốc hương sốt trứng muối giá cả bình dân.',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
    publishDate: '08/08/2026, 20:15',
    author: 'Hải Đăng',
    category: 'Ẩm thực đêm',
    readTime: '3 phút',
    commentsCount: 43
  }
];

export function createVungTauArticleData(item: VungTauNewsItem): ArticleData {
  return {
    id: item.id,
    title: item.title,
    lead: item.summary,
    publishDate: item.publishDate,
    author: item.author,
    authorRole: 'Phóng viên VnExpress Du Lịch',
    destination: {
      province: { name: 'TP HCM', slug: 'tp-hcm' },
      region: { name: 'Vũng Tàu', slug: 'vung-tau' },
      subCategory: { name: 'Vui chơi', slug: 'vui-choi' }
    },
    tags: ['TP HCM', 'Vũng Tàu', 'Du lịch Vũng Tàu', item.category, 'Phố biển Vũng Tàu'],
    audioReaders: [
      { voice: 'Nữ miền Bắc (Hà Nội)', label: 'Giọng Nữ miền Bắc', duration: item.readTime },
      { voice: 'Nam miền Nam (Sài Gòn)', label: 'Giọng Nam miền Nam', duration: item.readTime }
    ],
    manualRelatedArticles: [],
    contentSections: [
      {
        type: 'paragraph',
        text: `Vũng Tàu từ lâu đã là điểm đến nghỉ dưỡng biển quen thuộc và yêu thích nhất của người dân TP HCM và các tỉnh lân cận nhờ khoảng cách gần, giao thông thuận tiện và cảnh quan thiên nhiên hòa quyện giữa núi non và biển cả.`
      },
      {
        type: 'image',
        image: {
          url: item.image,
          caption: `${item.title}. Ảnh: VnExpress Du Lịch`,
          credit: `Ảnh: ${item.author}`
        }
      },
      {
        type: 'paragraph',
        text: item.summary
      },
      {
        type: 'paragraph',
        text: `Đến với Vũng Tàu, du khách không chỉ được hòa mình vào làn nước mát lành của Bãi Sau, Bãi Trước mà còn có cơ hội thưởng thức những món hải sản tươi rói nức tiếng như bánh khọt tôm tươi, lẩu cá đuối Trương Công Định và bánh bông lan trứng muối Gốc Cột Điện.`
      }
    ],
    autoRecommendations: PRIMARY_ARTICLE_DATA.autoRecommendations,
    comments: [
      {
        id: `cmt-${item.id}-1`,
        author: 'Nguyễn Văn Nam',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80',
        time: 'Vừa xong',
        content: `Bài viết về ${item.title} rất chi tiết và hình ảnh rất đẹp! Vũng Tàu đi cuối tuần bằng tàu cao tốc hay xe máy đều rất tiện.`,
        likes: 12
      }
    ]
  };
}
