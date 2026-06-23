"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Trash2 } from "lucide-react";
import type { CartItem } from "@/types";

const key = "latik-cart";

export function CartView() {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    setItems(JSON.parse(window.localStorage.getItem(key) || "[]"));
  }, []);

  function persist(next: CartItem[]) {
    setItems(next);
    window.localStorage.setItem(key, JSON.stringify(next));
  }

  const total = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);

  if (!items.length) {
    return (
      <div className="rounded-lg border border-ink/10 bg-white p-8 text-center shadow-soft">
        <h1 className="font-display text-4xl font-semibold">Your Cart Is Empty</h1>
        <p className="mt-3 text-ink/62">Add a print product to begin a verified order.</p>
        <Link className="mt-6 inline-flex rounded-full bg-ink px-6 py-3 font-medium text-paper hover:bg-gold" href="/prints">
          Shop Prints
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <section className="space-y-4">
        {items.map((item, index) => (
          <article key={`${item.productId}-${item.size}-${item.frame}`} className="grid grid-cols-[96px_1fr] gap-4 rounded-lg border border-ink/10 bg-white p-3 shadow-soft sm:grid-cols-[128px_1fr_auto]">
            <div className="relative aspect-square overflow-hidden rounded-md bg-mist">
              <Image src={item.image} alt={item.title} fill className="object-cover" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold">{item.title}</h2>
              <p className="text-sm text-ink/62">{item.size} / {item.frame}</p>
              <p className="mt-2 font-medium">INR {(item.price * item.quantity).toLocaleString("en-IN")}</p>
              <label className="mt-3 flex w-32 items-center gap-2 text-sm">
                Qty
                <input
                  min={1}
                  type="number"
                  className="w-20 rounded-md border border-ink/15 px-3 py-2"
                  value={item.quantity}
                  onChange={(event) => {
                    const next = [...items];
                    next[index] = { ...item, quantity: Number(event.target.value) };
                    persist(next);
                  }}
                />
              </label>
            </div>
            <button
              className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 text-ink/55 hover:border-clay hover:text-clay"
              aria-label={`Remove ${item.title}`}
              onClick={() => persist(items.filter((_, itemIndex) => itemIndex !== index))}
            >
              <Trash2 size={18} />
            </button>
          </article>
        ))}
      </section>
      <aside className="h-fit rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
        <h2 className="font-display text-3xl font-semibold">Order Summary</h2>
        <div className="mt-5 space-y-3 text-sm text-ink/70">
          <div className="flex justify-between"><span>Subtotal</span><span>INR {total.toLocaleString("en-IN")}</span></div>
          <div className="flex justify-between"><span>Shipping</span><span>Confirmed on WhatsApp</span></div>
        </div>
        <div className="mt-5 flex justify-between border-t border-ink/10 pt-4 text-lg font-semibold">
          <span>Total</span><span>INR {total.toLocaleString("en-IN")}</span>
        </div>
        <Link className="mt-6 flex w-full justify-center rounded-full bg-ink px-6 py-3 font-medium text-paper hover:bg-gold" href="/checkout">
          Checkout
        </Link>
      </aside>
    </div>
  );
}
