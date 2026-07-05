import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";

export default function Button({
  children,
  variant = "primary",
  icon = false,
  className = "",
  ...props
}) {
  const variants = {
    primary:
      "bg-ink text-paper hover:shadow-[6px_6px_0px_#000] hover:-translate-y-1",

    outline:
      "border-2 border-ink text-ink hover:bg-ink hover:text-paper hover:shadow-[6px_6px_0px_#000] hover:-translate-y-1",

    accent:
      "bg-blue text-white hover:shadow-[6px_6px_0px_#000] hover:-translate-y-1",
  };

  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 font-semibold transition-all duration-300",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}

      {icon && (
        <ArrowUpRight
          size={18}
          className="transition-transform group-hover:translate-x-1"
        />
      )}
    </button>
  );
}