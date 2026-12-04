import styles from "./Media.module.css";

/**
 * The box class for a media slot. A caller's absolute/fixed/sticky positioning
 * is kept; otherwise the box is `relative`, as next/image `fill` needs. Pictures
 * are frameless (no radius), and the navy shows while anything loads.
 */
export function boxClass(className = "") {
  const positioned = /(^|\s)(absolute|fixed|sticky)(\s|$)/.test(className);
  return `${positioned ? "" : "relative "}overflow-hidden bg-navy-900 ${className}`.trim();
}

/**
 * The small label inside the box, top-right: "(Representative image)" on stock
 * media (white over a soft navy corner, at least 4.5:1 on any picture) or
 * "(Illustrative drawing)" on a drawing (white/60 on navy, 7:1).
 */
export function Tag({ label, onMedia }: { label: string; onMedia: boolean }) {
  return (
    <>
      {onMedia && <span aria-hidden="true" className={styles.tagScrim} />}
      <span
        className={`caps pointer-events-none absolute right-4 top-4 z-[2] max-w-[calc(100%-2rem)] text-right font-sans text-[0.75rem] font-semibold uppercase leading-[1.4] tracking-[0.16em] md:right-6 md:top-6 md:max-w-[calc(100%-3rem)] lg:right-8 lg:top-8 lg:max-w-[calc(100%-4rem)] ${
          onMedia ? "text-white/90" : "text-white/60"
        }`}
      >
        {label}
      </span>
    </>
  );
}
