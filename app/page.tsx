import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { ArtworkCard } from "@/components/artwork-card";
import { ProductCard } from "@/components/product-card";
import { originals, prints } from "@/data/catalog";

export default function Home() {
  return (
    <main>
      <section className="mx-auto grid min-h-[calc(100vh-68px)] max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.02fr_0.98fr]">
        <div className="motion-rise space-y-7">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold">Official artist website</p>
          <div className="space-y-4">
            <h1 className="font-display text-5xl font-bold leading-[0.94] sm:text-7xl lg:text-8xl">Latik Khaire</h1>
            <p className="max-w-xl text-lg leading-8 text-ink/68">
              Original paintings and collectible fine art prints presented through a verified ordering platform for genuine collectors.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/originals" className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 font-medium text-paper hover:bg-gold">
              Order Original <ArrowRight size={18} />
            </Link>
            <Link href="/prints" className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white px-6 py-3 font-medium hover:border-gold hover:text-gold">
              Shop Prints
            </Link>
          </div>
          <div className="grid gap-3 text-sm text-ink/65 sm:grid-cols-2">
            <span className="inline-flex items-center gap-2"><ShieldCheck size={17} /> Verified phone orders</span>
            <span className="inline-flex items-center gap-2"><Sparkles size={17} /> Premium gallery presentation</span>
          </div>
        </div>
        <div className="relative motion-rise">
          <div className="absolute -left-4 top-12 h-28 w-28 rounded-full bg-gold/20 blur-2xl" />
          <div className="grid grid-cols-2 gap-4">
            <div className="relative mt-16 aspect-[4/5] overflow-hidden rounded-lg shadow-soft">
              <Image src="/artworks/golden-ganesh.svg" alt="Golden Ganesh artwork" fill priority className="object-cover" />
            </div>
            <div className="space-y-4">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg shadow-soft">
                <Image src="/artworks/monsoon-memory.svg" alt="Monsoon Memory artwork" fill priority className="object-cover" />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-soft">
                <Image src="/artworks/detail-clay.svg" alt="Artwork detail" fill className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-white/70">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-3">
          {["Original Painting Orders", "Painting Prints", "Verified Checkout"].map((item) => (
            <div key={item}>
              <h2 className="font-display text-2xl font-semibold">{item}</h2>
              <p className="mt-2 text-sm leading-6 text-ink/62">
                A clear order path that reduces fake inquiries, repetitive questions, and missed details.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold">Featured originals</p>
            <h2 className="mt-2 font-display text-4xl font-semibold">Available Paintings</h2>
          </div>
          <Link href="/originals" className="hidden text-sm font-medium text-ink/65 hover:text-gold sm:block">View all</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {originals.map((artwork) => <ArtworkCard key={artwork.id} artwork={artwork} />)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold">Fine art prints</p>
            <h2 className="mt-2 font-display text-4xl font-semibold">Collector Shop</h2>
          </div>
          <Link href="/prints" className="hidden text-sm font-medium text-ink/65 hover:text-gold sm:block">Shop all</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {prints.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
    </main>
  );
}
