
export interface UserProfile {
  id: string;
  role: 'business' | 'agency';
  name: string;
  email: string;
  country: string;
  created_at: string;
}

export interface Gig {
  id: string;
  agency_id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  created_at: string;
  users?: UserProfile; // For joining user data
}

export interface Need {
  id: string;
  business_id: string;
  title: string;
  description: string;
  budget: number;
  created_at: string;
}

export interface Message {
  id: string;
  sender_id: string;
  receiver_id: string;
  message: string;
  created_at: string;
  sender?: UserProfile;
}


// This part is for Supabase client to have type safety.
// You can generate this automatically using `supabase gen types typescript > types.ts`
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          role: 'business' | 'agency';
          name: string;
          email: string;
          country: string;
          created_at: string;
        };
        Insert: {
          id: string;
          role: 'business' | 'agency';
          name: string;
          email: string;
          country: string;
        };
        Update: {
          role?: 'business' | 'agency';
          name?: string;
          email?: string;
          country?: string;
        };
      };
      gigs: {
        Row: Gig;
        Insert: Omit<Gig, 'id' | 'created_at'>;
        Update: Partial<Omit<Gig, 'id' | 'created_at' | 'agency_id'>>;
      };
      needs: {
        Row: Need;
        Insert: Omit<Need, 'id' | 'created_at'>;
        Update: Partial<Omit<Need, 'id' | 'created_at' | 'business_id'>>;
      };
      messages: {
        Row: Message;
        Insert: Omit<Message, 'id' | 'created_at'>;
        Update: {};
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}
