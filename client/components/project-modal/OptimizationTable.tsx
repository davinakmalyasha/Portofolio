import React from "react";
import { DetailTable } from "../../types/portfolio.types";

interface OptimizationTableProps {
  table: DetailTable;
}

export default function OptimizationTable({ table }: OptimizationTableProps): React.JSX.Element {
  const lastIndex = table.columns.length - 1;

  return (
    <div className="pd-metric-block">
      <div className="pd-metric-head">
        <h4>{table.title}</h4>
        {table.description && <p>{table.description}</p>}
      </div>

      <div
        className="pd-metric-scroll"
        tabIndex={0}
        role="region"
        aria-label={table.title}
        data-lenis-prevent
      >
        <table
          className={`pd-metric-table ${table.columns.length <= 4 ? "is-compact" : ""}`.trim()}
        >
          <thead>
            <tr>
              {table.columns.map((column, index) => (
                <th
                  key={column}
                  scope="col"
                  className={index === 0 ? "is-label" : undefined}
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rowIndex) => (
              <tr key={`${row.label}-${rowIndex}`} className={row.emphasis ? "is-row-emphasis" : undefined}>
                <td className="is-label">{row.label}</td>
                {row.values.map((value, index) => {
                  const cellIndex = index + 1;
                  return (
                    <td
                      key={`${row.label}-${index}`}
                      className={
                        table.emphasisLast && cellIndex === lastIndex
                          ? "is-emphasis"
                          : undefined
                      }
                    >
                      {value}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {table.footnote && <p className="pd-metric-note">{table.footnote}</p>}
    </div>
  );
}
