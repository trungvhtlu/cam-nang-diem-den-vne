import { ArticleData } from '../types';
import { PRIMARY_ARTICLE_DATA } from './articleData';

export interface TpHcmNewsItem {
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

export const TP_HCM_NEWS_LIST: TpHcmNewsItem[] = [
  {
    id: 'dinh-doc-lap-sai-gon-di-tich-lich-su-quoc-gia-dac-biet',
    title: 'Dinh Độc Lập – Di tích lịch sử quốc gia đặc biệt giữa trái tim thành phố mang tên Bác',
    summary: 'Công trình kiến trúc độc đáo kết hợp hài hòa giữa triết lý phương Đông và nghệ thuật hiện đại, chứng nhân cho những thời khắc lịch sử trọng đại của dân tộc.',
    image: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=800&q=80',
    publishDate: '19/08/2026, 08:30',
    author: 'Tuấn Anh',
    category: 'Di tích - Điểm đến',
    readTime: '5 phút',
    commentsCount: 64
  },
  {
    id: 'saigon-waterbus-du-thuyen-ngam-song-sai-gon',
    title: 'Saigon Waterbus & Du thuyền ngắm hoàng hôn sông Sài Gòn – Trải nghiệm đắt khách',
    summary: 'Lộ trình buýt đường sông từ bến Bạch Đằng qua Landmark 81 và bán đảo Thanh Đa mang đến góc nhìn mới lạ về một TP HCM hoa lệ, hiện đại soi bóng xuống dòng sông.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    publishDate: '18/08/2026, 15:45',
    author: 'Minh Trí',
    category: 'Trải nghiệm',
    readTime: '4 phút',
    commentsCount: 58
  },
  {
    id: 'kham-pha-pho-di-bo-nguyen-hue-bui-vien-ve-dem',
    title: 'Khám phá nhịp sống không ngủ tại Phố đi bộ Nguyễn Huệ & Bùi Viện về đêm',
    summary: 'Không khí sôi động với các màn trình diễn nghệ thuật đường phố, quán cà phê chung cư cổ kính, quán bar nhạc sống và thiên đường ăn vặt rộn rã xuyên đêm.',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
    publishDate: '17/08/2026, 19:20',
    author: 'Khánh Vy',
    category: 'Vui chơi đêm',
    readTime: '4 phút',
    commentsCount: 72
  },
  {
    id: 'top-nha-hang-michelin-tp-hcm-tinh-hoa-am-thuc',
    title: 'Danh sách các nhà hàng Michelin tại TP HCM: Tinh hoa giao thoa ẩm thực Đông Tây',
    summary: 'Từ quán ăn đường phố thân thuộc được vinh danh Michelin Bib Gourmand đến những nhà hàng fine dining đạt sao Michelin danh giá giữa lòng Sài Gòn.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
    publishDate: '16/08/2026, 11:30',
    author: 'Hoàng Long',
    category: 'Ẩm thực cao cấp',
    readTime: '5 phút',
    commentsCount: 95
  },
  {
    id: 'cho-ben-thanh-bieu-tuong-thuong-mai-110-nam',
    title: 'Chợ Bến Thành – Biểu tượng thương mại 110 năm tuổi với tháp đồng hồ 4 mặt',
    summary: 'Khu chợ sầm uất bậc nhất Sài Gòn quy tụ hàng nghìn gian hàng từ vải vóc, đồ lưu niệm thủ công mỹ nghệ đến khu ẩm thực nức tiếng đủ món ngon 3 miền.',
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80',
    publishDate: '15/08/2026, 10:15',
    author: 'Đức Hải',
    category: 'Biểu tượng',
    readTime: '4 phút',
    commentsCount: 48
  },
  {
    id: 'dia-dao-cu-chi-ky-tich-trong-long-dat',
    title: 'Địa đạo Củ Chi – Kỳ tích trong lòng đất thu hút hàng triệu du khách quốc tế',
    summary: 'Hệ thống công sự ngầm dài hơn 250km với các tầng hầm, bệnh xá, phòng học, bếp Hoàng Cầm minh chứng cho lòng quả cảm và trí tuệ kiên cường của nhân dân Việt Nam.',
    image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=800&q=80',
    publishDate: '14/08/2026, 14:00',
    author: 'Ngọc Mai',
    category: 'Di tích lịch sử',
    readTime: '5 phút',
    commentsCount: 83
  },
  {
    id: 'landmark-81-skyview-ngam-toan-canh-sai-gon',
    title: 'Landmark 81 SkyView – Ngắm nhìn toàn cảnh TP HCM từ đài quan sát cao nhất Việt Nam',
    summary: 'Trải nghiệm bước chân trên cầu kính SkyTouch ở độ cao gần 400m và thưởng thức ly cocktail ngắm ánh hoàng hôn bao trùm đại đô thị sôi động.',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
    publishDate: '13/08/2026, 17:30',
    author: 'Văn Phong',
    category: 'Check-in hiện đại',
    readTime: '3 phút',
    commentsCount: 52
  },
  {
    id: 'bao-tang-chung-tich-chien-tranh-tp-hcm',
    title: 'Bảo tàng Chứng tích Chiến tranh – Bảo tàng được du khách thế giới đánh giá cao nhất Việt Nam',
    summary: 'Nơi lưu giữ những hiện vật, tư liệu và hình ảnh chân thực về lịch sử hào hùng cùng khát vọng hòa bình bất diệt của dân tộc.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    publishDate: '12/08/2026, 09:00',
    author: 'Bảo Trâm',
    category: 'Văn hóa - Lịch sử',
    readTime: '4 phút',
    commentsCount: 67
  },
  {
    id: 'buu-dien-trung-tam-nha-tho-duc-ba-sai-gon',
    title: 'Bưu điện Trung tâm & Nhà thờ Đức Bà – Tuyệt tác kiến trúc Gothic giữa trung tâm Quận 1',
    summary: 'Cụm công trình di sản hơn 130 năm tuổi với mái vòm cong cổ điển bằng kính và gạch đỏ Marseille nguyên bản là điểm dừng chân chụp ảnh kinh điển tại Sài Gòn.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    publishDate: '11/08/2026, 16:15',
    author: 'Quốc Đạt',
    category: 'Kiến trúc di sản',
    readTime: '4 phút',
    commentsCount: 45
  },
  {
    id: 'com-tam-sai-gon-mon-ngon-quoc-hon-quoc-tuy',
    title: 'Cơm tấm Sài Gòn – Món ngon quốc hồn quốc túy từ hạt gạo gãy làm say lòng thực khách',
    summary: 'Đĩa cơm tấm sườn nướng mỡ hành thơm phức, chả trứng bùi bùi, bì heo dai giòn chan ngập nước mắm tỏi ớt chua ngọt đặc sánh.',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
    publishDate: '10/08/2026, 11:45',
    author: 'Thu Thảo',
    category: 'Ẩm thực',
    readTime: '3 phút',
    commentsCount: 78
  },
  {
    id: 'quan-cafe-chung-cu-ton-that-dam-nguyen-hue',
    title: 'Văn hóa cà phê chung cư cũ Sài Gòn: Nốt trầm vintage giữa lòng đô thị phồn hoa',
    summary: 'Chung cư 42 Nguyễn Huệ, 14 Tôn Thất Đạm, 26 Lý Tự Trọng – những điểm đến mang đậm chất hoài niệm với các quán cà phê decor mộc mạc và studio nghệ thuật.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
    publishDate: '09/08/2026, 14:30',
    author: 'Hà My',
    category: 'Phong cách sống',
    readTime: '4 phút',
    commentsCount: 53
  },
  {
    id: 'pho-am-thuc-vinh-khanh-quan-4-thien-duong-oc',
    title: 'Phố ẩm thực Vĩnh Khánh Quận 4 – Thiên đường ốc và hải sản vỉa hè bốc lửa',
    summary: 'Cung đường dài gần 1km rực rỡ ánh đèn với hàng chục quán ốc hương hoàng kim, ốc móng tay xào rau muống, sò điệp nướng trứng cút đông nghịt khách.',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    publishDate: '08/08/2026, 21:00',
    author: 'Đức Huy',
    category: 'Ẩm thực đường phố',
    readTime: '3 phút',
    commentsCount: 61
  }
];

export function createTpHcmArticleData(item: TpHcmNewsItem): ArticleData {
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
    tags: ['TP HCM', 'Sài Gòn', 'Du lịch TP HCM', item.category, 'Đô thị phương Nam'],
    audioReaders: [
      { voice: 'Nữ miền Bắc (Hà Nội)', label: 'Giọng Nữ miền Bắc', duration: item.readTime },
      { voice: 'Nam miền Nam (Sài Gòn)', label: 'Giọng Nam miền Nam', duration: item.readTime }
    ],
    manualRelatedArticles: [],
    contentSections: [
      {
        type: 'paragraph',
        text: `Thành phố Hồ Chí Minh (Sài Gòn) là trung tâm kinh tế, văn hóa và du lịch lớn nhất cả nước, nơi giao thoa tuyệt vời giữa bề dày lịch sử hơn 300 năm với nhịp sống đô thị hiện đại, năng động và cởi mở bậc nhất Việt Nam.`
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
        text: `Du khách đến TP HCM có thể dễ dàng trải nghiệm từ các di tích lịch sử nổi tiếng như Dinh Độc Lập, Địa đạo Củ Chi đến những trải nghiệm thời thượng như Saigon Waterbus trên sông Sài Gòn hay thưởng thức văn hóa ẩm thực phong phú khắp các con hẻm và nhà hàng đạt chuẩn Michelin.`
      }
    ],
    autoRecommendations: PRIMARY_ARTICLE_DATA.autoRecommendations,
    comments: [
      {
        id: `cmt-${item.id}-1`,
        author: 'Trần Minh Hoàng',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80',
        time: 'Vừa xong',
        content: `TP HCM luôn có sức hút đặc biệt với nhịp sống trẻ trung và ẩm thực vô cùng phong phú. Bài viết ${item.title} rất hay!`,
        likes: 18
      }
    ]
  };
}
