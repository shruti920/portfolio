import clsx from "clsx";

export default function Badge({
  children,
  className = "",
}) {
  return (
    <span
      className={clsx(
        "inline-flex rounded-full bg-blue/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-blue",
        className
      )}
    >
      {children}
    </span>
  );
}