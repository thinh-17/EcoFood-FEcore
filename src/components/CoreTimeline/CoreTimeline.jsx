import "./CoreTimeline.css";

/** Slots accept React nodes; no domain events, dates or API knowledge in core. */
export function CoreTimeline({ items = [], className = "", label = "Activity timeline", emptyContent = "No activity recorded yet." }) {
  if (!items.length) return <p className="fe-timeline__empty">{emptyContent}</p>;
  return <ol className={["fe-timeline", className].filter(Boolean).join(" ")} aria-label={label}>
    {items.map((item) => <li key={item.id} className={`fe-timeline__item${item.tone ? ` fe-timeline__item--${item.tone}` : ""}`}>
      <span className="fe-timeline__icon" aria-hidden="true">{item.icon}</span>
      <div className="fe-timeline__content"><div className="fe-timeline__meta"><strong>{item.title}</strong>{item.meta}</div>{item.content}</div>
    </li>)}
  </ol>;
}
