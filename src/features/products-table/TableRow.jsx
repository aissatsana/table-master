import { memo } from 'react';

import { DeleteIcon } from '@/shared/icons';

import styles from './styles.module.scss';
const CHECK = '✓';
const CROSS = '✗';

function TableRow({
  row,
  onInputChange,
  onGetClick,
  onQuantityChange,
  onDeleteClick,
}) {
  const {
    article,
    rowId,
    loading,
    name,
    multiplicity,
    price,
    quantity,
    duplicateError,
    multiplicityError,
  } = row;
  return (
    <tr
      className={
        (duplicateError || multiplicityError) && `${styles.errorHighlight}`
      }
    >
      <td className={`${styles.cell} ${styles.articleCell}`}>
        <div className={styles.articleRow}>
          <input
            type="text"
            placeholder="Артикул"
            value={article ?? ''}
            onChange={(e) => onInputChange(rowId, e.target.value)}
            className={styles.input}
          />
          <button
            type="button"
            className={styles.getBtn}
            onClick={() => onGetClick(rowId)}
            disabled={loading}
          >
            {loading ? (
              <span className={styles.spinner} aria-hidden />
            ) : (
              'Получить'
            )}
          </button>
        </div>
      </td>

      <td className={styles.cell}>{name ?? '—'}</td>
      <td className={styles.cell}>{multiplicity ?? '—'}</td>
      <td className={styles.cell}>{price ?? '—'}</td>
      <td className={styles.cell}>
        {quantity != null ? (
          <input
            type="number"
            min="0"
            value={quantity}
            onChange={(e) => onQuantityChange(rowId, e.target.value)}
            className={styles.inputQuantity}
          />
        ) : (
          <span className={styles.empty}>—</span>
        )}
      </td>
      <td className={`${styles.cell} ${styles.cellCenter}`}>
        {name ? (
          <span
            className={
              multiplicityError ? `${styles.error}` : `${styles.valid}`
            }
          >
            {multiplicityError ? CROSS : CHECK}
          </span>
        ) : (
          <span className={styles.empty}>—</span>
        )}
      </td>
      <td className={`${styles.cell} ${styles.cellCenter}`}>
        {name ? (
          <span
            className={duplicateError ? `${styles.error}` : `${styles.valid}`}
          >
            {duplicateError ? CROSS : CHECK}
          </span>
        ) : (
          <span className={styles.empty}>—</span>
        )}
      </td>
      <td className={`${styles.cell} ${styles.cellCenter}`}>
        <button
          className={styles.deleteBtn}
          type="button"
          onClick={() => onDeleteClick(rowId)}
        >
          <DeleteIcon />
        </button>
      </td>
    </tr>
  );
}

export default memo(TableRow);
