import { ProductCard } from "@/components/product-card";
import { prints } from "@/data/catalog";

const categories = ["Canvas Prints", "Framed Prints", "Poster Prints", "Limited Edition Prints"];

export default function PrintsPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <section className="mb-8 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">Painting prints</p>
        <h1 className="mt-3 font-display text-5xl font-bold">Fine Art Print Shop</h1>
        <p className="mt-4 text-ink/65">
          Choose canvas, framed, poster, and limited edition prints with size and frame options.
        </p>
      </section>
      <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
        {categories.map((category) => (
          <a key={category} href={`#${category}`} className="shrink-0 rounded-full border border-ink/15 bg-white px-4 py-2 text-sm">
            {category}
          </a>
        ))}
      </div>
      {categories.map((category) => (
        <section id={category} key={category} className="mb-12">
          <h2 className="mb-5 font-display text-3xl font-semibold">{category}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {prints.filter((product) => product.category === category).map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </section>
      ))}
    </main>
  );
}
