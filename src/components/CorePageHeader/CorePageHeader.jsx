import "./CorePageHeader.css";

export function CorePageHeader({
  eyebrow,
  title,
  description,
  aside,
  className = "",
}) {
  return (
    <header className={`fe-page-header ${className}`}>
      <div className="fe-page-header__content">
        {eyebrow && (
          <span className="fe-page-header__eyebrow">
            {eyebrow}
          </span>
        )}

        <h1 className="fe-page-header__title">
          {title}
        </h1>

        {description && (
          <p className="fe-page-header__description">
            {description}
          </p>
        )}
      </div>

      {aside && (
        <div className="fe-page-header__aside">
          {aside}
        </div>
      )}
    </header>
  );
}