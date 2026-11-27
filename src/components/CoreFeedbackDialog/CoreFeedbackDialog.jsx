import { useEffect, useId, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { CoreModal } from "../CoreModal/CoreModal.jsx";
import { CoreButton } from "../CoreButton/CoreButton.jsx";
import "./CoreFeedbackDialog.css";

/** Presentation only; no HTTP codes, application messages or business actions. */
export function CoreFeedbackDialog({ isOpen, onClose, title, tone = "error", children, dismissLabel = "Got it" }) {
  const root = useRef(null);
  const closeRef = useRef(onClose);
  const descriptionId = useId();
  useLayoutEffect(() => { closeRef.current = onClose; }, [onClose]);
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    const background = [...document.body.children].filter(element => element !== root.current && element instanceof HTMLElement);
    const inert = background.map(element => element.inert);
    background.forEach(element => { element.inert = true; });
    document.body.style.overflow = "hidden";
    root.current?.querySelector("button:not(:disabled)")?.focus();
    function keyboard(event) {
      if (event.key === "Escape") { event.preventDefault(); event.stopImmediatePropagation(); closeRef.current?.(); }
      if (event.key !== "Tab") return;
      const elements = [...root.current.querySelectorAll('button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]')].filter(element => element.getClientRects().length);
      if (!elements.length) { event.preventDefault(); return; }
      if (event.shiftKey && document.activeElement === elements[0]) { event.preventDefault(); elements.at(-1)?.focus(); }
      else if (!event.shiftKey && document.activeElement === elements.at(-1)) { event.preventDefault(); elements[0]?.focus(); }
    }
    window.addEventListener("keydown", keyboard, true);
    return () => {
      window.removeEventListener("keydown", keyboard, true);
      document.body.style.overflow = overflow;
      background.forEach((element,index) => { element.inert = inert[index]; });
      if (previous?.isConnected && !previous.closest("[inert]")) previous.focus();
    };
  }, [isOpen]);
  if (!isOpen || typeof document === "undefined") return null;
  const warning = tone === "warning";
  return createPortal(<div ref={root} data-core-feedback className={`fe-feedback-root fe-feedback-root--${warning ? "warning" : "error"}`}>
    <CoreModal isOpen onClose={onClose} title={title || (warning ? "Warning" : "Error")} size="sm" role="alertdialog" descriptionId={descriptionId} className="fe-feedback-dialog"
      footer={<CoreButton onClick={onClose}>{dismissLabel}</CoreButton>}>
      <span className="fe-feedback-dialog__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{warning ? <path d="m12 3 10 18H2L12 3Z" /> : <circle cx="12" cy="12" r="9" />}<path d="M12 8v5m0 3v.2" /></svg></span>
      <div id={descriptionId} className="fe-feedback-dialog__message">{children}</div>
    </CoreModal>
  </div>, document.body);
}
