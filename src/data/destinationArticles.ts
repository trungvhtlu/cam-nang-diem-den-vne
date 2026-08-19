import { ArticleData } from '../types';
import { PRIMARY_ARTICLE_DATA } from './articleData';

export const VUNG_TAU_SPOTS_ARTICLES: Record<string, ArticleData> = {
  // 1. Dinh Độc Lập / Primary Article
  'dinh-doc-lap-sai-gon-di-tich-lich-su-quoc-gia-dac-biet': PRIMARY_ARTICLE_DATA,
  'dinh-doc-lap': PRIMARY_ARTICLE_DATA,

  // 1. Tượng Chúa Kytô Vua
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

  // 2. Hải đăng Vũng Tàu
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

  // 3. Mũi Nghinh Phong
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

  // 4. Bạch Dinh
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
  },

  // 5. Hòn Bà
  'hon-ba-vung-tau': {
    id: 'hon-ba-vung-tau',
    title: 'Đảo Hòn Bà Vũng Tàu - Ngôi miếu cổ và con đường rẽ biển độc nhất vô nhị',
    lead: 'Nằm lẻ loi giữa biển Bãi Sau, đảo Hòn Bà sở hữu ngôi miếu thiêng và con đường đá độc đáo lộ ra giữa lòng đại dương khi thủy triều rút xuống.',
    publishDate: 'Thứ ba, 14/8/2026, 08:30 (GMT+7)',
    author: 'Thanh Hà',
    authorRole: 'Phóng viên VnExpress Du Lịch',
    destination: {
      province: { name: 'TP HCM', slug: 'tp-hcm' },
      region: { name: 'Vũng Tàu', slug: 'vung-tau' },
      subCategory: { name: 'Vui chơi', slug: 'vui-choi' }
    },
    tags: ['TP HCM', 'Vũng Tàu', 'Hòn Bà', 'Con đường rẽ biển', 'Tâm linh biển'],
    audioReaders: [
      { voice: 'Nữ miền Bắc (Hà Nội)', label: 'Giọng Nữ miền Bắc', duration: '3:30' }
    ],
    manualRelatedArticles: [],
    contentSections: [
      {
        type: 'paragraph',
        text: 'Đảo Hòn Bà có diện tích khoảng 5.000 m2, nằm cách bờ biển Bãi Sau chừng 200m. Vào ngày 14, 15 âm lịch hàng tháng khi nước biển rút cạn, một con đường đá lởm chởm hàu bám hiện ra nối liền từ đất liền ra đảo, tạo nên trải nghiệm đi bộ rẽ sóng kỳ thú.'
      },
      {
        type: 'image',
        image: {
          url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
          caption: 'Con đường đá nối liền Bãi Sau ra đảo Hòn Bà lộ rõ trong những ngày triều rút. Ảnh: VnExpress',
          credit: 'Ảnh: VnExpress'
        }
      }
    ],
    autoRecommendations: PRIMARY_ARTICLE_DATA.autoRecommendations,
    comments: []
  },

  // 6. Hồ Mây Park
  'ho-may-park': {
    id: 'ho-may-park',
    title: 'Khu du lịch Hồ Mây Park - Tổ hợp giải trí trên mây với cáp treo ngắm biển',
    lead: 'Tọa lạc trên đỉnh Núi Lớn ở độ cao 250m, Hồ Mây Park là thiên đường giải trí phức hợp quy mô lớn nhất Vũng Tàu với hệ thống cáp treo hiện đại, công viên nước và khu sinh thái trên núi.',
    publishDate: 'Thứ hai, 13/8/2026, 11:00 (GMT+7)',
    author: 'Quốc Bảo',
    authorRole: 'Phóng viên VnExpress Du Lịch',
    destination: {
      province: { name: 'TP HCM', slug: 'tp-hcm' },
      region: { name: 'Vũng Tàu', slug: 'vung-tau' },
      subCategory: { name: 'Vui chơi', slug: 'vui-choi' }
    },
    tags: ['TP HCM', 'Vũng Tàu', 'Hồ Mây Park', 'Cáp treo', 'Vui chơi giải trí'],
    audioReaders: [
      { voice: 'Nam miền Nam (Sài Gòn)', label: 'Giọng Nam miền Nam', duration: '4:00' }
    ],
    manualRelatedArticles: [],
    contentSections: [
      {
        type: 'paragraph',
        text: 'Du khách đến Hồ Mây Park được trải nghiệm tuyến cáp treo vượt biển đưa lên đỉnh Núi Lớn, ngắm toàn cảnh thành phố biển từ trên cao. Khu du lịch có hồ nước nhân tạo trên đỉnh núi, rạp phim 5D, công viên nước và khu cắm trại sinh thái.'
      },
      {
        type: 'image',
        image: {
          url: 'https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=1200&q=80',
          caption: 'Toàn cảnh tổ hợp vui chơi giải trí Hồ Mây Park trên đỉnh Núi Lớn. Ảnh: VnExpress',
          credit: 'Ảnh: VnExpress'
        }
      }
    ],
    autoRecommendations: PRIMARY_ARTICLE_DATA.autoRecommendations,
    comments: []
  },

  // 7. Đồi Con Heo
  'doi-con-heo': {
    id: 'doi-con-heo',
    title: 'Đồi Con Heo Vũng Tàu - Tọa độ ngắm trọn Bãi Sau hoang sơ và lãng mạn',
    lead: 'Vốn là một mỏ khai thác đá cũ nằm tại triền Núi Nhỏ, Đồi Con Heo nay trở thành điểm check-in yêu thích của giới trẻ với dải rào chắn sơn trắng đỏ uốn lượn và view biển ngút ngàn tầm mắt.',
    publishDate: 'Chủ nhật, 12/8/2026, 15:45 (GMT+7)',
    author: 'Ngọc Hân',
    authorRole: 'Phóng viên VnExpress Du Lịch',
    destination: {
      province: { name: 'TP HCM', slug: 'tp-hcm' },
      region: { name: 'Vũng Tàu', slug: 'vung-tau' },
      subCategory: { name: 'Vui chơi', slug: 'vui-choi' }
    },
    tags: ['TP HCM', 'Vũng Tàu', 'Đồi Con Heo', 'Check-in Bãi Sau', 'Hoàng hôn'],
    audioReaders: [
      { voice: 'Nữ miền Bắc (Hà Nội)', label: 'Giọng Nữ miền Bắc', duration: '3:20' }
    ],
    manualRelatedArticles: [],
    contentSections: [
      {
        type: 'paragraph',
        text: 'Vào mùa khô, Đồi Con Heo khoác lên mình vẻ đẹp hoang sơ, cằn cỗi với sỏi đá màu nâu đỏ rất lạ mắt. Đến mùa mưa, cả ngọn đồi xanh mướt cỏ cây, mở ra góc nhìn ôm trọn cung đường cong tuyệt mỹ của Bãi Sau.'
      },
      {
        type: 'image',
        image: {
          url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
          caption: 'Từ Đồi Con Heo phóng tầm mắt bao quát cung đường biển Bãi Sau lộng gió. Ảnh: VnExpress',
          credit: 'Ảnh: VnExpress'
        }
      }
    ],
    autoRecommendations: PRIMARY_ARTICLE_DATA.autoRecommendations,
    comments: []
  },

  // 8. Thích Ca Phật Đài
  'thich-ca-phat-dai': {
    id: 'thich-ca-phat-dai',
    title: 'Thích Ca Phật Đài Vũng Tàu - Quần thể kiến trúc Phật giáo uy nghiêm sườn Núi Lớn',
    lead: 'Quần thể chùa tháp và tượng Phật Thích Ca tọa thiền cao 10,2m ngự trên đài sen bát ngát sườn phía Bắc Núi Lớn, một trong những danh thắng tâm linh thanh tịnh nhất Vũng Tàu.',
    publishDate: 'Thứ bảy, 11/8/2026, 09:00 (GMT+7)',
    author: 'Minh Khang',
    authorRole: 'Phóng viên VnExpress Du Lịch',
    destination: {
      province: { name: 'TP HCM', slug: 'tp-hcm' },
      region: { name: 'Vũng Tàu', slug: 'vung-tau' },
      subCategory: { name: 'Vui chơi', slug: 'vui-choi' }
    },
    tags: ['TP HCM', 'Vũng Tàu', 'Thích Ca Phật Đài', 'Chùa Vũng Tàu', 'Tâm linh'],
    audioReaders: [
      { voice: 'Nam miền Nam (Sài Gòn)', label: 'Giọng Nam miền Nam', duration: '4:15' }
    ],
    manualRelatedArticles: [],
    contentSections: [
      {
        type: 'paragraph',
        text: 'Thích Ca Phật Đài được xây dựng từ năm 1961 đến 1963, rộng 28 hecta. Quần thể tái hiện cuộc đời Đức Phật Thích Ca qua các cụm tượng công phu: Phật Đản sinh, Xuất gia, Thành đạo dưới cội bồ đề và Nhập Niết bàn.'
      },
      {
        type: 'image',
        image: {
          url: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80',
          caption: 'Tượng Phật Thích Ca tọa thiền thanh tịnh giữa rừng cây xanh mát sườn Núi Lớn. Ảnh: VnExpress',
          credit: 'Ảnh: VnExpress'
        }
      }
    ],
    autoRecommendations: PRIMARY_ARTICLE_DATA.autoRecommendations,
    comments: []
  }
};

