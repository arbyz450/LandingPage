"use client";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { inquiry, site } from "@/content/site";
import { gsap, useDeferredGSAP, MOTION } from "@/lib/gsap";
import { reveals } from "@/lib/reveal";
import Lines from "./motion/Lines";

type Status = "idle" | "sending" | "sent" | "error";
type LenisLike = { scrollTo: (t: number, o?: object) => void };
type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const errorId = (name: string) => `inquiry-${name}-error`;

/** Why the browser rejected a field, in words (shown under it). */
function messageFor(el: Control) {
  if (el.validity.valueMissing) return el instanceof HTMLSelectElement ? "Choose one of the options." : "This field is required.";
  if (el.validity.typeMismatch && el.type === "email") return "Enter an email address, such as name@company.com.";
  return el.validationMessage;
}

/**
 * The written error under a rejected field, tied to it by aria-describedby:
 * the red underline is never the only sign.
 */
function FieldError({ name, message }: { name: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={errorId(name)} className="small mt-2 text-[#b42318]">
      Error: {message}
    </p>
  );
}

/** The asterisk of a required field, explained above the form; the field itself says "required". */
const Req = () => <span aria-hidden="true"> *</span>;

/** A select on the same underline as the inputs; the chevron is drawn by select.field. */
function Select({ name, label, options, required, defaultValue = "", error }: { name: string; label: string; options: string[]; required?: boolean; defaultValue?: string; error?: string }) {
  return (
    <div>
      <label className="block">
        <span className="field-label">
          {label}
          {required && <Req />}
        </span>
        {/* "Select" (no choice yet) reads as a placeholder, in ink-3 like the inputs' placeholders. */}
        <select
          name={name}
          required={required}
          defaultValue={defaultValue}
          aria-describedby={error ? errorId(name) : undefined}
          className="field [&:has(option[value='']:checked)]:text-ink-3"
        >
          <option value="" disabled>Select</option>
          {options.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      </label>
      <FieldError name={name} message={error} />
    </div>
  );
}

/**
 * Qualified project inquiry: who, what, how large, how soon. Underline-only
 * fields on a white-to-mist wash, a satin submit, and a satin "received" card.
 * Validation is the browser's own (required, type=email); a field the browser
 * rejects also gets aria-invalid, which turns its underline red, and a written
 * error beneath it (named by aria-describedby), until fixed.
 */
export default function Inquiry({ defaultType = "" }: { defaultType?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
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
  // (it does not bubble, so listen in the capture phase). The errors are
  // written at once (flushSync), before the browser moves focus to the first
  // rejected field, so that field is announced with its error.
  useEffect(() => {
    const f = form.current;
    if (!f) return;
    const mark = (e: Event) => {
      const el = e.target as Control;
      el.setAttribute("aria-invalid", "true");
      if (!el.name) return;
      const message = messageFor(el);
      flushSync(() => setErrors((prev) => (prev[el.name] === message ? prev : { ...prev, [el.name]: message })));
    };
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

  // A rejected field is cleared as soon as it is valid; until then its
  // message follows what is wrong now (empty, then a malformed address).
  function clearInvalid(e: React.FormEvent<HTMLFormElement>) {
    const t = e.target as Control;
    if (t.getAttribute("aria-invalid") !== "true" || !t.validity) return;
    if (t.validity.valid) {
      t.removeAttribute("aria-invalid");
      setErrors((prev) => {
        const next = { ...prev };
        delete next[t.name];
        return next;
      });
    } else {
      const message = messageFor(t);
      setErrors((prev) => (prev[t.name] === message ? prev : { ...prev, [t.name]: message }));
    }
  }

  /** aria-describedby for a field: its written error, while it has one. */
  const describe = (name: string) => (errors[name] ? errorId(name) : undefined);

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

              <p className="small text-ink-3 sm:col-span-2">Fields marked * are required.</p>

              <div>
                <label className="block">
                  <span className="field-label">Full name<Req /></span>
                  <input name="name" required autoComplete="name" aria-describedby={describe("name")} className="field" />
                </label>
                <FieldError name="name" message={errors.name} />
              </div>
              <div>
                <label className="block">
                  <span className="field-label">Company<Req /></span>
                  <input name="company" required autoComplete="organization" aria-describedby={describe("company")} className="field" />
                </label>
                <FieldError name="company" message={errors.company} />
              </div>
              <div>
                <label className="block">
                  <span className="field-label">Email<Req /></span>
                  <input name="email" type="email" required autoComplete="email" aria-describedby={describe("email")} className="field" />
                </label>
                <FieldError name="email" message={errors.email} />
              </div>
              <label className="block">
                <span className="field-label">Telephone</span>
                <input name="phone" type="tel" autoComplete="tel" className="field" />
              </label>

              <Select name="role" label="Your role" options={inquiry.roles} required error={errors.role} />
              <div>
                <label className="block">
                  <span className="field-label">Project location<Req /></span>
                  <input name="location" required placeholder="City or address" aria-describedby={describe("location")} className="field" />
                </label>
                <FieldError name="location" message={errors.location} />
              </div>
              <Select name="projectType" label="Project type" options={inquiry.projectTypes} required defaultValue={defaultType} error={errors.projectType} />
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
