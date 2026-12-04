import { Fragment } from "react";

/**
 * Splits text into words, each inside an overflow mask, so words can rise into
 * place. The words themselves are the text (no hidden duplicate), so headings
 * read once to search engines and screen readers alike.
 * Animate the inner spans via the `data-word` attribute.
 */
export default function Split({ text, className = "", offset = 0 }: { text: string; className?: string; offset?: number }) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
            <span data-word className="inline-block will-change-transform" style={{ ["--i" as string]: offset + i }}>{w}</span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </span>
  );
}
