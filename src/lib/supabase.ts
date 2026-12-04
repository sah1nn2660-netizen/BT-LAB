import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const SUPABASE_URL = 'https://ocrxxlfccyqmuucbbbur.supabase.co';
export const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9jcnh4bGZjY3lxbXV1Y2JiYnVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3NjEyNzAsImV4cCI6MjExMTMzNzI3MH0.SbxBxouwTFSSxAeteHpIQ-4qZHhSfaCTbaRoC7gK26g';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
