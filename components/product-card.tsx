import Image from "next/image";
import Link from "next/link";
import type { PrintProduct } from "@/types";
import { formatPrice } from "@/data/catalog";

export function ProductCard({ product }: { product: PrintProduct }) {
  return (
    <article className="overflow-hidden rounded-lg border border-ink/10 bg-white shadow-soft">
      <Link href={`/prints/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] bg-mist">
          <Image src={product.images[0]} alt={product.title} fill className="object-cover transition duration-500 hover:scale-105" />
        </div>
      </Link>
      <div className="space-y-2 p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-gold">{product.category}</p>
        <h3 className="font-display text-2xl font-semibold leading-tight">{product.title}</h3>
        <p className="text-sm text-ink/65">{product.description}</p>
        <div className="flex items-center justify-between pt-2">
          <span className="font-semibold">{formatPrice(product.price)}</span>
          <Link className="rounded-full border border-ink/15 px-4 py-2 text-sm hover:border-gold hover:text-gold" href={`/prints/${product.slug}`}>
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
