import { Fragment } from "react";

/** Renders *starred* passages of a line in italic. */
export function withItalics(text: string) {
  return text.split(/(\*[^*]+\*)/g).filter(Boolean).map((part, i) =>
    part.startsWith("*") && part.endsWith("*")
      ? <em key={i} className="italic">{part.slice(1, -1)}</em>
      : <Fragment key={i}>{part}</Fragment>
  );
}

/** The plain text of a set of lines, without the italic markers. */
export const plain = (lines: string[]) => lines.join(" ").replace(/\*/g, "");

/**
 * A title set as separate lines, each inside a mask, so the lines can rise
 * into place one after another. The lines are the real text: headings read
 * once, in order, to search engines and screen readers. Animate the inner
 * spans through their `data-line` attribute; `offset` staggers CSS delays.
 */
export default function Lines({ lines, offset = 0 }: { lines: string[]; offset?: number }) {
  return (
    <>
      {lines.map((l, i) => (
        <Fragment key={i}>
          <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
            {/* A line that has to wrap breaks into even halves, not a long
                line and a word left over. */}
            <span data-line className="block will-change-transform [text-wrap:balance]" style={{ ["--i" as string]: offset + i }}>
              {withItalics(l)}
            </span>
          </span>
          {i < lines.length - 1 && " "}
        </Fragment>
      ))}
    </>
  );
}

/**
 * Breaks a name into title lines with the last part in italic:
 * "Office Renovation & Repositioning" -> ["Office Renovation &", "*Repositioning*"].
 * The "&" is tied to the word before it by a no-break space, so a first line
 * that wraps never leaves it on a line of its own.
 */
export function titleLines(name: string): string[] {
  const amp = name.indexOf(" & ");
  if (amp > 0) return [`${name.slice(0, amp)}\u00a0&`, `*${name.slice(amp + 3)}*`];
  const words = name.split(" ");
  if (words.length === 1) return [`*${name}*`];
  return [words.slice(0, -1).join(" "), `*${words[words.length - 1]}*`];
}
