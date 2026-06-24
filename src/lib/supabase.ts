import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

export type Database = {
  public: {
    Tables: {
      products: {
        Row: {
          id: string;
          name: string;
          slug: string;
          category_id: string | null;
          description: string | null;
          short_description: string | null;
          price: number;
          original_price: number;
          discount: number;
          affiliate_url: string | null;
          image: string | null;
          gallery: string[];
          pros: string[];
          cons: string[];
          rating: number;
          review_count: number;
          featured: boolean;
          trending: boolean;
          published: boolean;
          seo_title: string | null;
          seo_description: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["products"]["Row"], "id" | "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["products"]["Insert"]>;
      };
      categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          icon: string | null;
          description: string | null;
          color: string;
          product_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["categories"]["Row"], "id" | "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["categories"]["Insert"]>;
      };
      newsletter_subscribers: {
        Row: {
          id: string;
          email: string;
          name: string | null;
          subscribed_at: string;
          active: boolean;
          source: string | null;
        };
        Insert: { email: string; name?: string; source?: string };
        Update: Partial<Database["public"]["Tables"]["newsletter_subscribers"]["Insert"]>;
      };
      affiliate_clicks: {
        Row: {
          id: string;
          product_id: string | null;
          product_name: string | null;
          affiliate_url: string | null;
          country: string | null;
          device: string | null;
          referrer: string | null;
          utm_source: string | null;
          clicked_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["affiliate_clicks"]["Row"], "id" | "clicked_at">;
        Update: never;
      };
    };
  };
};
