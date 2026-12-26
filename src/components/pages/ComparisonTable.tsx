import styles from "./pages.module.css";

type Comparison = {
  title: string;
  columns: string[];
  rows: [label: string, col1: string, col2: string][];
};

/**
 * Two-option comparison used on service and guide pages.
 *
 * Wide screens get a normal table in a scroll region that keyboard users can
 * focus and scroll. Under 640px each row becomes a card and every value is
 * labelled with its column name (data-label), so nothing is clipped. The
 * explicit ARIA roles keep it a table for screen readers even when CSS
 * changes its display.
 */
export default function ComparisonTable({ comparison }: { comparison: Comparison }) {
  const [, ...valueColumns] = comparison.columns;
  return (
    <div className={styles.tableWrap} role="region" aria-label={comparison.title} tabIndex={0}>
      <table className={styles.comparisonTable} role="table">
        <thead role="rowgroup">
          <tr role="row">
            {comparison.columns.map((col) => (
              <th key={col} scope="col" role="columnheader">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {comparison.rows.map(([label, ...values]) => (
            <tr key={label} role="row">
              <th scope="row" role="rowheader">
                {label}
              </th>
              {values.map((value, i) => (
                <td key={i} role="cell" data-label={valueColumns[i]}>
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
