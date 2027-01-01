import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/20">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-[2fr_1fr_1fr] sm:px-12">
        <div className="min-w-0">
          <Link href="/" className="text-2xl">Lumnus Consulting</Link>
          <a href="mailto:contact@lumnusconsulting.net" className="mt-3 block break-all text-slate-300 hover:underline">
            contact@lumnusconsulting.net
          </a>
          <p className="mt-5 text-sm text-slate-400">© {new Date().getFullYear()} Lumnus Consulting</p>
        </div>
        <nav aria-label="Client resources" className="grid content-start gap-3">
          <Link href="/services">Services</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/insights">Insights</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <nav aria-label="Community" className="grid content-start gap-3">
          <Link href="/about">About</Link>
          <Link href="/recruitment">Join the team</Link>
          <Link href="/sponsor">Sponsor</Link>
          <div className="flex flex-wrap gap-3 text-slate-300">
            <a href="https://www.linkedin.com/company/lumnus/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href="https://www.instagram.com/lumnusconsulting/" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
            <a href="https://www.facebook.com/LumnusConsulting/" target="_blank" rel="noopener noreferrer">Facebook ↗</a>
          </div>
        </nav>
      </div>
    </footer>
  );
}