export const TP_HCM_SPOTS_ARTICLES: Record<string, ArticleData> = {
  'dinh-doc-lap': PRIMARY_ARTICLE_DATA,
  'dinh-doc-lap-sai-gon-di-tich-lich-su-quoc-gia-dac-biet': PRIMARY_ARTICLE_DATA,

  'saigon-waterbus': {
    id: 'saigon-waterbus',
    title: 'Saigon Waterbus - Trải nghiệm buýt đường sông ngắm hoàng hôn Sài Gòn rực rỡ',
    lead: 'Lướt sóng nhẹ êm trên dòng sông Sài Gòn với giá vé chỉ 15.000 đồng, tuyến buýt đường sông Saigon Waterbus mang đến góc nhìn ngoạn mục ngắm trọn các tòa cao ốc chọc trời và cầu Ba Son lộng lẫy.',
    publishDate: 'Thứ ba, 18/8/2026, 15:45 (GMT+7)',
    author: 'Minh Trí - Thanh Nhã',
    authorRole: 'Phóng viên VnExpress Du Lịch',
    destination: {
      province: { name: 'TP HCM', slug: 'tp-hcm' },
      region: { name: 'TP HCM', slug: 'tp-hcm' },
      subCategory: { name: 'Vui chơi', slug: 'vui-choi' }
    },
    tags: ['TP HCM', 'Saigon Waterbus', 'Du lịch sông nước', 'Check-in Sài Gòn', 'Hoàng hôn'],
    audioReaders: [
      { voice: 'Nữ miền Bắc (Hà Nội)', label: 'Giọng Nữ miền Bắc', duration: '3:50' },
      { voice: 'Nam miền Nam (Sài Gòn)', label: 'Giọng Nam miền Nam', duration: '3:45' }
    ],
    manualRelatedArticles: [],
    contentSections: [
      {
        type: 'paragraph',
        text: 'Tuyến buýt sông xuất phát từ bến Bạch Đằng (Quận 1) đi qua các bến Bình An (TP Thủ Đức), Thanh Đa và Linh Đông. Đây là trải nghiệm được du khách quốc tế và giới trẻ yêu thích hàng đầu khi muốn ngắm nhìn một Sài Gòn vừa hiện đại vừa thơ mộng.'
      },
      {
        type: 'image',
        image: {
          url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80',
          caption: 'Tàu buýt sông rẽ sóng trên dòng sông Sài Gòn lúc hoàng hôn buông xuống. Ảnh: VnExpress',
          credit: 'Ảnh: VnExpress'
        }
      },
      {
        type: 'paragraph',
        text: 'Khoang tàu rộng rãi, trang bị máy lạnh mát rượi và khu vực boong tàu ngoài trời thoáng đãng, lý tưởng để săn những bức ảnh hoàng hôn rực rỡ bên Landmark 81.'
      }
    ],
    autoRecommendations: PRIMARY_ARTICLE_DATA.autoRecommendations,
    comments: []
  },

  'landmark-81-skyview': {
    id: 'landmark-81-skyview',
    title: 'Landmark 81 SkyView - Đài quan sát cao nhất Việt Nam ôm trọn thành phố từ tầng mây',
    lead: 'Tọa lạc ở độ cao gần 400m từ tầng 79 đến tầng 81 của tòa tháp cao nhất Việt Nam, Landmark 81 SkyView đem đến trải nghiệm chạm tay vào mây trời và thử thách lòng can đảm với cầu kính SkyTouch.',
    publishDate: 'Thứ hai, 17/8/2026, 11:20 (GMT+7)',
    author: 'Quốc Anh',
    authorRole: 'Phóng viên VnExpress Du Lịch',
    destination: {
      province: { name: 'TP HCM', slug: 'tp-hcm' },
      region: { name: 'TP HCM', slug: 'tp-hcm' },
      subCategory: { name: 'Vui chơi', slug: 'vui-choi' }
    },
    tags: ['TP HCM', 'Landmark 81', 'SkyView', 'Đài quan sát', 'Check-in cao tầng'],
    audioReaders: [
      { voice: 'Nữ miền Bắc (Hà Nội)', label: 'Giọng Nữ miền Bắc', duration: '4:10' }
    ],
    manualRelatedArticles: [],
    contentSections: [
      {
        type: 'paragraph',
        text: 'Landmark 81 SkyView sở hữu hệ thống thang máy siêu tốc với tốc độ 8m/giây, đưa du khách từ mặt đất lên đỉnh tháp trong chưa đầy một phút. Tại đây, kính viễn vọng quang học hiện đại cho phép quan sát chi tiết từng ngóc ngách của thành phố.'
      },
      {
        type: 'image',
        image: {
          url: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
          caption: 'Toàn cảnh TP HCM lung linh ánh đèn nhìn từ đài quan sát Landmark 81 SkyView. Ảnh: VnExpress',
          credit: 'Ảnh: VnExpress'
        }
      }
    ],
    autoRecommendations: PRIMARY_ARTICLE_DATA.autoRecommendations,
    comments: []
  },

  'dia-dao-cu-chi': {
    id: 'dia-dao-cu-chi',
    title: 'Địa đạo Củ Chi - Mê cung ngầm huyền thoại dài 250km kỳ tích của thế giới',
    lead: 'Nằm cách trung tâm TP HCM khoảng 70km, Địa đạo Củ Chi là hệ thống công sự ngầm kỳ vĩ được công nhận là Di tích quốc gia đặc biệt, biểu tượng cho ý chí kiên cường bất khuất.',
    publishDate: 'Chủ nhật, 16/8/2026, 09:30 (GMT+7)',
    author: 'Lê Hoàng',
    authorRole: 'Phóng viên VnExpress Du Lịch',
    destination: {
      province: { name: 'TP HCM', slug: 'tp-hcm' },
      region: { name: 'TP HCM', slug: 'tp-hcm' },
      subCategory: { name: 'Vui chơi', slug: 'vui-choi' }
    },
    tags: ['TP HCM', 'Địa đạo Củ Chi', 'Di tích Lịch sử', 'Kỳ tích quân sự'],
    audioReaders: [
      { voice: 'Nam miền Nam (Sài Gòn)', label: 'Giọng Nam miền Nam', duration: '4:30' }
    ],
    manualRelatedArticles: [],
    contentSections: [
      {
        type: 'paragraph',
        text: 'Hệ thống địa đạo gồm 3 tầng hầm thông nhau với chiều dài hơn 250km, có đầy đủ công trình sinh hoạt: bếp Hoàng Cầm giấu khói, phòng họp chỉ huy, bệnh xá và giếng nước ngầm.'
      },
      {
        type: 'image',
        image: {
          url: 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1200&q=80',
          caption: 'Du khách quốc tế trải nghiệm chui hầm địa đạo Củ Chi. Ảnh: VnExpress',
          credit: 'Ảnh: VnExpress'
        }
      }
    ],
    autoRecommendations: PRIMARY_ARTICLE_DATA.autoRecommendations,
    comments: []
  },

  'buu-dien-trung-tam-va-nha-tho-duc-ba': {
    id: 'buu-dien-trung-tam-va-nha-tho-duc-ba',
    title: 'Bưu điện Trung tâm Sài Gòn & Nhà thờ Đức Bà - Di sản kiến trúc Pháp hơn 130 năm',
    lead: 'Cụm công trình biểu tượng tại Công xã Paris mang phong cách kiến trúc Gothic và Roman cổ điển kết hợp hài hòa với những đường nét trang trí phương Đông độc đáo.',
    publishDate: 'Thứ bảy, 15/8/2026, 08:00 (GMT+7)',
    author: 'Khánh Vy',
    authorRole: 'Phóng viên VnExpress Du Lịch',
    destination: {
      province: { name: 'TP HCM', slug: 'tp-hcm' },
      region: { name: 'TP HCM', slug: 'tp-hcm' },
      subCategory: { name: 'Vui chơi', slug: 'vui-choi' }
    },
    tags: ['TP HCM', 'Bưu điện Trung tâm', 'Nhà thờ Đức Bà', 'Kiến trúc Pháp cổ', 'Di sản Sài Gòn'],
    audioReaders: [
      { voice: 'Nữ miền Bắc (Hà Nội)', label: 'Giọng Nữ miền Bắc', duration: '4:00' }
    ],
    manualRelatedArticles: [],
    contentSections: [
      {
        type: 'paragraph',
        text: 'Được xây dựng từ năm 1886 đến 1891 theo bản thiết kế của kiến trúc sư người Pháp, Bưu điện Trung tâm sở hữu mái vòm cong lớn đặc trưng và hệ thống quầy giao dịch bằng gỗ quý cổ kính.'
      },
      {
        type: 'image',
        image: {
          url: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1200&q=80',
          caption: 'Không gian mái vòm cổ điển tuyệt đẹp bên trong Bưu điện Trung tâm Sài Gòn. Ảnh: VnExpress',
          credit: 'Ảnh: VnExpress'
        }
      }
    ],
    autoRecommendations: PRIMARY_ARTICLE_DATA.autoRecommendations,
    comments: []
  },

  'pho-di-bo-nguyen-hue-ben-bach-dang': {
    id: 'pho-di-bo-nguyen-hue-ben-bach-dang',
    title: 'Phố đi bộ Nguyễn Huệ & Bến Bạch Đằng - Trái tim giải trí và không gian dạo chơi sôi động',
    lead: 'Đại lộ đi bộ dài hơn 670m nối thẳng từ trụ sở UBND TP HCM ra công viên bờ sông Bạch Đằng, nơi diễn ra các lễ hội nghệ thuật âm nhạc đường phố hấp dẫn nhất.',
    publishDate: 'Thứ sáu, 14/8/2026, 19:00 (GMT+7)',
    author: 'Bảo Trâm',
    authorRole: 'Phóng viên VnExpress Du Lịch',
    destination: {
      province: { name: 'TP HCM', slug: 'tp-hcm' },
      region: { name: 'TP HCM', slug: 'tp-hcm' },
      subCategory: { name: 'Vui chơi', slug: 'vui-choi' }
    },
    tags: ['TP HCM', 'Phố đi bộ Nguyễn Huệ', 'Bến Bạch Đằng', 'Vui chơi về đêm', 'Sài Gòn không ngủ'],
    audioReaders: [
      { voice: 'Nam miền Nam (Sài Gòn)', label: 'Giọng Nam miền Nam', duration: '3:45' }
    ],
    manualRelatedArticles: [],
    contentSections: [
      {
        type: 'paragraph',
        text: 'Về đêm, phố đi bộ Nguyễn Huệ ngập tràn ánh đèn lung linh cùng các đài phun nước nghệ thuật. Du khách có thể dạo bộ ra công viên bến Bạch Đằng để đón gió mát từ dòng sông Sài Gòn.'
      },
      {
        type: 'image',
        image: {
          url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80',
          caption: 'Phố đi bộ Nguyễn Huệ rực rỡ ánh đèn về đêm. Ảnh: VnExpress',
          credit: 'Ảnh: VnExpress'
        }
      }
    ],
    autoRecommendations: PRIMARY_ARTICLE_DATA.autoRecommendations,
    comments: []
  },

  'cho-ben-thanh-va-bao-tang-my-thuat': {
    id: 'cho-ben-thanh-va-bao-tang-my-thuat',
    title: 'Chợ Bến Thành & Bảo tàng Mỹ thuật TP HCM - Biểu tượng văn hóa và nghệ thuật Đông Dương',
    lead: 'Ngôi chợ trăm tuổi với tháp đồng hồ 4 mặt huyền thoại cùng tòa biệt thự bảo tàng cổ kính với những ô cửa kính màu và cầu thang xoắn ốc tuyệt tác.',
    publishDate: 'Thứ năm, 13/8/2026, 10:15 (GMT+7)',
    author: 'Đức Huy',
    authorRole: 'Phóng viên VnExpress Du Lịch',
    destination: {
      province: { name: 'TP HCM', slug: 'tp-hcm' },
      region: { name: 'TP HCM', slug: 'tp-hcm' },
      subCategory: { name: 'Vui chơi', slug: 'vui-choi' }
    },
    tags: ['TP HCM', 'Chợ Bến Thành', 'Bảo tàng Mỹ thuật', 'Văn hóa Sài Gòn', 'Check-in nghệ thuật'],
    audioReaders: [
      { voice: 'Nữ miền Bắc (Hà Nội)', label: 'Giọng Nữ miền Bắc', duration: '4:15' }
    ],
    manualRelatedArticles: [],
    contentSections: [
      {
        type: 'paragraph',
        text: 'Chợ Bến Thành là khu chợ biểu tượng sầm uất với hàng trăm gian hàng quà lưu niệm, vải vóc và ẩm thực truyền thống. Cách đó chỉ vài bước chân là Bảo tàng Mỹ thuật TP HCM, kiệt tác kiến trúc giao thoa Đông - Tây tuyệt mỹ.'
      },
      {
        type: 'image',
        image: {
          url: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80',
          caption: 'Kiến trúc cổ kính giao thoa phương Đông và phương Tây tại Bảo tàng Mỹ thuật TP HCM. Ảnh: VnExpress',
          credit: 'Ảnh: VnExpress'
        }
      }
    ],
    autoRecommendations: PRIMARY_ARTICLE_DATA.autoRecommendations,
    comments: []
  },

  // Ẩm thực TP HCM Toplists
  'top-banh-mi-tphcm': {
    id: 'top-banh-mi-tphcm',
    title: 'Top 10 quán bánh mì ngon lâu đời nức tiếng tại TP HCM',
    lead: 'Từ bánh mì pate bơ béo ngậy Huỳnh Hoa, bánh mì chảo Hòa Mã hơn 65 năm, đến bánh mì Bảy Hổ gia truyền từ 1930 với nước sốt thịt đậm đà trứ danh níu chân hàng triệu thực khách.',
    publishDate: 'Thứ hai, 17/8/2026, 08:30 (GMT+7)',
    author: 'Khánh An - Lan Anh',
    authorRole: 'Phóng viên VnExpress Ẩm thực',
    destination: {
      province: { name: 'TP HCM', slug: 'tp-hcm' },
      region: { name: 'TP HCM', slug: 'tp-hcm' },
      subCategory: { name: 'Ẩm thực', slug: 'am-thuc' }
    },
    tags: ['TP HCM', 'Ẩm thực', 'Bánh mì Sài Gòn', 'Bánh mì Huỳnh Hoa', 'Bánh mì Hòa Mã', 'Michelin Selected'],
    audioReaders: [
      { voice: 'Nữ miền Bắc (Hà Nội)', label: 'Giọng Nữ miền Bắc', duration: '4:20' }
    ],
    manualRelatedArticles: [],
    contentSections: [
      {
        type: 'paragraph',
        text: 'Bánh mì Sài Gòn không đơn thuần là món ăn đường phố mà đã trở thành di sản văn hóa ẩm thực vang danh quốc tế. Ổ bánh mì vàng ươm giòn rụm kết hợp cùng lớp pate gan bùi ngậy, bơ tươi thơm lừng, thịt xá xíu, chả lụa và đồ chua giòn ngọt thanh mát.'
      },
      {
        type: 'image',
        image: {
          url: 'https://images.unsplash.com/photo-1626804475297-41608e074eb1?auto=format&fit=crop&w=1200&q=80',
          caption: 'Ổ bánh mì nhân thịt chả ngập tràn đặc trưng tại trung tâm TP HCM. Ảnh: VnExpress',
          credit: 'Ảnh: VnExpress'
        }
      },
      {
        type: 'paragraph',
        text: '1. Bánh mì Huỳnh Hoa (26 Lê Thị Riêng, Quận 1): Được mệnh danh là "bánh mì ô môi" nặng gần nửa ký với 5-6 lớp thịt chả xếp chồng.\n\n2. Bánh mì chảo Hòa Mã (53 Cao Thắng, Quận 3): Phục vụ từ năm 1958 trên những chiếc bàn con vỉa hè quen thuộc.\n\n3. Bánh mì Bảy Hổ (19 Huỳnh Khương Ninh, Quận 1): Gần 95 năm gia truyền với công thức sốt thịt luộc ngấm gia vị độc nhất vô nhị.'
      }
    ],
    autoRecommendations: PRIMARY_ARTICLE_DATA.autoRecommendations,
    comments: []
  },

  'top-pho-tphcm': {
    id: 'top-pho-tphcm',
    title: 'Gợi ý 8 quán phở TP HCM nhiều khách hàng khen ngon',
    lead: 'Tổng hợp các thương hiệu phở trứ danh từ phong cách miền Nam nước dùng béo ngọt ăn kèm tương đen đến phở gốc Bắc thanh trong gia truyền nhiều thập kỷ tại TP HCM.',
    publishDate: 'Thứ ba, 18/8/2026, 09:00 (GMT+7)',
    author: 'Minh Trí',
    authorRole: 'Phóng viên VnExpress Ẩm thực',
    destination: {
      province: { name: 'TP HCM', slug: 'tp-hcm' },
      region: { name: 'TP HCM', slug: 'tp-hcm' },
      subCategory: { name: 'Ẩm thực', slug: 'am-thuc' }
    },
    tags: ['TP HCM', 'Phở Sài Gòn', 'Phở Lệ', 'Phở Hòa', 'Ẩm thực TP HCM'],
    audioReaders: [
      { voice: 'Nam miền Nam (Sài Gòn)', label: 'Giọng Nam miền Nam', duration: '4:10' }
    ],
    manualRelatedArticles: [],
    contentSections: [
      {
        type: 'paragraph',
        text: 'Khác với phở Hà Nội thanh trong, phở tại TP HCM mang phong cách hào sảng với rổ rau thơm ngò gai, húng quế tươi roi rói, chén đầu hành trần béo ngậy và đĩa giá trụng nóng hổi.'
      },
      {
        type: 'image',
        image: {
          url: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=1200&q=80',
          caption: 'Tô phở bò tái nạm bốc khói ngát hương thảo quả và hồi quế. Ảnh: VnExpress',
          credit: 'Ảnh: VnExpress'
        }
      }
    ],
    autoRecommendations: PRIMARY_ARTICLE_DATA.autoRecommendations,
    comments: []
  },

  'top-com-tam-tphcm': {
    id: 'top-com-tam-tphcm',
    title: 'Top 8 quán cơm tấm sườn nướng mỡ hành nức tiếng Sài Gòn',
    lead: 'Món ăn "quốc hồn quốc túy" đất phương Nam với hạt tấm thơm dẻo, miếng sườn cốt lết ướp than hồng đẫm vị, chả trứng bùi béo và mỡ hành tóp mỡ giòn rụm.',
    publishDate: 'Thứ tư, 19/8/2026, 07:30 (GMT+7)',
    author: 'Bảo Trâm',
    authorRole: 'Phóng viên VnExpress Ẩm thực',
    destination: {
      province: { name: 'TP HCM', slug: 'tp-hcm' },
      region: { name: 'TP HCM', slug: 'tp-hcm' },
      subCategory: { name: 'Ẩm thực', slug: 'am-thuc' }
    },
    tags: ['TP HCM', 'Cơm tấm Ba Ghiền', 'Sườn nướng', 'Michelin Bib Gourmand'],
    audioReaders: [
      { voice: 'Nữ miền Bắc (Hà Nội)', label: 'Giọng Nữ miền Bắc', duration: '4:05' }
    ],
    manualRelatedArticles: [],
    contentSections: [
      {
        type: 'paragraph',
        text: 'Cơm tấm Ba Ghiền (84 Đặng Văn Ngữ, Phú Nhuận) vinh dự nhận giải Michelin Bib Gourmand với miếng sườn khổng lồ che kín đĩa cơm, thơm nức mũi than hoa.'
      },
      {
        type: 'image',
        image: {
          url: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=80',
          caption: 'Đĩa cơm tấm sườn bì chả mỡ hành trứ danh tại Sài Gòn. Ảnh: VnExpress',
          credit: 'Ảnh: VnExpress'
        }
      }
    ],
    autoRecommendations: PRIMARY_ARTICLE_DATA.autoRecommendations,
    comments: []
  }
};

