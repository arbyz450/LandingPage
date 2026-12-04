"use client";
import { useRef, useState } from "react";
import { inquiry, site } from "@/content/site";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";
import { reveals } from "@/lib/reveal";
import Lines from "./motion/Lines";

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
        <span aria-hidden="true" className="pointer-events-none absolute right-1 top-1/2 h-1.5 w-1.5 -translate-y-[70%] rotate-45 border-b border-r border-navy-900/60" />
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
      reveals(root.current!);
      gsap.from("form > *", {
        y: 22, autoAlpha: 0, stagger: 0.04, duration: 1.2,
        scrollTrigger: { trigger: "form", start: "top 80%" },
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
    <section ref={root} id="inquire" data-header="light" aria-labelledby="inquire-title" className="section-y relative bg-white text-navy-900">
      <div className="container-site grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p data-fade className="label text-navy-900/60">({inquiry.label})</p>
          <h2 id="inquire-title" data-lines className="title mt-8 text-display-xl">
            <Lines lines={inquiry.lines} />
          </h2>
          <p data-fade className="body-copy mt-10 max-w-md">{inquiry.body}</p>
          <p data-fade className="label mt-6 max-w-md text-navy-900/60">({inquiry.note})</p>

          {(site.phone || site.email) && (
            <dl className="mt-12 space-y-6 border-t border-navy-900/15 pt-8">
              {site.phone && (
                <div>
                  <dt className="tiny text-navy-900/60">Telephone</dt>
                  <dd className="mt-2 font-serif text-2xl"><a href={`tel:${tel}`} className="hover:text-cobalt">{site.phone}</a></dd>
                </div>
              )}
              {site.email && (
                <div>
                  <dt className="tiny text-navy-900/60">Email</dt>
                  <dd className="mt-2 font-serif text-2xl"><a href={`mailto:${site.email}`} className="hover:text-cobalt">{site.email}</a></dd>
                </div>
              )}
            </dl>
          )}
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          {status === "sent" ? (
            <div className="rounded-2xl bg-[linear-gradient(160deg,#0c2147_0%,#071630_100%)] p-10 text-white md:p-14" role="status">
              <p className="label text-azure-light">(Received)</p>
              <p className="title mt-6 text-display-md">Thank <em className="italic">you.</em></p>
              <p className="mt-6 leading-relaxed text-white/80">{inquiry.thanks}</p>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:pt-16">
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
                <button type="submit" disabled={status === "sending"} className="pill-dark !px-9 disabled:opacity-60">
                  {status === "sending" ? "Sending…" : inquiry.cta}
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
