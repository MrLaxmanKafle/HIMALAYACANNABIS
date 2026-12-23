"use client";

import { useSyncExternalStore } from "react";

/**
 * A quote basket: buyers add several products while browsing, then send one
 * enquiry for all of them. Kept in localStorage only — nothing leaves the
 * browser until the visitor submits the quote form.
 */

const KEY = "hc-quote-basket";
const EVENT = "hc-quote-basket-change";

function readRaw(): string {
  try {
    return window.localStorage.getItem(KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function write(slugs: string[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(slugs));
  } catch {
    // Private mode or storage full: the basket simply doesn't persist.
  }
  window.dispatchEvent(new Event(EVENT));
}

function parse(raw: string): string[] {
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** Slugs in the basket. Empty during prerender and first hydration. */
export function useQuoteBasket(): string[] {
  const raw = useSyncExternalStore(subscribe, readRaw, () => "[]");
  return parse(raw);
}

export function addToBasket(slug: string) {
  const cur = parse(readRaw());
  if (!cur.includes(slug)) write([...cur, slug]);
}

export function removeFromBasket(slug: string) {
  write(parse(readRaw()).filter((s) => s !== slug));
}

export function clearBasket() {
  write([]);
}
