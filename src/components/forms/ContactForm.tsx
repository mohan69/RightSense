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

export function ContactForm({ source }: { source: EnquirySource }) {
  const [draft, setDraft] = React.useState<{ subject: string; body: string } | null>(null);
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const lines = [`Interest: ${sourceLabels[source]}`];
    for (const field of contactPage.formFields) {
      const value = values.get(field.name);
      if (typeof value === "string" && value.trim()) lines.push(`${field.label}: ${value.trim()}`);
    }
    const subject = `RightSense — ${sourceLabels[source]}`;
    const body = lines.join("\n");
    setDraft({ subject, body });
  }
  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <p className="rounded-md border border-brand-200 bg-brand-50 p-3 text-sm text-brand-900">
        Enquiry topic: <strong>{sourceLabels[source]}</strong>. You can select a different business priority below.
      </p>
      {contactPage.formFields.map(field => (
        <div key={field.name} className="space-y-1.5">
          <label htmlFor={field.name} className="block text-sm font-medium text-ink-800">
            {field.label}{field.required ? <span className="ml-0.5 text-danger-600" aria-hidden="true">*</span> : null}
          </label>
          <FieldInput field={field} defaultValue={field.name === "businessRisk" ? sourceRisk[source] : undefined} />
        </div>
      ))}
      <p className="text-sm text-ink-600">Please share only a high-level business question. Do not include credentials, trade secrets, financial records, customer or employee data.</p>
      <Button type="submit" size="lg" className="w-full">Prepare Email to a Co-Founder</Button>
      {draft && <div role="status" className="space-y-3 rounded-md border border-brand-200 bg-brand-50 p-4 text-sm">
        <p>Your email draft is ready. Review it before choosing <strong>Open email</strong>. The website has not sent it.</p>
        <a href={`mailto:${contactSubmitEmail}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`}
          className="inline-flex min-h-11 items-center rounded-md bg-brand-600 px-4 text-white font-semibold">Open email</a>
        <label htmlFor="prepared-email" className="block font-semibold">Prepared message (copy into your email app if needed)</label>
        <textarea id="prepared-email" readOnly value={`To: ${contactSubmitEmail}\nSubject: ${draft.subject}\n\n${draft.body}`} rows={6} className="w-full rounded-md border border-line bg-white p-3 text-sm text-ink-900" />
      </div>}
      <p className="text-xs text-ink-500 leading-relaxed">This form prepares an email in your browser. It does not send the enquiry to a website server or create an account. See <Link href="/privacy" className="underline">website enquiry data handling</Link>. You can also email <a className="underline break-all" href={`mailto:${contactSubmitEmail}`}>{contactSubmitEmail}</a> directly.</p>
    </form>
  );
}
