"use client";
import { useRef, useState } from "react";
import { inquiry, site } from "@/content/site";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";
import Split from "./motion/Split";

type Status = "idle" | "sending" | "sent" | "error";

function Select({ name, label, options, required, defaultValue = "" }: { name: string; label: string; options: string[]; required?: boolean; defaultValue?: string }) {
  return (
    <label className="block">
      <span className="field-label">{label}</span>
      <span className="relative block">
        <select name={name} required={required} defaultValue={defaultValue} className="field cursor-pointer appearance-none pr-8">
          <option value="" disabled>Select</option>
          {options.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        <span aria-hidden="true" className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-cobalt">↓</span>
      </span>
    </label>
  );
}

/** Qualified project inquiry: who, what, how large, how soon. */
export default function Inquiry({ defaultType = "" }: { defaultType?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const root = useRef<HTMLElement>(null);

  useDeferredGSAP(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add(MOTION, () => {
      gsap.from("[data-inq-title] [data-word]", {
        yPercent: 110, stagger: 0.06, duration: 1.4,
        scrollTrigger: { trigger: root.current, start: "top 65%" },
      });
      gsap.from("[data-inq-fade], form > *", {
        y: 26, autoAlpha: 0, stagger: 0.04, duration: 1.1,
        scrollTrigger: { trigger: root.current, start: "top 55%" },
      });
    });
  }, root);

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

  const tel = site.phone.replace(/[^\d+]/g, "");

  return (
    <section ref={root} id="inquire" aria-labelledby="inquire-title" className="section-y relative border-t border-rule bg-white text-navy-900">
      <div className="container-site grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p data-inq-fade className="kicker text-cobalt">{inquiry.kicker}</p>
          <h2 id="inquire-title" data-inq-title className="display mt-5 text-display-xl">
            <Split text={inquiry.title} />
          </h2>
          <p data-inq-fade className="body-copy mt-8 max-w-md">{inquiry.body}</p>
          <p data-inq-fade className="mt-5 max-w-md text-sm leading-relaxed text-ink/75">{inquiry.note}</p>

          {(site.phone || site.email) && (
            <dl className="mt-12 space-y-6 border-t border-rule pt-8">
              {site.phone && (
                <div>
                  <dt className="kicker-sm text-ink/75">Telephone</dt>
                  <dd className="mt-2 font-serif text-2xl"><a href={`tel:${tel}`} className="hover:text-cobalt">{site.phone}</a></dd>
                </div>
              )}
              {site.email && (
                <div>
                  <dt className="kicker-sm text-ink/75">Email</dt>
                  <dd className="mt-2 font-serif text-2xl"><a href={`mailto:${site.email}`} className="hover:text-cobalt">{site.email}</a></dd>
                </div>
              )}
            </dl>
          )}
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          {status === "sent" ? (
            <div className="field-blue p-10 text-white md:p-14" role="status">
              <p className="kicker text-azure-light">Received</p>
              <p className="display mt-6 text-display-md">Thank you.</p>
              <p className="mt-6 leading-relaxed text-white/80">{inquiry.thanks}</p>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {/* Honeypot: hidden from people, filled in by bots. */}
              <input type="text" name="nickname" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              <label className="block">
                <span className="field-label">Full name *</span>
                <input name="name" required autoComplete="name" className="field" />
              </label>
              <label className="block">
                <span className="field-label">Company *</span>
                <input name="company" required autoComplete="organization" className="field" />
              </label>
              <label className="block">
                <span className="field-label">Email *</span>
                <input name="email" type="email" required autoComplete="email" className="field" />
              </label>
              <label className="block">
                <span className="field-label">Telephone</span>
                <input name="phone" type="tel" autoComplete="tel" className="field" />
              </label>

              <Select name="role" label="Your role *" options={inquiry.roles} required />
              <label className="block">
                <span className="field-label">Project location *</span>
                <input name="location" required placeholder="City or address" className="field" />
              </label>
              <Select name="projectType" label="Project type *" options={inquiry.projectTypes} required defaultValue={defaultType} />
              <Select name="size" label="Approximate size" options={inquiry.sizes} />
              <Select name="budget" label="Construction budget" options={inquiry.budgets} />
              <Select name="timeline" label="Target start" options={inquiry.timelines} />

              <label className="block sm:col-span-2">
                <span className="field-label">About the project</span>
                <textarea name="message" rows={4} className="field resize-none" placeholder="Building or floors, program, design team, anything we should know" />
              </label>

              <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <button type="submit" disabled={status === "sending"} className="btn-cobalt !px-9 !py-5 disabled:opacity-60">
                  {status === "sending" ? "Sending…" : inquiry.cta}
                  <span aria-hidden="true">→</span>
                </button>
                {status === "error" && (
                  <p className="text-sm text-red-700" role="alert">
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
