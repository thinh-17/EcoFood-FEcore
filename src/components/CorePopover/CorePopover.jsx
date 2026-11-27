import { useEffect, useId, useRef } from "react";
import "./CorePopover.css";

/** Controlled, anchored popup. The caller owns its trigger and data. */
export function CorePopover({ open, onClose, triggerRef, title, description, headerActions, footer, children, className = "", closeLabel = "Close popup" }) {
  const panel = useRef(null);
  const titleId = useId();
  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector("button:not(:disabled), a[href]")?.focus();
    function outside(event) {
      if (event.target.closest?.("[data-core-feedback]")) return;
      if (!panel.current?.contains(event.target) && !triggerRef?.current?.contains(event.target)) onClose();
    }
    function keyboard(event) {
      if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); onClose(); triggerRef?.current?.focus(); }
      if (event.key !== "Tab") return;
      const elements = [...panel.current.querySelectorAll('button:not(:disabled), a[href], [tabindex="0"]')];
      if (event.shiftKey && document.activeElement === elements[0]) { event.preventDefault(); elements.at(-1)?.focus(); }
      else if (!event.shiftKey && document.activeElement === elements.at(-1)) { event.preventDefault(); elements[0]?.focus(); }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", keyboard, true);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", keyboard, true); };
  }, [open, onClose, triggerRef]);
  if (!open) return null;
  return <section ref={panel} className={["fe-popover", className].filter(Boolean).join(" ")} role="dialog" aria-labelledby={titleId}>
    <header className="fe-popover__header"><div><h2 id={titleId}>{title}</h2>{description && <p>{description}</p>}</div>{headerActions}
      <button type="button" className="fe-popover__close" aria-label={closeLabel} onClick={() => { onClose(); triggerRef?.current?.focus(); }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" /></svg></button>
    </header>
    <div className="fe-popover__body">{children}</div>
    {footer && <footer className="fe-popover__footer">{footer}</footer>}
  </section>;
}
