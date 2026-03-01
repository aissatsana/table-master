import { useState } from 'react';

import { fetchProductByArticle } from '@/shared/api';
import { DeleteIcon } from '@/shared/icons';
import { generateRowId } from '@/shared/lib/index';

import styles from './styles.module.scss';

const CHECK = '✓';
const CROSS = '✗';

/**
 * Таблица товаров — намеренно неоптимизированная версия
 * Пустая таблица, кнопка «Добавить товар» добавляет строку; в строке — инпут артикула и кнопка «Получить».
 * Задачи: см. ТЗ.md в корне проекта.
 */
function ProductsTable() {
  const [rows, setRows] = useState([]);

  function handleAddRow() {
    setRows([...rows, { rowId: generateRowId(), article: '', loading: false }]);
  }

  function handleArticleChange(rowId, value) {
    setRows(
      rows.map((r) => (r.rowId === rowId ? { ...r, article: value } : r)),
    );
  }

  function handleGet(rowId) {
    const row = rows.find((r) => r.rowId === rowId);
    if (!row || row.loading) return;
    setRows(rows.map((r) => (r.rowId === rowId ? { ...r, loading: true } : r)));
    fetchProductByArticle(row.article)
      .then((product) => {
        setRows((prev) =>
          prev.map((r) =>
            r.rowId === rowId
              ? {
                  ...r,
                  ...product,
                  rowId,
                  loading: false,
                  article: row.article,
                }
              : r,
          ),
        );
      })
      .catch((err) => {
        alert(err.message);
        setRows((prev) =>
          prev.map((r) => (r.rowId === rowId ? { ...r, loading: false } : r)),
        );
      });
  }

  function handleQuantityChange(rowId, value) {
    setRows(
      rows.map((r) =>
        r.rowId === rowId ? { ...r, quantity: Number(value) || 0 } : r,
      ),
    );
  }

  function handleDeleteRow(rowId) {
    if (!rowId) return;
    setRows((rows) => rows.filter((r) => r.rowId !== rowId));
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.toolbar}>
        <button type="button" className={styles.addBtn} onClick={handleAddRow}>
          Добавить товар
        </button>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead className={styles.thead}>
            <tr>
              <th>Артикул</th>
              <th>Название товара</th>
              <th>Кратность</th>
              <th>Цена</th>
              <th>Кол-во</th>
              <th>Ошибка по кратности</th>
              <th>Ошибка дубликатов</th>
              <th>Удалить строку</th>
            </tr>
          </thead>
          <tbody className={styles.tbody}>
            {rows.map((r) => (
              <tr key={r.rowId}>
                <td className={`${styles.cell} ${styles.articleCell}`}>
                  <div className={styles.articleRow}>
                    <input
                      type="text"
                      placeholder="Артикул"
                      value={r.article ?? ''}
                      onChange={(e) =>
                        handleArticleChange(r.rowId, e.target.value)
                      }
                      className={styles.input}
                    />
                    <button
                      type="button"
                      className={styles.getBtn}
                      onClick={() => handleGet(r.rowId)}
                      disabled={r.loading}
                    >
                      {r.loading ? (
                        <span className={styles.spinner} aria-hidden />
                      ) : (
                        'Получить'
                      )}
                    </button>
                  </div>
                </td>
                <td className={styles.cell}>{r.name ?? '—'}</td>
                <td className={styles.cell}>{r.multiplicity ?? '—'}</td>
                <td className={styles.cell}>{r.price ?? '—'}</td>
                <td className={styles.cell}>
                  {r.quantity != null ? (
                    <input
                      type="number"
                      min="0"
                      value={r.quantity}
                      onChange={(e) =>
                        handleQuantityChange(r.rowId, e.target.value)
                      }
                      className={styles.inputQuantity}
                    />
                  ) : (
                    <span className={styles.empty}>—</span>
                  )}
                </td>
                <td className={`${styles.cell} ${styles.cellCenter}`}>
                  <span className={styles.empty}>—</span>
                </td>
                <td className={`${styles.cell} ${styles.cellCenter}`}>
                  <span className={styles.empty}>—</span>
                </td>

                <td className={`${styles.cell} ${styles.cellCenter}`}>
                  <button
                    className={styles.deleteBtn}
                    type="button"
                    onClick={() => handleDeleteRow(r.rowId)}
                  >
                    <DeleteIcon />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {rows.length === 0 && (
        <p className={styles.placeholder}>
          Нажмите «Добавить товар», затем введите артикул в строке и нажмите
          «Получить»
        </p>
      )}
    </div>
  );
}

export default ProductsTable;
