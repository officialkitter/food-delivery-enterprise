import Constants from 'expo-constants';
import { createClient } from '@supabase/supabase-js';

const extraConfig = Constants.expoConfig?.extra || {};
const envFromConfig = {
  SUPABASE_URL: extraConfig.SUPABASE_URL,
  SUPABASE_ANON_KEY: extraConfig.SUPABASE_ANON_KEY,
};

const SUPABASE_URL = envFromConfig.SUPABASE_URL || 'https://crehonyafynjmwxzpdwf.supabase.co';
const SUPABASE_ANON_KEY = envFromConfig.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNyZWhvbnlhZnluam13eHpwZHdmIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3ODg4NjgyOSwiZXhwIjoyMDk0NDYyODI5fQ.PsdumGMT3mxkRBNcHf2zrA9cP3S7lJzjrY0pd7vDZ7s';

if (!envFromConfig.SUPABASE_URL || !envFromConfig.SUPABASE_ANON_KEY) {
  console.warn(
    '[supabaseClient] SUPABASE_URL or SUPABASE_ANON_KEY is not defined. Using fallback values for local development only.'
  );
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
