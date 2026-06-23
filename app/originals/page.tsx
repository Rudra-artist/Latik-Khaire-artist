import { ArtworkCard } from "@/components/artwork-card";
import { originals } from "@/data/catalog";

export default function OriginalsPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <section className="mb-10 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">Original painting orders</p>
        <h1 className="mt-3 font-display text-5xl font-bold">Available Originals</h1>
        <p className="mt-4 text-ink/65">
          Select an available artwork and submit a verified order request. The artist can confirm availability, packing, and shipping through WhatsApp.
        </p>
      </section>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {originals.map((artwork) => <ArtworkCard key={artwork.id} artwork={artwork} />)}
      </div>

      <section id="order" className="mt-14 rounded-lg border border-ink/10 bg-white p-5 shadow-soft sm:p-8">
        <h2 className="font-display text-3xl font-semibold">Original Painting Order Form</h2>
        <form action="/order-confirmation" className="mt-6 grid gap-4 md:grid-cols-2">
          {["Name", "Phone Number", "Email", "Address"].map((label) => (
            <label key={label} className="grid gap-2 text-sm font-medium">
              {label}
              <input required className="rounded-md border border-ink/15 px-4 py-3 outline-none focus:border-gold" name={label.toLowerCase().replaceAll(" ", "-")} />
            </label>
          ))}
          <label className="grid gap-2 text-sm font-medium">
            Painting Selected
            <select required className="rounded-md border border-ink/15 px-4 py-3 outline-none focus:border-gold" name="painting">
              {originals.map((artwork) => <option key={artwork.id}>{artwork.title}</option>)}
            </select>
          </label>
          <label className="grid gap-2 text-sm font-medium md:col-span-2">
            Notes
            <textarea className="min-h-28 rounded-md border border-ink/15 px-4 py-3 outline-none focus:border-gold" name="notes" />
          </label>
          <div className="grid gap-3 md:col-span-2">
            <label className="flex items-start gap-3 text-sm text-ink/70">
              <input required type="checkbox" className="mt-1" />
              I understand this is a genuine order.
            </label>
            <button className="w-full rounded-full bg-ink px-6 py-3 font-medium text-paper hover:bg-gold sm:w-fit">
              Submit Verified Request
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
