"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { contactPage, contactSubmitEmail } from "@/lib/content";
import { sourceLabels, sourceRisk, type EnquirySource } from "@/lib/enquiry";
import type { FormField } from "@/types/site";

const fieldLimits: Record<string, number> = {
  name: 120, company: 160, email: 254, phone: 40, challenge: 2500,
};

function FieldInput({ field, defaultValue }: { field: FormField; defaultValue?: string }) {
  const baseClass =
    "min-h-11 w-full rounded-md border border-line bg-white px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100";
  if (field.type === "select") {
    return (
      <select id={field.name} name={field.name} required={field.required} defaultValue={defaultValue ?? ""} className={baseClass}>
        <option value="" disabled>Select an option</option>
        {field.options.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
      </select>
    );
  }
  if (field.type === "textarea") {
    return <textarea id={field.name} name={field.name} required={field.required}
      placeholder={field.placeholder} rows={5} minLength={10} maxLength={fieldLimits[field.name]} className={baseClass} />;
  }
  return <input type={field.type} id={field.name} name={field.name} required={field.required}
    placeholder={field.placeholder} maxLength={fieldLimits[field.name]}
    minLength={field.name === "name" || field.name === "company" ? 2 : undefined}
    autoComplete={({ name: "name", company: "organization", email: "email", phone: "tel" } as Record<string, string>)[field.name]}
    className={baseClass} />;
}

type Status = "idle" | "sending" | "accepted" | "unavailable" | "invalid" | "rate";
export function ContactForm({ source }: { source: EnquirySource }) {
  const [status, setStatus] = React.useState<Status>("idle");
  const [reference, setReference] = React.useState("");
  const retry = React.useRef<{ fingerprint: string; id: string } | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending" || status === "accepted") return;
    const data = new FormData(event.currentTarget);
    const fields = Object.fromEntries(data.entries());
    const values = Object.fromEntries(Object.entries(fields).filter(([key]) => !["consent", "website"].includes(key)));
    const payload = { ...values, source, website: String(data.get("website") ?? ""), consent: data.get("consent") === "on" };
    const fingerprint = JSON.stringify(payload);
    if (!retry.current || retry.current.fingerprint !== fingerprint) {
      retry.current = { fingerprint, id: crypto.randomUUID() };
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, requestId: retry.current.id }),
        signal: AbortSignal.timeout(12000), cache: "no-store",
      });
      const body = await response.json();
      if (response.status === 202 && body.code === "accepted" && body.reference === retry.current.id) {
        setReference(body.reference);
        setStatus("accepted");
      } else if (response.status === 400 || response.status === 413) setStatus("invalid");
      else if (response.status === 429) setStatus("rate");
      else setStatus("unavailable");
    } catch { setStatus("unavailable"); }
  }
  return (
    <form onSubmit={handleSubmit} className="space-y-5" aria-busy={status === "sending"}>
      <p className="rounded-md border border-brand-200 bg-brand-50 p-3 text-sm text-brand-900">
        Enquiry topic: <strong>{sourceLabels[source]}</strong>. You can select a different business priority below.
      </p>
      <fieldset disabled={status === "sending" || status === "accepted"} className="space-y-5">
        <legend className="sr-only">Business enquiry details</legend>
        {contactPage.formFields.map((field) => (
          <div key={field.name} className="space-y-1.5">
            <label htmlFor={field.name} className="block text-sm font-medium text-ink-800">
              {field.label}{field.required ? <span className="ml-0.5 text-danger-600" aria-hidden="true">*</span> : null}
            </label>
            <FieldInput field={field} defaultValue={field.name === "businessRisk" ? sourceRisk[source] : undefined} />
          </div>
        ))}
        <div hidden aria-hidden="true">
          <label htmlFor="website">Leave blank</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
        </div>
        <p className="text-sm text-ink-600">Please share only a high-level business question. Do not include credentials, trade secrets, financial records, customer or employee data.</p>
        <div className="flex items-start gap-3">
          <input id="consent" name="consent" type="checkbox" required className="mt-1 h-5 w-5 shrink-0 accent-brand-600" />
          <label htmlFor="consent" className="text-sm text-ink-700">
            I request RightSense to contact me about this enquiry and have read the <Link href="/privacy" className="font-semibold text-brand-700 underline">privacy notice</Link>. This is not consent to marketing.
          </label>
        </div>
        <Button type="submit" size="lg" className="w-full whitespace-normal">
          {status === "sending" ? "Submitting…" : status === "accepted" ? "Enquiry accepted" : "Send enquiry to a co-founder"}
        </Button>
      </fieldset>
      {status === "accepted" ? (
        <div role="status" className="rounded-md border border-success-100 bg-success-50 p-3 text-sm text-success-700">
          <p>Your enquiry was accepted for delivery. Thank you. Keep this reference: <span className="break-all font-semibold">{reference}</span>.</p>
          <p className="mt-1">We aim to reply within one business day. If you have not heard back, contact us directly with your reference.</p>
        </div>
      ) : status === "unavailable" || status === "invalid" || status === "rate" ? (
        <p role="alert" className="rounded-md border border-danger-100 bg-danger-50 p-3 text-sm text-danger-700">
          {status === "invalid" ? "Please check your details and try again." : status === "rate" ? "Too many attempts. Please try again later." : "We could not confirm acceptance of your enquiry; your details are still here."}{" "}
          You can also email <a href={`mailto:${contactSubmitEmail}`} className="font-semibold underline break-all">{contactSubmitEmail}</a> directly.
        </p>
      ) : null}
      <p className="text-xs text-ink-500 leading-relaxed">
        This form sends your enquiry to our configured business mailbox using an email delivery provider. No account is created. We do not request sensitive documents at this stage. <Link href="/terms" className="underline">Website terms</Link>.
      </p>
    </form>
  );
}
