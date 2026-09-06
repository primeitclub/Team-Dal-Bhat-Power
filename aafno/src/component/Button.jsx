const VARIANTS = {
  primary: "bg-brand-700 text-white shadow-[0_6px_15px_rgba(40,106,166,0.18)] hover:bg-brand-800 active:translate-y-px",
  outline: "bg-white text-brand-700 border border-ink-300 hover:bg-brand-50 active:translate-y-px",
  ghost: "bg-white text-ink-700 border border-ink-300 hover:bg-ink-50 active:translate-y-px",
  success: "bg-success-600 text-white shadow-[0_6px_15px_rgba(35,139,120,0.18)] hover:bg-success-700",
};

const SIZES = {
  sm: "py-2 px-3 text-xs",
  md: "min-h-10 py-2.5 px-4 text-sm",
  lg: "min-h-12 py-3.5 px-5 text-[15px]",
};

/**
 * Pill-shaped action button used across Aafno.
 * `as="a"` renders a Link-style anchor when you pass `href`.
 */
export default function Button({
  children,
  variant = "primary",
  size = "md",
  block = false,
  className = "",
  as: Tag = "button",
  ...rest
}) {
  return (
    <Tag
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-bold leading-none
        transition disabled:opacity-50 disabled:cursor-not-allowed
        ${VARIANTS[variant]} ${SIZES[size]} ${block ? "w-full" : ""} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
