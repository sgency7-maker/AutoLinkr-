
import { createClient } from '@supabase/supabase-js';
import { Database } from '../types';

const supabaseUrl = 'https://zsbxdbxhrxgvfrxjatxz.supabase.co';
const supabaseAnonKey = 'sb_publishable_NKXBluOFE3gXWuiV4x3DtQ_1nQdfoli';

export const isSupabaseConfigured =
  supabaseUrl &&
  supabaseAnonKey &&
  !supabaseUrl.includes('<your-project-id>') &&
  !supabaseAnonKey.includes('<your-anon-key>');

// Create a Supabase client.
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);
