import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ctcssumwfhobnrrppttg.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN0Y3NzdW13ZmhvYm5ycnBwdHRnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc3NjA3MzQsImV4cCI6MjEwMzMzNjczNH0.HzF016i0fo_4BKXrQ7tv3gjFafNt8EXk5fWM2oTvlog';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);