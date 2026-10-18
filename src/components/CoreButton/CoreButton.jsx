import "./CoreButton.css";

export function CoreButton({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  ...props
}) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading}
      className={[
        "fe-button",
        `fe-button--${variant}`,
        `fe-button--${size}`,
        className,
      ].filter(Boolean).join(" ")}
    >
      {loading ? "Đang xử lý..." : children}
    </button>
  );
}