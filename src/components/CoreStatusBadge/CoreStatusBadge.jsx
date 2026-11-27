import "./CoreStatusBadge.css";

/** Business status codes and label/tone mappings belong to the consuming app. */
export function CoreStatusBadge({ tone = "neutral", label, children, className = "", ...props }) {
  return <span {...props} className={["fe-status", `fe-status--${tone}`, className].filter(Boolean).join(" ")}>{label ?? children}</span>;
}
