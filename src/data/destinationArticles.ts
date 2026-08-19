import { ArticleData } from '../types';
import { PRIMARY_ARTICLE_DATA } from './articleData';

export const VUNG_TAU_SPOTS_ARTICLES: Record<string, ArticleData> = {
  // 1. Dinh Độc Lập / Primary Article
  'dinh-doc-lap-sai-gon-di-tich-lich-su-quoc-gia-dac-biet': PRIMARY_ARTICLE_DATA,
  'dinh-doc-lap': PRIMARY_ARTICLE_DATA,

  // 2. Tượng Chúa Kytô Vua
  'tuong-chua-kito-vua': {
    id: 'tuong-chua-kito-vua',
    title: 'Tượng Chúa Kytô Vua Vũng Tàu - Tượng Chúa lớn nhất châu Á trên đỉnh Núi Nhỏ',
    lead: 'Sừng sững trên độ cao 170m so với mực nước biển, Tượng Chúa Kytô Vua với chiều cao 32m và sải tay dài 18,3m là kiệt tác kiến trúc tôn giáo biểu tượng đón gió biển bao la của thành phố Vũng Tàu.',
    publishDate: 'Chủ nhật, 19/8/2026, 09:15 (GMT+7)',
    author: 'Khánh An - Hoàng Nam',
    authorRole: 'Phóng viên VnExpress Du Lịch',
    destination: {
      province: { name: 'TP HCM', slug: 'tp-hcm' },
      region: { name: 'Vũng Tàu', slug: 'vung-tau' },
      subCategory: { name: 'Vui chơi', slug: 'vui-choi' }
    },
    tags: ['TP HCM', 'Vũng Tàu', 'Tượng Chúa Kytô Vua', 'Biểu tượng Vũng Tàu', 'Vui chơi Vũng Tàu'],
    audioReaders: [
      { voice: 'Nữ miền Bắc (Hà Nội)', label: 'Giọng Nữ miền Bắc', duration: '3:45' },
      { voice: 'Nam miền Nam (Sài Gòn)', label: 'Giọng Nam miền Nam', duration: '3:40' }
    ],
    manualRelatedArticles: [
      {
        id: 'related-tc-1',
        title: 'Kinh nghiệm chinh phục 811 bậc thang ngắm trọn vẹn vịnh biển Vũng Tàu từ tay Chúa Kytô',
        url: '#',
        publishTime: '18/8/2026'
      }
    ],
    contentSections: [
      {
        type: 'paragraph',
        text: 'Nằm trên đỉnh Núi Nhỏ (núi Tao Phùng), Tượng Chúa Kytô Vua được khởi công xây dựng từ năm 1974 và hoàn thành năm 1994. Năm 2012, công trình được xác lập kỷ lục là "Tượng Chúa Giêsu lớn nhất khu vực châu Á".'
      },
      {
        type: 'image',
        image: {
          url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
          caption: 'Tượng Chúa Kytô Vua sừng sững uy nghi trước biển Đông rộng lớn trên đỉnh Núi Nhỏ. Ảnh: VnExpress Du Lịch',
          credit: 'Ảnh: VnExpress Du Lịch'
        }
      },
      {
        type: 'paragraph',
        text: 'Để lên tới đỉnh tượng, du khách sẽ vượt qua 811 bậc thang rợp bóng cây xanh và hoa sứ thơm ngát. Bên trong thân tượng là cầu thang xoắn ốc gồm 133 bậc dẫn thẳng lên hai bờ vai tượng Chúa, nơi du khách có thể phóng tầm mắt bao quát toàn cảnh biển Vũng Tàu tuyệt mỹ.'
      }
    ],
    autoRecommendations: PRIMARY_ARTICLE_DATA.autoRecommendations,
    comments: [
      {
        id: 'cmt-tc-1',
        author: 'Trần Văn Mạnh',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80',
        time: '19/8/2026, 10:20',
        content: 'Đứng trên vai tượng Chúa nhìn ra biển cả lộng gió bao la thực sự là trải nghiệm tuyệt vời khó quên!',
        likes: 34
      }
    ]
  },

  // 3. Hải đăng Vũng Tàu
  'hai-dang-vung-tau': {
    id: 'hai-dang-vung-tau',
    title: 'Ngọn Hải đăng Vũng Tàu - Ngọn hải đăng cổ kính 160 năm tuổi trên đỉnh Núi Nhỏ',
    lead: 'Được người Pháp xây dựng từ năm 1862, ngọn hải đăng trắng tinh khôi là ngọn hải đăng cổ nhất Việt Nam, điểm dừng chân ngắm hoàng hôn buông xuống biển Đông đẹp ngỡ ngàng.',
    publishDate: 'Thứ sáu, 17/8/2026, 14:00 (GMT+7)',
    author: 'Minh Đức - Lê Vy',
    authorRole: 'Phóng viên VnExpress Du Lịch',
    destination: {
      province: { name: 'TP HCM', slug: 'tp-hcm' },
      region: { name: 'Vũng Tàu', slug: 'vung-tau' },
      subCategory: { name: 'Vui chơi', slug: 'vui-choi' }
    },
    tags: ['TP HCM', 'Vũng Tàu', 'Hải đăng Vũng Tàu', 'Check-in Vũng Tàu', 'Hoàng hôn Vũng Tàu'],
    audioReaders: [
      { voice: 'Nữ miền Bắc (Hà Nội)', label: 'Giọng Nữ miền Bắc', duration: '4:30' }
    ],
    manualRelatedArticles: [],
    contentSections: [
      {
        type: 'paragraph',
        text: 'Nằm ở độ cao 149 m so với mực nước biển trên đỉnh Núi Nhỏ, ngọn hải đăng Vũng Tàu có hình tháp tròn cao 18 m, được sơn màu trắng trang nhã. Cung đường uốn lượn dẫn lên hải đăng rợp bóng hoa giấy và hoa sứ tuyệt đẹp.'
      },
      {
        type: 'image',
        image: {
          url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
          caption: 'Tháp hải đăng cổ kính vươn mình trong ánh nắng rực rỡ bên sườn Núi Nhỏ. Ảnh: VnExpress',
          credit: 'Ảnh: VnExpress'
        }
      }
    ],
    autoRecommendations: PRIMARY_ARTICLE_DATA.autoRecommendations,
    comments: []
  },

  // 4. Mũi Nghinh Phong
  'mui-nghinh-phong': {
    id: 'mui-nghinh-phong',
    title: 'Mũi Nghinh Phong - Chiếc Cổng Trời huyền thoại đón gió bốn mùa bên bờ biển',
    lead: 'Với thế tựa lưng vào núi trước mặt là đại dương bao la, Mũi Nghinh Phong nổi tiếng với chiếc Cổng Trời rêu phong mở ra góc nhìn ngút ngàn sóng vỗ đẹp như tranh vẽ.',
    publishDate: 'Thứ năm, 16/8/2026, 16:30 (GMT+7)',
    author: 'Thuỳ Dương',
    authorRole: 'Phóng viên VnExpress Du Lịch',
    destination: {
      province: { name: 'TP HCM', slug: 'tp-hcm' },
      region: { name: 'Vũng Tàu', slug: 'vung-tau' },
      subCategory: { name: 'Vui chơi', slug: 'vui-choi' }
    },
    tags: ['TP HCM', 'Vũng Tàu', 'Mũi Nghinh Phong', 'Cổng Trời Vũng Tàu', 'Check-in biển'],
    audioReaders: [
      { voice: 'Nữ miền Bắc (Hà Nội)', label: 'Giọng Nữ miền Bắc', duration: '3:50' }
    ],
    manualRelatedArticles: [],
    contentSections: [
      {
        type: 'paragraph',
        text: 'Mũi Nghinh Phong là mũi đất vươn dài ra biển phía nam bán đảo Vũng Tàu. Nơi đây đón gió biển lộng mát quanh năm, nằm giữa hai bãi biển xinh đẹp là Bãi Vọng Nguyệt và Bãi Hương Phong.'
      },
      {
        type: 'image',
        image: {
          url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
          caption: 'Cổng Trời tại Mũi Nghinh Phong mở ra khung cảnh biển trời mênh mông bất tận. Ảnh: VnExpress',
          credit: 'Ảnh: VnExpress'
        }
      }
    ],
    autoRecommendations: PRIMARY_ARTICLE_DATA.autoRecommendations,
    comments: []
  },

  // 5. Bạch Dinh
  'bach-dinh': {
    id: 'bach-dinh',
    title: 'Bạch Dinh (Villa Blanche) - Tòa dinh thự Pháp cổ 120 năm tuổi soi bóng bãi Trước',
    lead: 'Tòa dinh thự sơn trắng mang phong cách tân cổ điển châu Âu nằm ẩn mình giữa rừng hoa sứ cổ thụ sườn Núi Lớn, nơi lưu giữ nhiều hiện vật lịch sử và gốm sứ cổ quý giá.',
    publishDate: 'Thứ tư, 15/8/2026, 07:00 (GMT+7)',
    author: 'Văn Chung',
    authorRole: 'Phóng viên VnExpress Du Lịch',
    destination: {
      province: { name: 'TP HCM', slug: 'tp-hcm' },
      region: { name: 'Vũng Tàu', slug: 'vung-tau' },
      subCategory: { name: 'Vui chơi', slug: 'vui-choi' }
    },
    tags: ['TP HCM', 'Vũng Tàu', 'Bạch Dinh', 'Kiến trúc Pháp cổ', 'Di tích lịch sử'],
    audioReaders: [
      { voice: 'Nam miền Nam (Sài Gòn)', label: 'Giọng Nam miền Nam', duration: '4:10' }
    ],
    manualRelatedArticles: [],
    contentSections: [
      {
        type: 'paragraph',
        text: 'Bạch Dinh được xây dựng từ năm 1898 đến 1902 làm nơi nghỉ mát của Toàn quyền Đông Dương Paul Doumer và vua Thành Thái. Dinh thự gồm 3 tầng mang phong cách kiến trúc thế kỷ XIX của Pháp.'
      },
      {
        type: 'image',
        image: {
          url: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80',
          caption: 'Khuôn viên Bạch Dinh thanh bình giữa rặng hoa sứ cổ thụ nhìn ra vịnh Bãi Trước. Ảnh: VnExpress',
          credit: 'Ảnh: VnExpress'
        }
      }
    ],
    autoRecommendations: PRIMARY_ARTICLE_DATA.autoRecommendations,
    comments: []
  }
};

