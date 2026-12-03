import { lovable } from '@/integrations/lovable';
import { supabase } from '@/integrations/supabase/client';

// Lovable's managed Google sign-in only runs on Lovable-hosted domains (its /~oauth paths are served by Lovable).
const onLovableHost = () => /(^|\.)lovable\.app$|(^|\.)lovableproject\.com$/.test(location.hostname);

export async function signInWithGoogle(): Promise<{ error?: Error | null }> {
  if (onLovableHost()) {
    const r = await lovable.auth.signInWithOAuth('google', { redirect_uri: location.origin });
    return { error: r.error ?? null };
  }
  const { error } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin } });
  return { error };
}
