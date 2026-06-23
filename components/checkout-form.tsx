"use client";

import { useEffect, useMemo, useState } from "react";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import type { CartItem } from "@/types";

export function CheckoutForm() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [phone, setPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [verified, setVerified] = useState(false);
  const [name, setName] = useState("");

  useEffect(() => {
    setItems(JSON.parse(window.localStorage.getItem("latik-cart") || "[]"));
  }, []);

  const total = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);
  const canSubmit = verified && items.length > 0;

  async function placeOrder() {
    await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone, items, total, verified })
    });
    window.localStorage.removeItem("latik-cart");
    window.location.href = buildWhatsAppLink(items, name);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <section className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft sm:p-8">
        <h1 className="font-display text-5xl font-bold">Checkout</h1>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-medium">
            Name
            <input required className="rounded-md border border-ink/15 px-4 py-3" value={name} onChange={(event) => setName(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Phone Number
            <input required className="rounded-md border border-ink/15 px-4 py-3" value={phone} onChange={(event) => setPhone(event.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Email
            <input type="email" className="rounded-md border border-ink/15 px-4 py-3" />
          </label>
          <label className="grid gap-2 text-sm font-medium md:col-span-2">
            Shipping Address
            <textarea required className="min-h-28 rounded-md border border-ink/15 px-4 py-3" />
          </label>
        </div>

        <div className="mt-8 rounded-lg bg-mist p-4">
          <h2 className="font-display text-3xl font-semibold">Mobile Verification</h2>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <button type="button" className="rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper hover:bg-gold" onClick={() => setOtpSent(true)} disabled={!phone}>
              Send OTP
            </button>
            {otpSent ? (
              <>
                <input className="rounded-md border border-ink/15 px-4 py-3" placeholder="Enter OTP 123456" value={otp} onChange={(event) => setOtp(event.target.value)} />
                <button type="button" className="rounded-full border border-ink/15 px-5 py-3 text-sm font-medium" onClick={() => setVerified(otp === "123456")}>
                  Verify
                </button>
              </>
            ) : null}
          </div>
          <p className="mt-3 text-sm text-ink/58">Demo OTP is 123456. Connect an SMS provider in production.</p>
          {verified ? <p className="mt-2 text-sm font-medium text-teal">Phone number verified.</p> : null}
        </div>

        <label className="mt-6 flex items-start gap-3 text-sm text-ink/70">
          <input required type="checkbox" className="mt-1" />
          I understand this is a genuine order.
        </label>
        <button disabled={!canSubmit} onClick={placeOrder} className="mt-6 w-full rounded-full bg-ink px-6 py-3 font-medium text-paper hover:bg-gold disabled:cursor-not-allowed disabled:opacity-40 sm:w-fit">
          Submit Order on WhatsApp
        </button>
      </section>
      <aside className="h-fit rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
        <h2 className="font-display text-3xl font-semibold">Review</h2>
        <div className="mt-4 space-y-3 text-sm">
          {items.map((item) => (
            <div key={`${item.productId}-${item.size}-${item.frame}`} className="flex justify-between gap-4">
              <span>{item.quantity} x {item.title}</span>
              <span>INR {(item.price * item.quantity).toLocaleString("en-IN")}</span>
            </div>
          ))}
        </div>
        <div className="mt-5 flex justify-between border-t border-ink/10 pt-4 font-semibold">
          <span>Total</span><span>INR {total.toLocaleString("en-IN")}</span>
        </div>
      </aside>
    </div>
  );
}
