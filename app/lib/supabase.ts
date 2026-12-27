import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let browserClient: SupabaseClient | undefined;

function getPublicSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (
    !url ||
    !key ||
    key.startsWith("sb_secret_") ||
    key === "your-supabase-publishable-or-legacy-anon-key"
  ) {
    return null;
  }

  return { url, key };
}

export function getSupabaseBrowserClient() {
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (key?.startsWith("sb_secret_")) {
    throw new Error(
      "The Supabase secret key in .env is not a public key. In Supabase Dashboard > Project Settings > API Keys, copy the Publishable key (sb_publishable_...) or legacy anon key into NEXT_PUBLIC_SUPABASE_ANON_KEY, then restart the app.",
    );
  }

  const config = getPublicSupabaseConfig();
  if (!config) {
    throw new Error(
      "Supabase is not configured. Copy the Publishable key (sb_publishable_...) or legacy anon key from Supabase Dashboard > Project Settings > API Keys into NEXT_PUBLIC_SUPABASE_ANON_KEY in .env, then restart the app.",
    );
  }

  browserClient ??= createClient(config.url, config.key);
  return browserClient;
}

export function getSupabaseServerClient() {
  const config = getPublicSupabaseConfig();
  return config
    ? createClient(config.url, config.key, {
        global: {
          fetch: (input, init) =>
            fetch(input, { ...init, cache: "no-store" }),
        },
      })
    : null;
}

export function hasSupabaseConfig() {
  return getPublicSupabaseConfig() !== null;
}
