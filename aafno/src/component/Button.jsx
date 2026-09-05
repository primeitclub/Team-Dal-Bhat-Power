const VARIANTS = {
  primary:
    "bg-brand-700 text-white shadow-[0_6px_15px_rgba(98,70,234,0.22)] hover:bg-brand-800",
  outline: "bg-white text-brand-700 border border-ink-300 hover:bg-brand-50",
  ghost: "bg-white text-ink-700 border border-ink-300 hover:bg-ink-50",
  success:
    "bg-success-600 text-white shadow-[0_6px_15px_rgba(22,163,74,0.22)] hover:bg-success-700",
};

const SIZES = {
  md: "py-2.5 px-4 text-sm",
  lg: "py-3.5 px-5 text-[15px]",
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
      className={`inline-flex items-center justify-center gap-2 rounded-full font-bold leading-none
        transition disabled:opacity-50 disabled:cursor-not-allowed
        ${VARIANTS[variant]} ${SIZES[size]} ${block ? "w-full" : ""} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
