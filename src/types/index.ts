export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  category_slug: string;
  tags: string[];
  description: string;
  short_description: string;
  price: number;
  original_price: number;
  discount: number;
  affiliate_url: string;
  image: string;
  gallery: string[];
  pros: string[];
  cons: string[];
  rating: number;
  review_count: number;
  featured: boolean;
  trending: boolean;
  published: boolean;
  seo_title?: string;
  seo_description?: string;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
  product_count: number;
  color: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image: string;
  author: Author;
  category: string;
  tags: string[];
  read_time: number;
  published: boolean;
  featured: boolean;
  seo_title?: string;
  seo_description?: string;
  created_at: string;
  updated_at: string;
}

export interface Author {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  role: string;
}

export interface Deal {
  id: string;
  product: Product;
  deal_type: "flash" | "today" | "limited" | "trending";
  expires_at: string;
  extra_discount?: number;
  badge_text: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  subscribed_at: string;
  active: boolean;
}

export interface AffiliateClick {
  id: string;
  product_id: string;
  product_name: string;
  affiliate_url: string;
  country?: string;
  device?: string;
  referrer?: string;
  utm_source?: string;
  utm_campaign?: string;
  clicked_at: string;
}

export interface Review {
  id: string;
  product_id: string;
  user_name: string;
  user_avatar?: string;
  rating: number;
  title: string;
  body: string;
  verified: boolean;
  helpful_count: number;
  created_at: string;
}

export interface SiteStats {
  products_reviewed: number;
  deals_published: number;
  money_saved: number;
  subscribers: number;
  affiliate_clicks: number;
}

export type SortOption = "popular" | "newest" | "discount" | "rating" | "price-low" | "price-high";
export type FilterOption = "all" | "featured" | "trending" | "deals";
