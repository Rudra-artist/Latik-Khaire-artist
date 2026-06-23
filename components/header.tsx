import Link from "next/link";
import { Brush, LayoutDashboard, ShoppingBag } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3" aria-label="Latik Khaire home">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-paper">
            <Brush size={18} />
          </span>
          <span>
            <span className="block font-display text-xl font-bold leading-none">Latik Khaire</span>
            <span className="block text-xs uppercase tracking-[0.24em] text-ink/55">Fine Artist</span>
          </span>
        </Link>
        <nav className="flex items-center gap-2 text-sm">
          <Link className="hidden px-3 py-2 text-ink/70 hover:text-ink sm:inline-flex" href="/originals">
            Originals
          </Link>
          <Link className="hidden px-3 py-2 text-ink/70 hover:text-ink sm:inline-flex" href="/prints">
            Prints
          </Link>
          <Link className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-white" href="/cart" aria-label="Cart">
            <ShoppingBag size={18} />
          </Link>
          <Link className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-white" href="/admin" aria-label="Admin dashboard">
            <LayoutDashboard size={18} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
