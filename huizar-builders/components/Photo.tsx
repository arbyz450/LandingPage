type Props = {
  src: string;
  label?: string;
  className?: string;
  children?: React.ReactNode;
};

/**
 * Full-bleed photograph as a CSS background. If the file is missing, the
 * layered gradient underneath shows instead, so the layout never breaks.
 */
export default function Photo({ src, label, className = "", children }: Props) {
  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label}
      className={`photo ${className}`}
      style={{
        backgroundImage: `url(${src}), radial-gradient(120% 80% at 70% 20%, #3a342c 0%, #1b1916 55%, #0f0e0c 100%)`,
      }}
    >
      {children}
    </div>
  );
}
