import "./CoreTabs.css";

/**
 * Just the tab bar (underline-active-tab style, matching DCMP's own tabbed
 * dialogs) — headless like CoreTable: it doesn't render tab content itself,
 * the consumer switches what it renders based on `activeId`.
 */
export function CoreTabs({ tabs, activeId, onChange, className = "" }) {
  return (
    <div className={`fe-tabs ${className}`} role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={tab.id === activeId}
          className={`fe-tabs__tab ${tab.id === activeId ? "fe-tabs__tab--active" : ""}`}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
