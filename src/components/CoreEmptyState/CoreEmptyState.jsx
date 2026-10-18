import "./CoreEmptyState.css";

export function CoreEmptyState({
  icon: Icon,
  title = "Chưa có dữ liệu",
  description,
  children,
  className = "",
}) {
  return (
    <section className={`fe-empty ${className}`}>
      {Icon && (
        <span className="fe-empty__icon">
          <Icon size={28} aria-hidden="true" />
        </span>
      )}

      <h2 className="fe-empty__title">
        {title}
      </h2>

      {description && (
        <p className="fe-empty__description">
          {description}
        </p>
      )}

      {children && (
        <div className="fe-empty__actions">
          {children}
        </div>
      )}
    </section>
  );
}