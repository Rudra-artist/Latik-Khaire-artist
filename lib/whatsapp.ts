import type { CartItem } from "@/types";

const artistPhone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919999999999";

export function buildWhatsAppLink(items: CartItem[], customerName = "") {
  const lines = items.map(
    (item) => `${item.quantity} x ${item.title} (${item.size}, ${item.frame}) - INR ${item.price * item.quantity}`
  );
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const text = [
    `Hello Latik, I want to place a genuine order${customerName ? ` for ${customerName}` : ""}.`,
    ...lines,
    `Total: INR ${total}`,
    "I have verified my phone number and shipping details on the website."
  ].join("\n");

  return `https://wa.me/${artistPhone}?text=${encodeURIComponent(text)}`;
}
