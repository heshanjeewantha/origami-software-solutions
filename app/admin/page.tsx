import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/supabase";

const refresh = () => ["/admin"].forEach((p) => revalidatePath(p));

async function createProject(fd: FormData) {
  "use server";
  const db = await requireAdmin();
  if (!db) redirect("/admin/login");
  const title = String(fd.get("title"));
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  let cover_url: string | null = null;
  const file = fd.get("cover") as File;
  if (file?.size) {
    const path = `${slug}-${Date.now()}.${file.name.split(".").pop()}`;
    await db.storage.from("project-images").upload(path, file);
    cover_url = db.storage.from("project-images").getPublicUrl(path).data.publicUrl;
  }
  await db.from("projects").insert({
    title, slug, cover_url,
    summary: fd.get("summary"), description: fd.get("description"),
    tags: String(fd.get("tags") || "").split(",").map((t) => t.trim()).filter(Boolean),
    client: fd.get("client") || null, live_url: fd.get("live_url") || null,
    featured: fd.get("featured") === "on",
  });
  refresh();
}

async function remove(fd: FormData) {
  "use server";
  const db = await requireAdmin();
  if (!db) redirect("/admin/login");
  await db.from("projects").delete().eq("id", String(fd.get("id")));
  refresh();
}

export default async function Admin() {
  const db = await requireAdmin();
  if (!db) redirect("/admin/login");
  const { data: projects } = await db.from("projects").select("id,title,slug,featured,published").order("created_at", { ascending: false });
  const input = "w-full rounded-lg border border-slate-300 px-3 py-2";
  return (
    <main className="mx-auto grid max-w-5xl gap-12 px-6 py-12 md:grid-cols-2">
      <section>
        <h1 className="font-display text-2xl font-bold text-navy">Add project</h1>
        <form action={createProject} className="mt-6 space-y-3">
          <input name="title" placeholder="Project title" required className={input} />
          <input name="client" placeholder="Client" className={input} />
          <input name="summary" placeholder="One-line summary" className={input} />
          <textarea name="description" placeholder="Description" rows={4} className={input} />
          <input name="tags" placeholder="Tags, comma separated (Next.js, Ecommerce)" className={input} />
          <input name="live_url" placeholder="Live site URL" className={input} />
          <input name="cover" type="file" accept="image/*" className={input} />
          <label className="flex items-center gap-2 text-sm"><input name="featured" type="checkbox" /> Show on home page</label>
          <button className="rounded-lg bg-royal px-5 py-2 font-semibold text-white hover:bg-bright">Save project</button>
        </form>
      </section>
      <section>
        <h2 className="font-display text-2xl font-bold text-navy">Projects</h2>
        <ul className="mt-6 divide-y divide-slate-200">
          {projects?.length ? projects.map((p) => (
            <li key={p.id} className="flex items-center justify-between py-3">
              <span>{p.title}{p.featured && <span className="ml-2 rounded-full bg-ice px-2 py-0.5 text-xs text-royal">featured</span>}</span>
              <form action={remove}><input type="hidden" name="id" value={p.id} /><button className="text-sm text-red-600 hover:underline">Delete</button></form>
            </li>
          )) : <li className="py-3 text-slate-500">No projects yet. Add your first one.</li>}
        </ul>
      </section>
    </main>
  );
}
