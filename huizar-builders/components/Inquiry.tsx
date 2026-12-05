"use client";
import { useEffect, useRef, useState } from "react";
import { inquiry, site } from "@/content/site";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";
import { reveals } from "@/lib/reveal";
import Lines from "./motion/Lines";

type Status = "idle" | "sending" | "sent" | "error";
type LenisLike = { scrollTo: (t: number, o?: object) => void };

/** A select on the same underline as the inputs; the chevron is drawn by select.field. */
function Select({ name, label, options, required, defaultValue = "" }: { name: string; label: string; options: string[]; required?: boolean; defaultValue?: string }) {
  return (
    <label className="block">
      <span className="field-label">{label}</span>
      {/* "Select" (no choice yet) reads as a placeholder, in ink-3 like the inputs' placeholders. */}
      <select name={name} required={required} defaultValue={defaultValue} className="field [&:has(option[value='']:checked)]:text-ink-3">
        <option value="" disabled>Select</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

/**
 * Qualified project inquiry: who, what, how large, how soon. Underline-only
 * fields on a white-to-mist wash, a satin submit, and a satin "received" card.
 * Validation is the browser's own (required, type=email); a field the browser
 * rejects also gets aria-invalid, which turns its underline red, until fixed.
 */
export default function Inquiry({ defaultType = "" }: { defaultType?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const root = useRef<HTMLElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const sent = useRef<HTMLDivElement>(null);

  useDeferredGSAP(() => {
    const el = root.current!;
    const mm = gsap.matchMedia(el);
    mm.add(MOTION, () => {
      const offs = [reveals(el)];
      const f = el.querySelector("form");
      if (f) {
        // Opacity only (never visibility), so every field stays in the tab order;
        // focusing one shows them all at once.
        const tween = gsap.from(Array.from(f.children), {
          y: 22, opacity: 0, stagger: 0.04, duration: 1.2, ease: "expo.out",
          scrollTrigger: { trigger: f, start: "top 80%" },
        });
        const show = () => {
          tween.progress(1);
        };
        // Set up lazily: a field may already have focus.
        if (f.contains(document.activeElement)) show();
        f.addEventListener("focusin", show);
        offs.push(() => f.removeEventListener("focusin", show));
      }
      return () => offs.forEach((off) => off());
    });
  }, root);

  // The browser's own validation fires "invalid" on each rejected field
  // (it does not bubble, so listen in the capture phase).
  useEffect(() => {
    const f = form.current;
    if (!f) return;
    const mark = (e: Event) => (e.target as Element).setAttribute("aria-invalid", "true");
    f.addEventListener("invalid", mark, true);
    return () => f.removeEventListener("invalid", mark, true);
  }, [status]);

  // Once sent, the form gives way to the card: move focus (and, if needed, the
  // view) to it, so keyboard and screen reader users land on the confirmation.
  useEffect(() => {
    if (status !== "sent") return;
    const card = sent.current;
    if (!card) return;
    card.focus({ preventScroll: true });
    const r = card.getBoundingClientRect();
    if (r.top < 96 || r.bottom > window.innerHeight) {
      const top = Math.max(0, r.top + window.scrollY - 120);
      const l = (window as unknown as { __lenis?: LenisLike }).__lenis;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (l) l.scrollTo(top, { duration: reduce ? 0 : 1.2 });
      else window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
    }
  }, [status]);

  function clearInvalid(e: React.FormEvent<HTMLFormElement>) {
    const t = e.target as HTMLInputElement;
    if (t.getAttribute("aria-invalid") === "true" && t.validity?.valid) t.removeAttribute("aria-invalid");
  }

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
    <section ref={root} id="inquire" data-header="light" aria-labelledby="inquire-title" className="wash section-y relative text-navy-900">
      <div className="container-site grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p data-fade className="label text-ink-3">({inquiry.label})</p>
          <h2 id="inquire-title" data-lines className="title mt-8 text-display-xl">
            <Lines lines={inquiry.lines} />
          </h2>
          <span data-rule data-delay="0.3" aria-hidden="true" className="hair-left" />
          <p data-fade className="body max-w-[28rem]">{inquiry.body}</p>
          <p data-fade className="label mt-6 max-w-[28rem] leading-[1.5] text-ink-3">({inquiry.note})</p>

          {(site.phone || site.email) && (
            <dl data-fade className="mt-12 space-y-6 border-t border-rule pt-8">
              {site.phone && (
                <div>
                  <dt className="caps text-ink-3">Telephone</dt>
                  <dd className="mt-1">
                    <a href={`tel:${tel}`} className="inline-flex min-h-[44px] items-center font-display text-2xl text-navy-900 transition-colors duration-500 ease-expo hover:text-cobalt">
                      {site.phone}
                    </a>
                  </dd>
                </div>
              )}
              {site.email && (
                <div>
                  <dt className="caps text-ink-3">Email</dt>
                  <dd className="mt-1">
                    <a href={`mailto:${site.email}`} className="inline-flex min-h-[44px] items-center font-display text-2xl text-navy-900 transition-colors duration-500 ease-expo [overflow-wrap:anywhere] hover:text-cobalt">
                      {site.email}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          )}
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          {status === "sent" ? (
            // Not a control: it takes focus once (above), without a ring.
            <div ref={sent} tabIndex={-1} role="status" className="band rounded-plate p-10 outline-none md:p-14 lg:mt-16">
              <p className="label text-white/85">(Received)</p>
              <p className="title mt-6 text-display-md text-white">Thank <em className="italic">you.</em></p>
              <p className="body mt-6 text-white/85">{inquiry.thanks}</p>
            </div>
          ) : (
            <form ref={form} onSubmit={submit} onInput={clearInvalid} onChange={clearInvalid} className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:pt-16">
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
                <textarea name="message" rows={4} className="field" placeholder="Building or floors, program, design team, anything we should know" />
              </label>

              <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <button type="submit" disabled={status === "sending"} className="btn btn-satin btn-lg">
                  {status === "sending" ? "Sending…" : inquiry.cta}
                </button>
                {status === "error" && (
                  <p className="small text-[#b42318]" role="alert">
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
