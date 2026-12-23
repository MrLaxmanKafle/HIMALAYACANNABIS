"use client";

import { useState } from "react";
import { company } from "@/lib/company";
import { submitLead, whatsappHref, type Lead } from "@/lib/leads";

export type LeadState = "idle" | "sending" | "sent" | "mailto";

export function useLeadSubmit() {
  const [state, setState] = useState<LeadState>("idle");
  async function send(lead: Lead, form: HTMLFormElement) {
    setState("sending");
    const result = await submitLead(lead);
    setState(result);
    if (result === "sent") form.reset();
    return result;
  }
  return { state, send };
}

/** Submit button + the outcome message, shared by every inquiry form. */
export function LeadSubmitButton({
  state,
  label,
  className = "",
}: {
  state: LeadState;
  label: string;
  className?: string;
}) {
  const direct = Boolean(company.formsAccessKey);
  const wa = whatsappHref(`Hello ${company.name}, I have an inquiry.`);
  return (
    <div className={className}>
      <button
        type="submit"
        disabled={state === "sending"}
        className="w-full rounded-full bg-marigold px-6 py-3 font-semibold text-ground transition-colors hover:bg-ink disabled:opacity-60 sm:w-auto"
      >
        {state === "sending" ? "Sending…" : direct ? label : "Compose email"}
      </button>
      <div aria-live="polite" className="mt-3 text-sm">
        {state === "sent" && (
          <p className="text-marigold">
            Thank you — your inquiry has reached us. We reply within two working days.
          </p>
        )}
        {state === "mailto" && (
          <p className="text-ink-3">
            Your email app should have opened with the details filled in — press
            send there. Nothing opened? Write to{" "}
            <a className="underline" href={`mailto:${company.email}`}>
              {company.email}
            </a>
            {wa && (
              <>
                {" "}or{" "}
                <a className="underline" href={wa} target="_blank" rel="noopener noreferrer">
                  message us on WhatsApp
                </a>
              </>
            )}
            .
          </p>
        )}
      </div>
    </div>
  );
}