export const VUNG_TAU_SUB_DESTINATIONS_LIST = [
  {
    id: 'tuong-chua-kito-vua',
    title: 'Tượng Chúa Kytô Vua - Biểu tượng đỉnh cao Núi Nhỏ',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
    summary: 'Tượng Chúa lớn nhất châu Á trên đỉnh Núi Nhỏ, điểm ngắm 360 độ biển xanh và thành phố tuyệt đẹp.',
    tag: 'Biểu tượng Vũng Tàu',
    location: 'Đỉnh Núi Nhỏ, TP Vũng Tàu',
    readTime: '4 phút đọc',
    commentsCount: 53
  },
  {
    id: 'hai-dang-vung-tau',
    title: 'Ngọn Hải đăng Vũng Tàu - Ngọn hải đăng cổ 160 năm tuổi',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    summary: 'Tháp hải đăng trắng tinh khôi cổ kính nhất Việt Nam, điểm dừng chân ngắm hoàng hôn biển lãng mạn.',
    tag: 'Di tích Quốc gia',
    location: 'Đỉnh Núi Nhỏ, Phường 2',
    readTime: '5 phút đọc',
    commentsCount: 68
  },
  {
    id: 'mui-nghinh-phong',
    title: 'Mũi Nghinh Phong & Cổng Trời - Đón gió bốn mùa',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    summary: 'Mũi đất tựa núi hướng biển lộng gió với chiếc Cổng Trời huyền thoại mở ra khung cảnh sóng vỗ mênh mông.',
    tag: 'Check-in Biển',
    location: 'Đường Hạ Long, Phường 2',
    readTime: '4 phút đọc',
    commentsCount: 47
  },
  {
    id: 'bach-dinh',
    title: 'Bạch Dinh (Villa Blanche) - Biệt thự Pháp cổ 120 năm tuổi',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80',
    summary: 'Tòa dinh thự sơn trắng thanh lịch giữa rừng hoa sứ cổ thụ sườn Núi Lớn nhìn thẳng ra vịnh Bãi Trước.',
    tag: 'Di sản Văn hóa',
    location: 'Số 4 Trần Phú, Phường 1',
    readTime: '5 phút đọc',
    commentsCount: 38
  }
];

// Alias for backward compatibility
export const TUY_HOA_SPOTS_ARTICLES = VUNG_TAU_SPOTS_ARTICLES;
export const TUY_HOA_SUB_DESTINATIONS_LIST = VUNG_TAU_SUB_DESTINATIONS_LIST;
