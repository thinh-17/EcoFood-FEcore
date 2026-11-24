import "./CoreToggle.css";

/**
 * A boolean on/off control styled as a slide toggle (e.g. a configurable
 * field's "Required" flag) — a plain checkbox reads as a form field, this
 * reads as a live setting, same distinction DCMP's own slide toggle makes.
 */
export function CoreToggle({ checked, onChange, disabled = false, label, className = "" }) {
  return (
    <label className={`fe-toggle ${disabled ? "fe-toggle--disabled" : ""} ${className}`}>
      <input
        type="checkbox"
        role="switch"
        checked={!!checked}
        disabled={disabled}
        onChange={(event) => onChange?.(event.target.checked)}
      />
      <span className="fe-toggle__track" aria-hidden="true">
        <span className="fe-toggle__thumb" />
      </span>
      {label && <span className="fe-toggle__label">{label}</span>}
    </label>
  );
}
