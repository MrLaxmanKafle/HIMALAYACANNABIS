"use client";

import { useState } from "react";
import { LeadSubmitButton, useLeadSubmit } from "@/components/LeadSubmit";

const inquiryTypes = [
  "Wholesale supply",
  "Retail partnership",
  "Export inquiry",
  "Land offer (sell / lease / partner)",
  "Land buyer / farmland investment",
  "Volunteer / work-exchange",
  "Corporate / NGO partnership",
  "Laboratory / testing",
  "Consultancy / training",
  "Investment",
  "Other",
];

const inputClass =
  "mt-1.5 w-full rounded-lg border border-line bg-ground-2 px-4 py-2.5 text-ink placeholder:text-ink-3 focus:border-marigold focus:outline-none";

export default function ContactForm() {
  const [type, setType] = useState(inquiryTypes[0]);
  const { state, send } = useLeadSubmit();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `[${type}] Inquiry from ${data.get("name")}`;
    const body = [
      `Name: ${data.get("name")}`,
      `Organisation: ${data.get("organisation") || "—"}`,
      `Email: ${data.get("email")}`,
      `Phone / WhatsApp: ${data.get("phone") || "—"}`,
      `Inquiry type: ${type}`,
      "",
      `${data.get("message")}`,
    ].join("\n");
    send(
      { subject, body, name: String(data.get("name") ?? ""), email: String(data.get("email") ?? ""), phone: String(data.get("phone") ?? "").trim() },
      e.currentTarget
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
      <h2 className="text-2xl font-bold">Send an inquiry</h2>
      <p className="mt-1 text-sm text-ink-3">
        We reply to every inquiry within two working days.
      </p>

      <div className="mt-8 space-y-5">
        <label className="block">
          <span className="text-sm font-medium text-ink-2">Your name *</span>
          <input required name="name" className={inputClass} />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-ink-2">Organisation</span>
          <input name="organisation" className={inputClass} />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-ink-2">Email *</span>
          <input required type="email" name="email" autoComplete="email" className={inputClass} />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-ink-2">Phone / WhatsApp</span>
          <input type="tel" name="phone" autoComplete="tel" className={inputClass} placeholder="Optional, with country code" />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-ink-2">Inquiry type</span>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className={inputClass}
          >
            {inquiryTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-sm font-medium text-ink-2">Message *</span>
          <textarea required name="message" rows={5} className={inputClass} />
        </label>

        <LeadSubmitButton state={state} label="Send inquiry" />
      </div>
    </form>
  );
}
