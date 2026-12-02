import Link from "next/link";

export function Container({ className = "", children }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-6 md:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = "" }) {
  return (
    <p className={`font-mono text-12 uppercase tracking-[0.18em] ${className}`}>{children}</p>
  );
}

// Primary action. Red is reserved for this. 48px tall (Fitts).
export function PrimaryButton({ href, children, external, ...rest }) {
  const cls =
    "group inline-flex h-12 items-center gap-2 rounded-full bg-red px-6 text-16 font-semibold text-white transition-colors hover:bg-red-deep";
  const inner = (
    <>
      {children}
      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </>
  );
  if (external)
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls} {...rest}>
        {inner}
      </a>
    );
  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}

// Quiet text link (Hick: one primary action per view).
export function QuietLink({ href, children, external = true, className = "" }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={`inline-flex h-12 items-center gap-1 text-16 font-medium underline decoration-1 underline-offset-4 transition-colors hover:decoration-2 ${className}`}
    >
      {children}
      {external && <span aria-hidden="true">↗</span>}
    </a>
  );
}

export function Chip({ children, dark = false }) {
  return (
    <span
      className={`inline-flex h-6 items-center rounded-full border px-2 font-mono text-12 ${
        dark ? "border-line-dark text-mute-dark" : "border-line text-mute"
      }`}
    >
      {children}
    </span>
  );
}
