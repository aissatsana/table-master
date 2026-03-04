import { memo } from 'react';

import { DeleteIcon } from '@/shared/icons';

import { ArticleCell } from './ArticleCell';
import { QuantityCell } from './QuantityCell';
import { StatusCell } from './StatusCell';

import styles from '../styles.module.scss';

function TableRowInner({
  row,
  multiplicityError,
  duplicateError,
  getRow,
  onQuantityChange,
  onDeleteClick,
}) {
  const { rowId, loading, name, multiplicity, price, quantity } = row;

  return (
    <tr
      className={
        duplicateError || multiplicityError ? styles.errorHighlight : ''
      }
    >
      <ArticleCell
        placeholder="Артикул"
        loading={loading}
        onSubmit={(value) => getRow(rowId, value)}
      />

      <td className={styles.cell}>{name ?? '—'}</td>
      <td className={styles.cell}>{multiplicity ?? '—'}</td>
      <td className={styles.cell}>{price ?? '—'}</td>

      <QuantityCell
        value={quantity}
        onChange={(e) => onQuantityChange(rowId, e.target.value)}
      />
      <StatusCell isEmpty={Boolean(name)} hasError={multiplicityError} />
      <StatusCell isEmpty={Boolean(name)} hasError={duplicateError} />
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

export const TableRow = memo(TableRowInner);
