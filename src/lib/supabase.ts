import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL = 'https://hvamjgtbbzjldupsocrw.supabase.co';
export const SUPABASE_ANON_KEY =
  'sb_publishable_tpipnyV9bvzJ8zWqcnGE1g_Vjob4qvM';
export const PRODUCT_STORAGE_BUCKET = 'bon-etat-products';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
