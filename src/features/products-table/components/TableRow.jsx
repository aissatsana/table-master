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
  onArticleChange,
  getRow,
  onQuantityChange,
  onDeleteClick,
}) {
  const { article, rowId, loading, name, multiplicity, price, quantity } = row;

  return (
    <tr
      className={
        duplicateError || multiplicityError ? styles.errorHighlight : ''
      }
    >
      <ArticleCell
        value={article}
        placeholder="Артикул"
        loading={loading}
        onChange={(e) => onArticleChange(rowId, e.target.value)}
        onSubmit={() => getRow(rowId, article)}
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
