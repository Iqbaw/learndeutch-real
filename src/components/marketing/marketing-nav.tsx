import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Logo } from "@/components/ui/logo";

const links = [
  { label: "Metode", href: "#method" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Bukti belajar", href: "#stats" },
  { label: "FAQ", href: "#faq" },
];

export function MarketingNav() {
  return (
    <header className="lp-nav">
      <div className="lp-nav-bar">
        <Link href="/" className="lp-nav-brand" aria-label="Deutsch 30, halaman utama">
          <Logo className="h-9 w-9" />
          <span>Deutsch 30</span>
        </Link>
        <nav className="lp-nav-links" aria-label="Navigasi halaman">
          {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
        <div className="lp-nav-actions">
          <ThemeToggle className="border-0 bg-transparent" />
          <Link href="/dashboard" className="lp-nav-login">Masuk</Link>
          <Link href="/onboarding" className="lp-btn lp-btn-sm">Mulai <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
      <span className="lp-progress" aria-hidden="true" />
    </header>
  );
}
