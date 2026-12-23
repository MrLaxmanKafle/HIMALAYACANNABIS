"use client";

import Link from "next/link";
import { addToBasket, removeFromBasket, useQuoteBasket } from "@/lib/quote-basket";

/** Toggle a product in the quote basket. */
export function AddToQuoteButton({ slug, className = "" }: { slug: string; className?: string }) {
  const basket = useQuoteBasket();
  const inBasket = basket.includes(slug);
  return (
    <button
      type="button"
      aria-pressed={inBasket}
      onClick={() => (inBasket ? removeFromBasket(slug) : addToBasket(slug))}
      className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
        inBasket ? "border-leaf bg-leaf/10 text-leaf" : "border-line text-ink hover:border-ink"
      } ${className}`}
    >
      {inBasket ? "✓ In your quote" : "+ Add to quote"}
    </button>
  );
}

/** Header link that appears once something is in the basket. */
export function QuoteBasketLink() {
  const n = useQuoteBasket().length;
  if (n === 0) return null;
  return (
    <Link
      href="/quote/"
      className="shrink-0 rounded-full border border-leaf/60 px-3 py-1.5 text-sm font-semibold text-leaf transition-colors hover:border-ink hover:text-ink"
      aria-label={`Your quote list: ${n} ${n === 1 ? "product" : "products"}`}
    >
      Quote list · {n}
    </Link>
  );
}