export const VUNG_TAU_FAMOUS_DESTINATIONS_8 = [
  {
    id: 'tuong-chua-kito-vua',
    title: 'Tượng Chúa Kytô Vua',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
    summary: 'Tượng Chúa lớn nhất châu Á trên đỉnh Núi Nhỏ, ngắm trọn 360 độ vịnh biển và toàn cảnh thành phố.',
    tag: 'Biểu tượng Núi Nhỏ',
    location: 'Đỉnh Núi Nhỏ, TP Vũng Tàu',
    readTime: '5 phút đọc',
    commentsCount: 53
  },
  {
    id: 'hai-dang-vung-tau',
    title: 'Hải đăng Vũng Tàu',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    summary: 'Tháp hải đăng cổ kính 160 năm tuổi rợp bóng hoa giấy, điểm ngắm hoàng hôn biển lãng mạn bậc nhất.',
    tag: 'Di tích 160 năm',
    location: 'Đỉnh Núi Nhỏ, Phường 2',
    readTime: '4 phút đọc',
    commentsCount: 68
  },
  {
    id: 'mui-nghinh-phong',
    title: 'Mũi Nghinh Phong & Cổng Trời',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    summary: 'Mũi đất vươn mình đón gió bốn mùa với chiếc Cổng Trời mở ra khung cảnh sóng vỗ đại dương ngút ngàn.',
    tag: 'Check-in Cổng Trời',
    location: 'Đường Hạ Long, Phường 2',
    readTime: '4 phút đọc',
    commentsCount: 47
  },
  {
    id: 'bach-dinh',
    title: 'Bạch Dinh (Villa Blanche)',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80',
    summary: 'Tòa dinh thự kiến trúc tân cổ điển Pháp 120 năm tuổi giữa vườn hoa sứ cổ thụ nhìn ra vịnh Bãi Trước.',
    tag: 'Kiến trúc Pháp cổ',
    location: 'Số 4 Trần Phú, Phường 1',
    readTime: '4 phút đọc',
    commentsCount: 38
  },
  {
    id: 'hon-ba-vung-tau',
    title: 'Đảo Hòn Bà',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    summary: 'Hòn đảo nhỏ linh thiêng với con đường đá độc đáo rẽ sóng biển nối đất liền khi thủy triều rút cạn.',
    tag: 'Con đường rẽ biển',
    location: 'Bờ biển Bãi Sau, Phường 2',
    readTime: '4 phút đọc',
    commentsCount: 29
  },
  {
    id: 'ho-may-park',
    title: 'Khu du lịch Hồ Mây Park',
    image: 'https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=800&q=80',
    summary: 'Tổ hợp vui chơi giải trí trên đỉnh Núi Lớn với tuyến cáp treo vượt biển, công viên nước và khu sinh thái.',
    tag: 'Cáp treo & Giải trí',
    location: 'Đỉnh Núi Lớn, Phường 1',
    readTime: '5 phút đọc',
    commentsCount: 42
  },
  {
    id: 'doi-con-heo',
    title: 'Đồi Con Heo',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    summary: 'Ngọn đồi đá hoang sơ nhìn bao quát đường cong Bãi Sau, điểm ngắm bình minh và hoàng hôn được giới trẻ săn đón.',
    tag: 'View trọn Bãi Sau',
    location: 'Hẻm 222 Phan Chu Trinh, Phường 2',
    readTime: '3 phút đọc',
    commentsCount: 35
  },
  {
    id: 'thich-ca-phat-dai',
    title: 'Thích Ca Phật Đài',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80',
    summary: 'Quần thể chùa tháp và tượng Phật Thích Ca uy nghiêm thanh tịnh trải dài trên sườn Núi Lớn xanh mát.',
    tag: 'Di tích Phật giáo',
    location: 'Số 608 Trần Phú, Phường 5',
    readTime: '4 phút đọc',
    commentsCount: 31
  }
];

export const VUNG_TAU_SUB_DESTINATIONS_LIST = VUNG_TAU_FAMOUS_DESTINATIONS_8;

// Alias for backward compatibility
export const TUY_HOA_SPOTS_ARTICLES = VUNG_TAU_SPOTS_ARTICLES;
export const TUY_HOA_SUB_DESTINATIONS_LIST = VUNG_TAU_SUB_DESTINATIONS_LIST;
