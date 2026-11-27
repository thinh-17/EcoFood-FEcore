import { useId } from "react";
import "./CoreNotFoundState.css";

/** Router independent: navigation actions belong to the consuming app. */
export function CoreNotFoundState({ title = "This page could not be found", description = "The link may have changed, or the page is no longer available. Let's get you back to your workspace.", actions, className = "" }) {
  const titleId = useId();
  return <section className={["fe-not-found", className].filter(Boolean).join(" ")} aria-labelledby={titleId}>
    <div className="fe-not-found__art" aria-hidden="true"><span>404</span><svg viewBox="0 0 80 88" fill="none"><path d="M15 5h32l18 18v43H15z" /><path d="M47 5v18h18M26 36h24M26 46h12" /><circle cx="52" cy="62" r="14" /><path d="m62 73 12 12M48 62h8" /></svg></div>
    <span className="fe-not-found__eyebrow">PAGE NOT FOUND</span>
    <h1 id={titleId}>{title}</h1>
    <p>{description}</p>
    {actions && <div className="fe-not-found__actions">{actions}</div>}
  </section>;
}
