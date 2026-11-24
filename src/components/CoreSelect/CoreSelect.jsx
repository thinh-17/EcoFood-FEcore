import { useEffect, useRef, useState } from "react";

import "./CoreSelect.css";

/**
 * Single-select dropdown — a custom trigger + floating listbox panel (not a
 * native <select>, whose own popup can't be styled consistently across
 * browsers/OSes). Shares its visual language and interaction pattern
 * (trigger, chevron, floating panel, optional search, outside-click/Escape
 * to close) with CoreMultiSelect, just closing immediately on a single pick
 * instead of toggling a checkbox list.
 */
export function CoreSelect({
  value,
  onChange,
  options,
  placeholder = "Select...",
  searchPlaceholder = "Search...",
  disabled = false,
  className = "",
  searchable = false,
  clearable = false,
  ...triggerProps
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

  const selectedOption = options.find((option) => option.value === value);
  const filteredOptions = searchable
    ? options.filter((option) => option.label.toLowerCase().includes(query.toLowerCase()))
    : options;

  function choose(optionValue) {
    onChange(optionValue);
    setIsOpen(false);
    setQuery("");
  }

  return (
    <div className={`fe-select ${className}`} ref={containerRef}>
      <button
        type="button"
        {...triggerProps}
        className="fe-select__trigger"
        onClick={() => setIsOpen((previous) => !previous)}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className={`fe-select__trigger-text${selectedOption ? "" : " fe-select__trigger-text--placeholder"}`}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        {clearable && value && !disabled && (
          <span
            className="fe-select__clear"
            role="button"
            tabIndex={-1}
            aria-label="Clear selection"
            onClick={(event) => {
              event.stopPropagation();
              onChange("");
            }}
          >
            ×
          </span>
        )}
        <svg className="fe-select__chevron" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
          <path d="M5 7l5 5 5-5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {isOpen && !disabled && (
        <div className="fe-select__panel" role="listbox">
          {searchable && (
            <input
              className="fe-select__search"
              type="text"
              placeholder={searchPlaceholder}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              autoFocus
            />
          )}

          <div className="fe-select__list">
            {filteredOptions.length === 0 && <div className="fe-select__empty">No matches</div>}

            {filteredOptions.map((option) => {
              const selected = option.value === value;
              return (
                <button
                  type="button"
                  key={option.value}
                  role="option"
                  aria-selected={selected}
                  className={`fe-select__option${selected ? " fe-select__option--selected" : ""}`}
                  onClick={() => choose(option.value)}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
