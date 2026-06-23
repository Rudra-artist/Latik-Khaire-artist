import Image from "next/image";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/add-to-cart";
import { formatPrice, prints } from "@/data/catalog";

export function generateStaticParams() {
  return prints.map((product) => ({ slug: product.slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = prints.find((item) => item.slug === slug);
  if (!product) notFound();

  return (
    <main className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.08fr_0.92fr]">
      <section className="grid gap-4 sm:grid-cols-2">
        {product.images.map((image, index) => (
          <div key={image} className="relative aspect-[4/5] overflow-hidden rounded-lg border border-ink/10 bg-mist shadow-soft">
            <Image src={image} alt={`${product.title} view ${index + 1}`} fill className="object-cover" priority={index === 0} />
          </div>
        ))}
      </section>
      <section className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">{product.category}</p>
          <h1 className="mt-3 font-display text-5xl font-bold">{product.title}</h1>
          <p className="mt-4 text-lg font-semibold">{formatPrice(product.price)}</p>
          <p className="mt-4 leading-7 text-ink/65">{product.description}</p>
        </div>
        <AddToCart product={product} />
      </section>
    </main>
  );
}
