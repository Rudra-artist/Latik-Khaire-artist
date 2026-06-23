import Image from "next/image";
import Link from "next/link";
import type { Artwork } from "@/types";
import { formatPrice } from "@/data/catalog";

export function ArtworkCard({ artwork }: { artwork: Artwork }) {
  return (
    <article className="art-frame overflow-hidden rounded-lg bg-white shadow-soft">
      <div className="relative aspect-[4/5] overflow-hidden bg-mist">
        <Image src={artwork.image} alt={artwork.title} fill className="object-cover transition duration-500 hover:scale-105" />
      </div>
      <div className="space-y-4 p-4">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-2xl font-semibold">{artwork.title}</h3>
            <span className="rounded-full border border-ink/10 px-3 py-1 text-xs">{artwork.availability}</span>
          </div>
          <p className="mt-1 text-sm text-ink/65">{artwork.size} / {artwork.medium}</p>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-semibold">{formatPrice(artwork.price)}</span>
          <Link
            href={`/originals?selected=${artwork.id}#order`}
            className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper transition hover:bg-gold"
          >
            Order Now
          </Link>
        </div>
      </div>
    </article>
  );
}
