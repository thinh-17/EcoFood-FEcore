import "./CoreSelect.css";

/**
 * Plain single-select dropdown — a thin, consistently-styled wrapper around
 * the native <select> (grey hover/focus chrome matching the rest of the
 * design system), not a custom listbox. For a dropdown that needs multiple
 * selections with checkboxes and search, see CoreMultiSelect instead.
 */
export function CoreSelect({ value, onChange, options, placeholder, disabled = false, className = "" }) {
  return (
    <select
      className={`fe-select ${className}`}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      disabled={disabled}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
