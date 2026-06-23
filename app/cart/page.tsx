import { CartView } from "@/components/cart-view";

export default function CartPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="mb-8 font-display text-5xl font-bold">Shopping Cart</h1>
      <CartView />
    </main>
  );
}
