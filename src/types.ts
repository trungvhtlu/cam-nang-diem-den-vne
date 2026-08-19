export interface MenuItem {
  id: string;
  label: string;
  href: string;
  isActive?: boolean;
  badge?: string;
}

export interface DestinationHierarchy {
  province: {
    name: string;
    slug: string;
  };
  region: {
    name: string;
    slug: string;
  };
  subCategory: {
    name: string;
    slug: string;
  };
}

export interface ArticleImage {
  url: string;
  caption: string;
  credit?: string;
}

export interface RelatedManualArticle {
  id: string;
  title: string;
  url: string;
  thumbnail?: string;
  publishTime: string;
}

export interface TravelHandbook {
  id: string;
  title: string;
  subtitle: string;
  destinationName: string;
  destinationType: 'region' | 'province';
  coverImage: string;
  summary: string;
  topics: {
    label: string;
    iconName: string;
    url: string;
  }[];
  readTime: string;
  url: string;
}

export interface RecommendedArticle {
  id: string;
  title: string;
  thumbnail: string;
  publishTime: string;
  category: string;
  commentsCount: number;
  url: string;
  destinationTag: string;
}

export interface CommentItem {
  id: string;
  author: string;
  avatar?: string;
  time: string;
  content: string;
  likes: number;
  isLiked?: boolean;
  replies?: {
    id: string;
    author: string;
    time: string;
    content: string;
    likes: number;
  }[];
}

export interface SubDestinationItem {
  id: string;
  title: string;
  image: string;
  hasCameraIcon?: boolean;
  commentsCount?: number;
  url?: string;
}

export interface ArticleData {
  id: string;
  title: string;
  lead: string;
  publishDate: string;
  author: string;
  authorRole: string;
  destination: DestinationHierarchy;
  tags: string[];
  audioReaders: {
    voice: string;
    label: string;
    duration: string;
  }[];
  contentSections: {
    type: 'paragraph' | 'image' | 'quote' | 'infobox' | 'subdestinations-widget';
    text?: string;
    image?: ArticleImage;
    quoteText?: string;
    quoteAuthor?: string;
    infoboxTitle?: string;
    infoboxItems?: string[];
    subdestinationsWidget?: {
      title?: string;
      items: SubDestinationItem[];
    };
  }[];
  manualRelatedArticles: RelatedManualArticle[];
  autoRecommendations: {
    handbookRegion?: TravelHandbook;   // Cẩm nang du lịch cấp khu vực/quận huyện (VD: Tuy Hoà)
    handbookProvince: TravelHandbook;  // Cẩm nang du lịch Đăk Lăk
    nearbyHandbook?: TravelHandbook;   // Cẩm nang du lịch địa điểm lân cận nổi bật (VD: Quy Nhơn / Nha Trang)
    regionArticles: RecommendedArticle[];    // Tin bài đáng chú ý của Tuy Hoà hoặc Các địa điểm du lịch Đắk Lắk
    provinceArticles: RecommendedArticle[];  // Tin bài đáng chú ý của Đăk Lăk
    nearbyArticles?: RecommendedArticle[];   // Tin bài du lịch địa điểm lân cận
  };
  comments: CommentItem[];
}

export interface DestinationPreset {
  id: string;
  label: string;
  hierarchy: DestinationHierarchy;
  articleTitle: string;
}
