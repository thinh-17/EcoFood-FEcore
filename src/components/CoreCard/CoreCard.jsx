import "./CoreCard.css";

/**
 * The white, rounded, bordered "section" wrapper every page in this app
 * uses to group related content — lifted out of TenantOnboardingPage's own
 * page-specific CSS (it had this exact look as `.tob-section`, just not
 * reusable). Use this instead of hand-rolling the same card chrome again.
 */
export function CoreCard({ title, description, children, className = "" }) {
  return (
    <section className={`fe-card ${className}`}>
      {title && <h2 className="fe-card__title">{title}</h2>}
      {description && <p className="fe-card__description">{description}</p>}
      {children}
    </section>
  );
}
