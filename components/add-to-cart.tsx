"use client";

import { useMemo, useState } from "react";
import { ShoppingCart, Zap } from "lucide-react";
import type { CartItem, PrintProduct } from "@/types";

function readCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  return JSON.parse(window.localStorage.getItem("latik-cart") || "[]") as CartItem[];
}

function writeCart(items: CartItem[]) {
  window.localStorage.setItem("latik-cart", JSON.stringify(items));
  window.dispatchEvent(new Event("cart-updated"));
}

export function AddToCart({ product }: { product: PrintProduct }) {
  const [size, setSize] = useState(product.sizes[0]);
  const [frame, setFrame] = useState(product.frames[0]);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  const lineTotal = useMemo(() => product.price * quantity, [product.price, quantity]);

  function addToCart(redirect = false) {
    const cart = readCart();
    const existing = cart.find((item) => item.productId === product.id && item.size === size && item.frame === frame);
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({
        productId: product.id,
        title: product.title,
        price: product.price,
        image: product.images[0],
        size,
        frame,
        quantity
      });
    }
    writeCart(cart);
    if (redirect) window.location.href = "/checkout";
    setMessage("Added to cart");
  }

  return (
    <div className="space-y-5 rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Size
          <select className="rounded-md border border-ink/15 px-4 py-3" value={size} onChange={(event) => setSize(event.target.value)}>
            {product.sizes.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Frame
          <select className="rounded-md border border-ink/15 px-4 py-3" value={frame} onChange={(event) => setFrame(event.target.value)}>
            {product.frames.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
      </div>
      <label className="grid max-w-40 gap-2 text-sm font-medium">
        Quantity
        <input min={1} max={10} type="number" className="rounded-md border border-ink/15 px-4 py-3" value={quantity} onChange={(event) => setQuantity(Number(event.target.value))} />
      </label>
      <p className="text-lg font-semibold">Line total: INR {lineTotal.toLocaleString("en-IN")}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <button onClick={() => addToCart()} className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-5 py-3 font-medium hover:border-gold hover:text-gold">
          <ShoppingCart size={18} /> Add to Cart
        </button>
        <button onClick={() => addToCart(true)} className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 font-medium text-paper hover:bg-gold">
          <Zap size={18} /> Buy Now
        </button>
      </div>
      {message ? <p className="text-sm text-teal">{message}</p> : null}
    </div>
  );
}
