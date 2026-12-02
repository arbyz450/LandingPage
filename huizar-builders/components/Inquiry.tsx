"use client";
import { useState } from "react";
import { inquiryOptions, site } from "@/content/site";

type Status = "idle" | "sending" | "sent" | "error";

function Select({ name, label, options, required }: { name: string; label: string; options: string[]; required?: boolean }) {
  return (
    <label className="block">
      <span className="field-label">{label}</span>
      <select name={name} required={required} defaultValue="" className="field appearance-none cursor-pointer">
        <option value="" disabled>Select</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

export default function Inquiry() {
  const [status, setStatus] = useState<Status>("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    try {
      const data = Object.fromEntries(new FormData(e.currentTarget));
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="inquire" className="bg-charcoal py-28 md:py-40 text-bone">
      <div className="mx-auto grid max-w-site gap-20 px-6 md:px-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow text-bronze-light">Inquire</p>
          <h2 className="display mt-6 text-4xl md:text-6xl">Begin a conversation.</h2>
          <p className="mt-8 max-w-md text-lg font-light leading-relaxed text-bone/70">
            Tell us a little about your property and what you hope to build. A principal will
            personally reply within one business day to arrange a private consultation.
          </p>
          <p className="mt-6 max-w-md text-sm font-light leading-relaxed text-bone/50">
            Every inquiry is held in confidence.
          </p>

          {(site.phone || site.email) && (
            <dl className="mt-14 space-y-6 border-t border-bone/15 pt-10">
              {site.phone && (
                <div>
                  <dt className="eyebrow text-bone/45">Telephone</dt>
                  <dd className="mt-2 font-serif text-2xl">
                    <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="hover:text-bronze-light">{site.phone}</a>
                  </dd>
                </div>
              )}
              {site.email && (
                <div>
                  <dt className="eyebrow text-bone/45">Email</dt>
                  <dd className="mt-2 font-serif text-2xl">
                    <a href={`mailto:${site.email}`} className="hover:text-bronze-light">{site.email}</a>
                  </dd>
                </div>
              )}
            </dl>
          )}
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          {status === "sent" ? (
            <div className="border border-bone/15 p-10 md:p-14" role="status">
              <p className="eyebrow text-bronze-light">Received</p>
              <p className="display mt-6 text-3xl md:text-4xl">Thank you.</p>
              <p className="mt-6 font-light leading-relaxed text-bone/70">
                Your inquiry has reached us. A member of the Huizar team will be in touch personally
                within one business day.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {/* Honeypot: hidden from people, filled in by bots. */}
              <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              <label className="block">
                <span className="field-label">Full name *</span>
                <input name="name" required autoComplete="name" className="field" />
              </label>
              <label className="block">
                <span className="field-label">Email *</span>
                <input name="email" type="email" required autoComplete="email" className="field" />
              </label>
              <label className="block">
                <span className="field-label">Telephone</span>
                <input name="phone" type="tel" autoComplete="tel" className="field" />
              </label>
              <label className="block">
                <span className="field-label">Project location *</span>
                <input name="location" required placeholder="City or neighbourhood" className="field" />
              </label>

              <Select name="projectType" label="Project type *" options={inquiryOptions.projectTypes} required />
              <Select name="siteStatus" label="Property status" options={inquiryOptions.siteStatus} />
              <Select name="budget" label="Anticipated investment" options={inquiryOptions.budgets} />
              <Select name="timeline" label="Timeline" options={inquiryOptions.timelines} />

              <label className="block sm:col-span-2">
                <span className="field-label">Architect or designer (if engaged)</span>
                <input name="architect" className="field" />
              </label>
              <label className="block sm:col-span-2">
                <span className="field-label">Tell us about your project</span>
                <textarea name="message" rows={4} className="field resize-none" />
              </label>

              <div className="sm:col-span-2 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <button type="submit" disabled={status === "sending"} className="btn-solid disabled:opacity-60">
                  {status === "sending" ? "Sending…" : "Request a Consultation"}
                </button>
                {status === "error" && (
                  <p className="text-sm text-bronze-light" role="alert">
                    Something went wrong. Please try again{site.phone ? ` or call ${site.phone}` : ""}.
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
