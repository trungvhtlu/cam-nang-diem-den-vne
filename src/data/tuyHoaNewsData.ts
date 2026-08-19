import { ArticleData } from '../types';
import { PRIMARY_ARTICLE_DATA } from './articleData';

export interface TuyHoaNewsItem {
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

export const TUY_HOA_NEWS_LIST: TuyHoaNewsItem[] = [
  {
    id: 'thap-nghinh-phong-tuy-hoa-giai-thuong-quoc-te',
    title: 'Tháp Nghinh Phong – Biểu tượng kiến trúc biển Tuy Hòa đoạt giải thưởng cảnh quan châu Á',
    summary: 'Công trình kiến trúc lấy cảm hứng từ danh thắng Gành Đá Đĩa và huyền tích Lạc Long Quân - Âu Cơ trở thành điểm đến thu hút hàng triệu du khách trong và ngoài nước khi tới Tuy Hòa.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    publishDate: '16/08/2026, 09:15',
    author: 'Khánh An',
    category: 'Kiến trúc - Điểm đến',
    readTime: '4 phút',
    commentsCount: 42
  },
  {
    id: 'kham-pha-ganh-da-dia-tuy-hoa-phu-yen',
    title: 'Gành Đá Đĩa – Tuyệt tác địa chất hình tổ ong độc nhất vô nhị bên bờ biển Tuy Hòa',
    summary: 'Hàng chục nghìn cột đá bazan hình lăng trụ màu đen huyền bí xếp chồng khít lên nhau tựa như một tổ ong khổng lồ vươn ra biển xanh ngọc bích.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    publishDate: '15/08/2026, 14:30',
    author: 'Hoàng Nam',
    category: 'Danh thắng',
    readTime: '5 phút',
    commentsCount: 56
  },
  {
    id: 'don-binh-minh-dau-tien-tai-mui-dien-hai-dang-dai-lanh',
    title: 'Đón ánh bình minh đầu tiên trên đất liền tại Mũi Điện – Hải đăng Đại Lãnh',
    summary: 'Khoảnh khắc mặt trời đỏ rực từ từ nhô lên khỏi mặt biển Đông tại điểm cực Đông đất liền mang lại trải nghiệm cảm xúc khó quên cho mọi du khách thức giấc sớm.',
    image: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?auto=format&fit=crop&w=800&q=80',
    publishDate: '14/08/2026, 05:45',
    author: 'Tuấn Minh',
    category: 'Trải nghiệm',
    readTime: '4 phút',
    commentsCount: 68
  },
  {
    id: 'thuong-thuc-mat-ca-ngu-dai-duong-dac-san-tuy-hoa',
    title: 'Thưởng thức mắt cá ngừ đại dương hầm thuốc bắc – Tinh hoa ẩm thực xứ Tuy Hòa',
    summary: 'Món ăn đặc sản độc đáo được hầm kỹ trong hũ sành cùng kỷ tử, táo tàu và ớt xiêm rừng, mang vị béo ngậy bổ dưỡng và hương thơm thảo mộc khó cưỡng.',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    publishDate: '13/08/2026, 11:20',
    author: 'Phương Thảo',
    category: 'Ẩm thực',
    readTime: '3 phút',
    commentsCount: 37
  },
  {
    id: 'bai-xep-xu-hoa-vang-co-xanh-ve-dep-hoang-so',
    title: 'Bãi Xép – Vẻ đẹp thơ mộng phim trường ‘Tôi thấy hoa vàng trên cỏ xanh’',
    summary: 'Bờ biển cát vàng mịn màng uốn lượn ôm lấy rặng xương rồng xanh ngát mọc trên vách đá bazan nhô ra biển, tạo nên khung cảnh lãng mạn như trong truyện cổ tích.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    publishDate: '12/08/2026, 16:10',
    author: 'Đức Huy',
    category: 'Check-in',
    readTime: '4 phút',
    commentsCount: 29
  },
  {
    id: 'thap-nhan-di-tich-kien-truc-cham-pa-ngan-nam',
    title: 'Tháp Nhạn – Ngôi tháp Chăm Pa cổ kính soi bóng dòng sông Ba thơ mộng',
    summary: 'Di tích kiến trúc nghệ thuật quốc gia đặc biệt tọa lạc trên đỉnh núi Nhạn, biểu tượng văn hóa tâm linh trường tồn qua hơn 800 năm lịch sử tại trung tâm Tuy Hòa.',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80',
    publishDate: '11/08/2026, 08:30',
    author: 'Lê Mai',
    category: 'Văn hóa - Lịch sử',
    readTime: '4 phút',
    commentsCount: 31
  },
  {
    id: 'cau-go-ong-cop-cay-cau-go-dai-nhat-viet-nam',
    title: 'Cầu gỗ Ông Cọp – Cây cầu gỗ dài gần 800 mét nối liền đôi bờ sông Bình Bá',
    summary: 'Cây cầu gỗ dài nhất Việt Nam với vẻ đẹp mộc mạc thanh bình, là điểm dừng chân chụp ảnh check-in yêu thích của giới trẻ phượt thủ mỗi buổi chiều tà.',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
    publishDate: '10/08/2026, 17:00',
    author: 'Văn Chung',
    category: 'Check-in',
    readTime: '3 phút',
    commentsCount: 24
  },
  {
    id: 'du-thuyen-vinh-vung-ro-an-hai-san-be-noi',
    title: 'Trải nghiệm du thuyền Vịnh Vũng Rô và thưởng thức hải sản tươi sống trên bè nổi',
    summary: 'Vịnh biển kín gió xanh biếc như ngọc, nơi du khách có thể tự tay chọn tôm hùm, cá bớp, mực nhảy tươi rói vừa vớt lên từ lồng bè nuôi trồng.',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
    publishDate: '09/08/2026, 12:40',
    author: 'Bảo Trâm',
    category: 'Ẩm thực - Trải nghiệm',
    readTime: '5 phút',
    commentsCount: 48
  },
  {
    id: 'mon-ngon-banh-canh-he-tuy-hoa',
    title: 'Bánh canh hẹ Tuy Hòa – Món ăn dân dã ngập tràn sắc xanh thơm nức mũi',
    summary: 'Tô bánh canh chả cá hấp dẫn phủ kín bởi lớp hẹ xắt nhỏ xanh mướt, nước dùng nấu từ cá biển ngọt thanh dịu nhẹ đậm đà vị biển miền Trung.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
    publishDate: '08/08/2026, 07:15',
    author: 'Hương Giang',
    category: 'Ẩm thực',
    readTime: '3 phút',
    commentsCount: 35
  },
  {
    id: 'chua-phuoc-dien-tuong-quan-am-dat-bien',
    title: 'Chiêm bái Chùa Phước Điền – Ngôi chùa nổi tiếng với pho tượng Phật Bà dạt vào từ biển',
    summary: 'Điểm đến tâm linh thanh tịnh thu hút đông đảo phật tử thập phương đến cầu an và ngắm nhìn kiến trúc Phật giáo hòa quyện cảnh sắc thiên nhiên an bình.',
    image: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=800&q=80',
    publishDate: '07/08/2026, 10:00',
    author: 'Tuấn Anh',
    category: 'Tâm linh',
    readTime: '4 phút',
    commentsCount: 53
  },
  {
    id: 'cu-lao-mai-nha-hon-dao-robinson-hoang-so',
    title: 'Cù Lao Mái Nhà – Hòn đảo ‘Robinson’ hoang sơ với làn nước trong vắt đáy',
    summary: 'Hòn đảo chưa bị thương mại hóa cách bờ chỉ 15 phút đi cano, nơi du khách có thể cắm trại qua đêm, lặn ngắm san hô và bắt ốc nhảy ven ghềnh đá.',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    publishDate: '06/08/2026, 15:30',
    author: 'Quốc Bảo',
    category: 'Biển đảo',
    readTime: '4 phút',
    commentsCount: 22
  },
  {
    id: 'vinh-xuan-dai-di-tich-thang-canh-quoc-gia',
    title: 'Vịnh Xuân Đài – Di tích danh lam thắng cảnh quốc gia với hàng chục vũng vịnh tuyệt đẹp',
    summary: 'Một trong những vịnh biển có địa hình bán đảo đẹp nhất miền Trung, nơi hội tụ rừng dừa xanh ngút ngàn, bãi cát trắng và làng chài êm đềm dưới chân sóng.',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
    publishDate: '05/08/2026, 09:20',
    author: 'Minh Trang',
    category: 'Danh thắng',
    readTime: '5 phút',
    commentsCount: 39
  }
];

export function createTuyHoaArticleData(item: TuyHoaNewsItem): ArticleData {
  return {
    id: item.id,
    title: item.title,
    lead: item.summary,
    publishDate: item.publishDate,
    author: item.author,
    authorRole: 'Phóng viên VnExpress Du Lịch',
    destination: {
      province: { name: 'Đăk Lăk', slug: 'dak-lak' },
      region: { name: 'Tuy Hoà', slug: 'tuy-hoa' },
      subCategory: { name: item.category, slug: 'tin-tuc' }
    },
    tags: ['Tuy Hòa', 'Du lịch Tuy Hòa', item.category, 'Phú Yên', 'VnExpress Du Lịch'],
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
          caption: `${item.title} - Cảnh quan và điểm đến nổi bật tại Tuy Hòa.`,
          credit: 'Ảnh: VnExpress Du Lịch'
        }
      },
      {
        type: 'paragraph',
        text: `Tuy Hòa là thành phố biển thanh bình sở hữu đường bờ biển dài trong xanh, những ghềnh đá bazan kỳ vĩ và nền văn hóa ẩm thực đậm đà mến khách. Mỗi điểm đến tại đây đều mang đến cho du khách những khoảnh khắc thư thái và những bức ảnh kỷ niệm tuyệt đẹp.`
      },
      {
        type: 'quote',
        quoteText: `Biển xanh ngắt, cát trắng mịn và hải sản tươi rói với giá cả phải chăng khiến Tuy Hòa luôn là điểm dừng chân ấn tượng trong lòng mọi du khách.`,
        quoteAuthor: 'Chia sẻ của du khách trải nghiệm'
      }
    ],
    autoRecommendations: PRIMARY_ARTICLE_DATA.autoRecommendations,
    comments: [
      {
        id: `cmt-${item.id}-1`,
        author: 'Nguyễn Thanh Tùng',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80',
        time: item.publishDate,
        content: `Tuy Hòa rất đẹp, không khí trong lành và đồ ăn rất tươi ngon. Cảm ơn VnExpress vì bài viết chất lượng!`,
        likes: item.commentsCount
      }
    ]
  };
}
