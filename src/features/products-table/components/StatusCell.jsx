import styles from '../styles.module.scss';
const CHECK = '✓';
const CROSS = '✗';

export function StatusCell({ isEmpty, hasError }) {
  return (
    <td className={`${styles.cell} ${styles.cellCenter}`}>
      {isEmpty ? (
        <span className={hasError ? `${styles.error}` : `${styles.valid}`}>
          {hasError ? CROSS : CHECK}
        </span>
      ) : (
        <span className={styles.empty}>—</span>
      )}
    </td>
  );
}
