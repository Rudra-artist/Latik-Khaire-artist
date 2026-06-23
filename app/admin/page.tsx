import { Download, PackageCheck, Palette, ShoppingBag } from "lucide-react";
import { originals, prints } from "@/data/catalog";

const orders = [
  { id: "ORD-1001", customer: "Aarav Patil", type: "Print", status: "Verified", total: "INR 5,499" },
  { id: "ORD-1002", customer: "Meera Shah", type: "Original", status: "Review", total: "INR 42,000" }
];

export default function AdminPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <section className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">Artist dashboard</p>
          <h1 className="mt-3 font-display text-5xl font-bold">Admin Panel</h1>
        </div>
        <button className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 font-medium text-paper hover:bg-gold">
          <Download size={18} /> Export Orders
        </button>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <Stat icon={<Palette size={20} />} label="Paintings" value={originals.length.toString()} />
        <Stat icon={<ShoppingBag size={20} />} label="Print Products" value={prints.length.toString()} />
        <Stat icon={<PackageCheck size={20} />} label="Incoming Orders" value={orders.length.toString()} />
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
          <h2 className="font-display text-3xl font-semibold">Manage Products</h2>
          <form className="mt-5 grid gap-3">
            <input className="rounded-md border border-ink/15 px-4 py-3" placeholder="Artwork or product title" />
            <input className="rounded-md border border-ink/15 px-4 py-3" placeholder="Price" />
            <select className="rounded-md border border-ink/15 px-4 py-3">
              <option>Original Painting</option>
              <option>Canvas Print</option>
              <option>Framed Print</option>
              <option>Poster Print</option>
              <option>Limited Edition Print</option>
            </select>
            <button className="rounded-full bg-ink px-5 py-3 font-medium text-paper hover:bg-gold">Add Product</button>
          </form>
        </div>

        <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
          <h2 className="font-display text-3xl font-semibold">Incoming Orders</h2>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="text-ink/55">
                <tr>
                  <th className="py-3">Order</th>
                  <th>Customer</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-t border-ink/10">
                    <td className="py-3 font-medium">{order.id}</td>
                    <td>{order.customer}</td>
                    <td>{order.type}</td>
                    <td>{order.status}</td>
                    <td>{order.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mt-8 rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
        <h2 className="font-display text-3xl font-semibold">Original Inventory</h2>
        <div className="mt-5 grid gap-3">
          {originals.map((artwork) => (
            <div key={artwork.id} className="flex flex-col justify-between gap-3 rounded-md bg-mist p-4 sm:flex-row sm:items-center">
              <span className="font-medium">{artwork.title}</span>
              <span className="text-sm text-ink/60">{artwork.availability}</span>
              <button className="rounded-full border border-ink/15 px-4 py-2 text-sm">Mark as Sold</button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-mist">{icon}</span>
        <span className="font-display text-4xl font-bold">{value}</span>
      </div>
      <p className="mt-3 text-sm uppercase tracking-[0.18em] text-ink/55">{label}</p>
    </div>
  );
}
