import { flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";

import { CoreEmptyState } from "../CoreEmptyState/CoreEmptyState.jsx";
import "./CoreTable.css";

/**
 * Headless-table wrapper (via @tanstack/react-table) for server-driven
 * listings — pagination and sorting are always "manual": this component
 * never slices/sorts `data` itself, it only renders the current page and
 * reports page/sort intent back via onPageChange/onSortChange, the same way
 * every "directory"-style backend endpoint in this project already works
 * (page/size/sort/search query params).
 *
 * A column is sortable when its columnDef sets meta: { sortable: true },
 * optionally with meta.sortField when the field sent to the backend differs
 * from the column's id.
 *
 * onRowClick, when provided, is called with the row's own data object
 * (row.original — the exact element from the `data` array, not a cell
 * value) when a body row is clicked — mirrors DCMP's own click-a-row
 * table pattern (its Angular TableComponent's `viewItem` emitter), where
 * the consumer typically uses the clicked row's id to fetch full detail
 * for a popup rather than relying on the list row's own (often leaner)
 * shape.
 */
export function CoreTable({
  columns,
  data,
  loading = false,
  page = 0,
  pageSize = 20,
  totalElements = 0,
  sort,
  onSortChange,
  onPageChange,
  onRowClick,
  emptyTitle = "No data found",
  emptyDescription,
  className = "",
}) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualSorting: true,
    manualPagination: true,
  });

  const totalPages = pageSize > 0 ? Math.max(1, Math.ceil(totalElements / pageSize)) : 1;
  const rows = table.getRowModel().rows;

  function handleHeaderClick(column) {
    if (!column.columnDef.meta?.sortable || !onSortChange) {
      return;
    }
    const field = column.columnDef.meta.sortField ?? column.id;
    const direction = sort?.field === field && sort?.direction === "asc" ? "desc" : "asc";
    onSortChange({ field, direction });
  }

  return (
    <div className={`fe-table-wrap ${className}`}>
      <table className="fe-table">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                const sortable = Boolean(header.column.columnDef.meta?.sortable);
                const field = header.column.columnDef.meta?.sortField ?? header.column.id;
                const isActive = sortable && sort?.field === field;
                return (
                  <th
                    key={header.id}
                    className={[
                      "fe-table__th",
                      sortable ? "fe-table__th--sortable" : "",
                      isActive ? `fe-table__th--${sort.direction}` : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    onClick={() => handleHeaderClick(header.column)}
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                );
              })}
            </tr>
          ))}
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td className="fe-table__status" colSpan={columns.length}>
                Loading…
              </td>
            </tr>
          ) : rows.length === 0 ? (
            <tr>
              <td className="fe-table__status" colSpan={columns.length}>
                <CoreEmptyState title={emptyTitle} description={emptyDescription} />
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr
                key={row.id}
                className={onRowClick ? "fe-table__tr--clickable" : ""}
                onClick={onRowClick ? () => onRowClick(row.original) : undefined}
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="fe-table__td">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>

      {onPageChange && (
        <div className="fe-table__pagination">
          <button
            type="button"
            className="fe-table__page-btn"
            disabled={page <= 0}
            onClick={() => onPageChange(page - 1)}
          >
            Prev
          </button>
          <span className="fe-table__page-info">
            Page {page + 1} / {totalPages} · {totalElements} total
          </span>
          <button
            type="button"
            className="fe-table__page-btn"
            disabled={page + 1 >= totalPages}
            onClick={() => onPageChange(page + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
