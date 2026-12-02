import { Fragment } from "react";

/**
 * Splits text into words, each inside an overflow mask, so words can rise into
 * place. Rendered on the server, so the text is real, selectable and indexable.
 * Animate the inner spans via the `data-word` attribute.
 */
export default function Split({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text} role="text">
      {words.map((w, i) => (
        <Fragment key={i}>
          <span aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
            <span data-word className="inline-block will-change-transform">{w}</span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </span>
  );
}
