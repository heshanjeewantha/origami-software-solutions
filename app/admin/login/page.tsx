import { redirect } from "next/navigation";
import { serverDb } from "@/lib/supabase";

async function signIn(fd: FormData) {
  "use server";
  const db = await serverDb();
  const { error } = await db.auth.signInWithPassword({ email: String(fd.get("email")), password: String(fd.get("password")) });
  if (error) redirect("/admin/login?error=1");
  redirect("/admin");
}

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const input = "w-full rounded-lg border border-slate-300 px-3 py-2";
  return (
    <main className="mx-auto max-w-sm px-6 py-24">
      <h1 className="font-display text-2xl font-bold text-navy">Admin login</h1>
      {error && <p className="mt-2 text-sm text-red-600">Wrong email or password. Check both and try again.</p>}
      <form action={signIn} className="mt-6 space-y-3">
        <input name="email" type="email" placeholder="Email" required className={input} />
        <input name="password" type="password" placeholder="Password" required className={input} />
        <button className="w-full rounded-lg bg-royal py-2 font-semibold text-white hover:bg-bright">Sign in</button>
      </form>
    </main>
  );
}
