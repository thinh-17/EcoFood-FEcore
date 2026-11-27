import "./CoreLoadingState.css";

/** Presentation only: the caller controls fetching, scope and visibility. */
export function CoreLoadingState({ title = "Loading your data", description = "Please wait while we prepare everything for you.", variant = "section", className = "" }) {
  const inline = variant === "inline";
  const Container = inline ? "span" : "div";
  return <Container className={["fe-loading", `fe-loading--${variant}`, className].filter(Boolean).join(" ")} role="status" aria-live="polite" aria-atomic="true">
    <span className="fe-loading__indicator" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" /><path d="M12 3a9 9 0 0 1 9 9" /></svg></span>
    <span className="fe-loading__copy"><span className="fe-loading__title">{title}</span>{!inline && description && <span className="fe-loading__description">{description}</span>}</span>
    {!inline && <div className="fe-loading__preview" aria-hidden="true"><span /><span /><span /></div>}
  </Container>;
}
