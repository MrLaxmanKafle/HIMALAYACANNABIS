import { company } from "@/lib/company";

export type Lead = {
  subject: string;
  /** Plain-text summary, also used as the mailto body when no form key is set. */
  body: string;
  name: string;
  email: string;
  /** Phone or WhatsApp number, when the visitor gave one. */
  phone?: string;
};

export type LeadResult = "sent" | "mailto";

function openMailto(lead: Lead) {
  window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(
    lead.subject
  )}&body=${encodeURIComponent(lead.body)}`;
}

/**
 * Deliver an inquiry. With `company.formsAccessKey` set it posts to Web3Forms,
 * so the lead lands in the inbox even if the visitor has no email app set up.
 * Without a key, or if the post fails, it opens the visitor's email app with
 * the same details so the lead is never silently dropped.
 */
export async function submitLead(lead: Lead): Promise<LeadResult> {
  if (company.formsAccessKey) {
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: company.formsAccessKey,
          subject: lead.subject,
          from_name: `${lead.name} via ${company.domain}`,
          name: lead.name,
          email: lead.email,
          replyto: lead.email,
          ...(lead.phone ? { phone: lead.phone } : {}),
          message: lead.body,
          page: window.location.href,
        }),
      });
      const json = (await res.json().catch(() => null)) as { success?: boolean } | null;
      if (res.ok && json?.success) return "sent";
    } catch {
      // fall through to mailto
    }
  }
  openMailto(lead);
  return "mailto";
}

export function whatsappHref(text?: string): string | null {
  if (!company.whatsapp) return null;
  const q = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${company.whatsapp}${q}`;
}
