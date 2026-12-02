type Props = {
  src: string;
  label?: string;
  /** Which architectural drawing shows until the real photograph exists. */
  drawing?: "elevation" | "plan";
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
};

const GRID =
  "linear-gradient(rgba(156,188,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(156,188,255,0.07) 1px, transparent 1px)";

/**
 * A photograph rendered as a layered background. If the file at `src` is
 * missing, the blueprint drawing and grid underneath show through instead.
 */
export default function Photo({ src, label, drawing = "elevation", className = "", style, children }: Props) {
  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label}
      className={`photo bg-navy-900 ${className}`}
      style={{
        backgroundImage: `url(${src}), url(/blueprints/${drawing}.svg), ${GRID}, radial-gradient(120% 90% at 70% 20%, #14305f 0%, #071630 60%, #040b18 100%)`,
        backgroundSize: "cover, cover, 80px 80px, 80px 80px, cover",
        backgroundPosition: "center",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
