import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://uaglmrqtukramijjlreg.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVhZ2xtcnF0dWtyYW1pampscmVnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQwMjczMzMsImV4cCI6MjA3OTYwMzMzM30.DI2w5X95GPa9A3TsqAtL0z5d3TMPY2eM3Jxa_mK3JPQ';

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase URL and Anon Key must be provided.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);