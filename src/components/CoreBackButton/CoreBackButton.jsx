import "./CoreBackButton.css";

/** Router independent: pass a router Link through `as` in the consuming app. */
export function CoreBackButton({ as: Component = "button", children = "Back", className = "", disabled = false, onClick, ...props }) {
  const nativeButton = Component === "button";
  return <Component {...props} type={nativeButton ? "button" : undefined}
    disabled={nativeButton ? disabled : undefined} aria-disabled={!nativeButton && disabled ? true : undefined}
    tabIndex={!nativeButton && disabled ? -1 : props.tabIndex}
    className={["fe-back-button", className].filter(Boolean).join(" ")}
    onClick={(event) => { if (disabled) { event.preventDefault(); return; } onClick?.(event); }}>
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 5-7 7 7 7M5 12h14" /></svg>
    <span>{children}</span>
  </Component>;
}
