import { useEffect, useRef, useState } from "react";

import "./CoreMultiSelect.css";

/**
 * Checkbox multi-select dropdown: a trigger showing the selected options
 * joined by comma, opening a searchable checkbox list panel (mirrors DCMP's
 * own role picker — see assign.jpeg). Closes on outside click or Escape.
 *
 * selected/onChange carry plain option VALUES (e.g. role ids), not the
 * option objects themselves — same convention a native multi-select's
 * value array would use.
 */
export function CoreMultiSelect({
  options,
  selected,
  onChange,
  placeholder = "Select...",
  searchPlaceholder = "Search...",
  disabled = false,
  className = "",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef(null);

  useEffect(() => {
    function handlePointerDown(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const filteredOptions = options.filter((option) => option.label.toLowerCase().includes(query.toLowerCase()));
  const selectedLabels = options.filter((option) => selected.includes(option.value)).map((option) => option.label);

  function toggleOption(value) {
    onChange(selected.includes(value) ? selected.filter((candidate) => candidate !== value) : [...selected, value]);
  }

  return (
    <div className={`fe-multiselect ${className}`} ref={containerRef}>
      <button
        type="button"
        className="fe-multiselect__trigger"
        onClick={() => setIsOpen((previous) => !previous)}
        disabled={disabled}
      >
        <span className="fe-multiselect__trigger-text">
          {selectedLabels.length > 0 ? selectedLabels.join(", ") : placeholder}
        </span>
        <svg className="fe-multiselect__chevron" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
          <path d="M5 7l5 5 5-5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {isOpen && !disabled && (
        <div className="fe-multiselect__panel">
          <input
            className="fe-multiselect__search"
            type="text"
            placeholder={searchPlaceholder}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            autoFocus
          />

          <div className="fe-multiselect__list">
            {filteredOptions.length === 0 && <div className="fe-multiselect__empty">No matches</div>}

            {filteredOptions.map((option) => {
              const checked = selected.includes(option.value);
              return (
                <label
                  key={option.value}
                  className={`fe-multiselect__option${checked ? " fe-multiselect__option--checked" : ""}`}
                >
                  <input type="checkbox" checked={checked} onChange={() => toggleOption(option.value)} />
                  <span>{option.label}</span>
                </label>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
