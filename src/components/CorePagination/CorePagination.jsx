import "./CorePagination.css";

/** Controlled presentation only. The caller owns data, pagination and fetching. */
export function CorePagination({ page = 0, hasNext, onPageChange, disabled = false, label = "Pagination", totalElements, totalPages,
  pageSize, className = "", previousLabel = "Previous", nextLabel = "Next", recordLabel = "records" }) {
  const pages = Number.isFinite(totalPages) ? Math.max(1, totalPages)
    : Number.isFinite(totalElements) && pageSize > 0 ? Math.max(1, Math.ceil(totalElements / pageSize)) : undefined;
  const next = typeof hasNext === "boolean" ? hasNext : Number.isFinite(pages) && page + 1 < pages;
  return <nav className={["fe-pagination", "fe-table__pagination", className].filter(Boolean).join(" ")} aria-label={label}>
    <span className="fe-table__page-info" aria-live="polite">Page <strong>{page + 1}</strong>{Number.isFinite(pages) && <> of {pages}</>}{Number.isFinite(totalElements) && <> · {totalElements} {recordLabel}</>}</span>
    <div className="fe-pagination__actions">
      <button type="button" className="fe-table__page-btn" disabled={disabled || page <= 0} onClick={() => onPageChange(page - 1)}>{previousLabel}</button>
      <button type="button" className="fe-table__page-btn" disabled={disabled || !next} onClick={() => onPageChange(page + 1)}>{nextLabel}</button>
    </div>
  </nav>;
}
