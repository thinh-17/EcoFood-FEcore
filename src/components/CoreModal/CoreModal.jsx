import "./CoreModal.css";

const SIZE_CLASSES = {
  sm: "fe-modal--sm",
  md: "fe-modal--md",
  lg: "fe-modal--lg",
  xl: "fe-modal--xl",
};

/**
 * Generic popup shell — controlled, like every other component here (no
 * internal open/close state of its own). Pair it with useDisclosure for
 * that state: const modal = useDisclosure(); <CoreModal isOpen={modal.isOpen}
 * onClose={modal.close} ...>.
 *
 * size: "sm" | "md" (default) | "lg" | "xl" — pick "lg"/"xl" for anything
 * form-heavy (multiple fields, tabs); "md" suits a short confirmation or a
 * handful of read-only fields.
 */
export function CoreModal({ isOpen, onClose, title, children, footer, size = "md", className = "", role = "dialog", descriptionId }) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fe-modal-overlay" onClick={onClose}>
      <div
        className={`fe-modal ${SIZE_CLASSES[size] ?? SIZE_CLASSES.md} ${className}`}
        role={role}
        aria-modal="true"
        aria-label={title}
        aria-describedby={descriptionId}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="fe-modal__header">
          <h2 className="fe-modal__title">{title}</h2>

          <button type="button" className="fe-modal__close" aria-label="Close" onClick={onClose}>
            &times;
          </button>
        </div>

        <div className="fe-modal__body">{children}</div>

        {footer && <div className="fe-modal__footer">{footer}</div>}
      </div>
    </div>
  );
}
