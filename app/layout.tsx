import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { Inter, Sora } from "next/font/google";
import { ArrowUpRight, MessageCircle, ShieldCheck } from "lucide-react";
import { WHATSAPP, SITE_URL } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });
const title = "Origami Software Solutions | Websites & Digital Products That Perform";
const description = "Origami Software Solutions is a Sri Lankan web development company building high-performing websites, ecommerce platforms and custom software.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | Origami Software Solutions" },
  description,
  keywords: ["web development company Sri Lanka", "software development Sri Lanka", "web design Sri Lanka", "ecommerce website Sri Lanka", "Next.js development", "Laravel development"],
  openGraph: { type: "website", siteName: "Origami Software Solutions", url: "/", title, description, locale: "en_LK" },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

const jsonLd = { "@context": "https://schema.org", "@graph": [
  { "@type": "ProfessionalService", "@id": `${SITE_URL}/#organization`, name: "Origami Software Solutions", url: SITE_URL, telephone: "+94703662962", description, areaServed: "LK", address: { "@type": "PostalAddress", addressCountry: "LK" }, knowsAbout: ["Web development", "Web design", "Ecommerce development", "Custom software development"] },
  { "@type": "WebSite", url: SITE_URL, name: "Origami Software Solutions" },
] };

function Logo() {
  return <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
    <rect width="36" height="36" rx="11" fill="#2563eb" />
    <path d="M18 6 7 17.2H18V6Z" fill="#fff" />
    <path d="M7 17.2 18 29V17.2H7Z" fill="#fff" opacity=".78" />
    <path d="m18 6 11 11.2L18 29V6Z" fill="#bdeeff" opacity=".72" />
  </svg>;
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${inter.variable} ${sora.variable}`}><body className="font-sans">
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy/95 text-white backdrop-blur-xl">
      <nav aria-label="Primary navigation" className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:gap-5 sm:px-6 sm:py-3.5">
        <Link href="/" className="flex min-w-0 items-center gap-2.5" aria-label="Origami Software Solutions home"><span className="shrink-0"><Logo /></span><span className="flex min-w-0 flex-col font-display text-base font-semibold leading-tight tracking-[-.035em] sm:block sm:text-lg">Origami <span className="truncate text-xs font-normal text-sky sm:text-lg">Software Solutions</span></span></Link>
        <div className="hidden items-center gap-7 text-sm font-medium text-slate-200 md:flex"><Link href="/#services" className="transition hover:text-sky">Services</Link><Link href="/#approach" className="transition hover:text-sky">Why us</Link><Link href="/#process" className="transition hover:text-sky">Process</Link><Link href="/#faq" className="transition hover:text-sky">FAQ</Link></div>
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3.5 py-2 text-sm font-semibold sm:gap-2 sm:px-4 sm:py-2.5 text-navy transition hover:bg-sky"><span className="hidden sm:inline">Start a project</span><span className="sm:hidden">Let&apos;s talk</span><ArrowUpRight size={16} /></a>
      </nav>
    </header>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    {children}
    <footer className="mt-4 bg-navy text-slate-300"><div className="mx-auto grid max-w-7xl gap-10 px-5 pb-24 pt-14 sm:px-6 sm:py-14 md:grid-cols-[1fr_auto] md:items-end"><div><Link href="/" className="flex items-center gap-2.5 text-white"><Logo /><span className="font-display text-lg font-semibold tracking-[-.035em]">Origami <span className="font-normal text-sky">Software Solutions</span></span></Link><p className="mt-5 max-w-sm leading-7 text-slate-400">Strategic design and reliable technology for businesses building their next chapter.</p><p className="mt-6 text-sm text-slate-500">&copy; Origami Software Solutions. All rights reserved.</p></div><div className="flex flex-col gap-3 text-sm md:items-end"><a href="tel:+94703662962" className="font-medium text-white transition hover:text-sky">+94 70 366 2962</a><a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-sky"><ShieldCheck size={16} /> Talk to our team on WhatsApp</a></div></div></footer>
    <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Chat with Origami Software Solutions on WhatsApp" className="whatsapp-fab fixed bottom-4 right-4 z-50 grid h-12 w-12 sm:bottom-5 sm:right-5 sm:h-14 sm:w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-950/30 transition hover:scale-105 hover:bg-[#1fbd59]"><MessageCircle size={25} /></a>
  </body></html>;
}
