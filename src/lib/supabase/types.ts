export interface Database {
  public: {
    Tables: {
      reviews: {
        Row: {
          id: string;
          place_id: string;
          user_id: string;
          rating: number;
          content: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          place_id: string;
          user_id: string;
          rating: number;
          content: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          place_id?: string;
          user_id?: string;
          rating?: number;
          content?: string;
          created_at?: string;
        };
      };
      itineraries: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          traveler_type: string;
          duration: number;
          days: string; // JSON string
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          traveler_type: string;
          duration: number;
          days: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          traveler_type?: string;
          duration?: number;
          days?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}
