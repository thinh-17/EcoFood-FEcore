import { useState } from "react";
import "./CoreExpansionPanel.css";

/**
 * The "bold title + chevron, click to collapse/expand" section chrome
 * DCMP's own dm-expansion-panel uses (General Information, Policyholder,
 * Preview, ...) — a plain white bordered card whose body toggles open.
 * Uncontrolled by default (`defaultExpanded`); pass `expanded`/`onToggle`
 * to control it from the parent instead.
 */
export function CoreExpansionPanel({
  title,
  defaultExpanded = false,
  expanded: controlledExpanded,
  onToggle,
  children,
  className = "",
}) {
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
  const isControlled = controlledExpanded !== undefined;
  const expanded = isControlled ? controlledExpanded : internalExpanded;

  function toggle() {
    if (isControlled) onToggle?.(!expanded);
    else setInternalExpanded((e) => !e);
  }

  return (
    <section className={`fe-expansion-panel ${className}`}>
      <button
        type="button"
        className="fe-expansion-panel__header"
        aria-expanded={expanded}
        onClick={toggle}
      >
        <span className="fe-expansion-panel__title">{title}</span>
        <svg
          className={`fe-expansion-panel__chevron${expanded ? " fe-expansion-panel__chevron--expanded" : ""}`}
          viewBox="0 0 20 20"
          width="18"
          height="18"
          aria-hidden="true"
        >
          <path d="M5 7l5 5 5-5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {expanded && <div className="fe-expansion-panel__body">{children}</div>}
    </section>
  );
}
