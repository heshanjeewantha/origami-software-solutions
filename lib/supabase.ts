import { createClient } from "@supabase/supabase-js";
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Public, read-only data (RLS only exposes published rows).
export const publicDb = createClient(url, key);

// Carries the logged-in admin session via cookies.
export async function serverDb() {
  const store = await cookies();
  return createServerClient(url, key, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list: { name: string; value: string; options: CookieOptions }[]) => {
        try { list.forEach((cookie) => store.set(cookie.name, cookie.value, cookie.options)); } catch {}
      },
    },
  });
}

// Returns an admin-authorised client, or null.
export async function requireAdmin() {
  const db = await serverDb();
  const { data: { user } } = await db.auth.getUser();
  if (!user) return null;
  const { data } = await db.from("profiles").select("role").eq("id", user.id).single();
  return data?.role === "admin" ? db : null;
}
