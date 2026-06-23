import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function OrderConfirmationPage() {
  return (
    <main className="mx-auto grid min-h-[70vh] max-w-2xl place-items-center px-4 py-16 text-center sm:px-6">
      <section className="rounded-lg border border-ink/10 bg-white p-8 shadow-soft">
        <CheckCircle2 className="mx-auto text-teal" size={44} />
        <h1 className="mt-4 font-display text-5xl font-bold">Order Request Received</h1>
        <p className="mt-4 text-ink/65">
          Thank you. Latik can review your details and confirm the artwork, shipping, and payment process directly.
        </p>
        <Link className="mt-6 inline-flex rounded-full bg-ink px-6 py-3 font-medium text-paper hover:bg-gold" href="/">
          Back to Home
        </Link>
      </section>
    </main>
  );
}
