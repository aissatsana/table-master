import { useCallback, useState } from 'react';

import { fetchProductByArticle } from '@/shared/api';
import { generateRowId } from '@/shared/lib/index';

import TableRow from './TableRow';

import styles from './styles.module.scss';

/**
 * Таблица товаров — намеренно неоптимизированная версия
 * Пустая таблица, кнопка «Добавить товар» добавляет строку; в строке — инпут артикула и кнопка «Получить».
 * Задачи: см. ТЗ.md в корне проекта.
 */
function ProductsTable() {
  const [rows, setRows] = useState([]);

  function handleAddRow() {
    setRows((prev) => [
      ...prev,
      { rowId: generateRowId(), article: '', loading: false },
    ]);
  }

  const handleArticleChange = useCallback((rowId, value) => {
    setRows((prev) =>
      prev.map((r) => (r.rowId === rowId ? { ...r, article: value } : r)),
    );
  }, []);

  const handleGet = useCallback((rowId) => {
    if (!rowId) return;

    setRows((prev) => {
      const row = prev.find((r) => r.rowId === rowId);
      if (!row || row.loading || !row.article) return prev;

      const articleValue = row.article;

      fetchProductByArticle(articleValue)
        .then((product) => {
          setRows((prev) => {
            const updated = prev.map((r) =>
              r.rowId === rowId
                ? {
                    ...r,
                    ...product,
                    rowId,
                    loading: false,
                    article: articleValue,
                    multiplicityError:
                      product.quantity % product.multiplicity !== 0,
                    duplicateError: false,
                  }
                : r,
            );

            const duplicates = updated.filter(
              (r) => r.article === articleValue,
            );

            if (duplicates.length === 1) return updated;

            return updated.map((r) =>
              r.article === articleValue ? { ...r, duplicateError: true } : r,
            );
          });
        })
        .catch((err) => {
          alert(err.message);
          setRows((prev) =>
            prev.map((r) => (r.rowId === rowId ? { ...r, loading: false } : r)),
          );
        });

      return prev.map((r) => (r.rowId === rowId ? { ...r, loading: true } : r));
    });
  }, []);

  const handleQuantityChange = useCallback((rowId, value) => {
    if (!rowId) return;
    const typedValue = Number(value) || 0;

    setRows((prev) =>
      prev.map((r) => {
        if (r.rowId === rowId) {
          return {
            ...r,
            quantity: typedValue,
            multiplicityError: typedValue % r.multiplicity !== 0,
          };
        } else {
          return r;
        }
      }),
    );
  }, []);

  const handleDeleteRow = useCallback((rowId) => {
    if (!rowId) return;
    setRows((prev) => {
      let articleValue = '';
      const updated = prev.filter((r) => {
        if (r.rowId === rowId) {
          articleValue = r.article;
        }
        return r.rowId !== rowId;
      });

      const duplicates = updated.filter((r) => r.article === articleValue);
      if (duplicates.length === 0) return updated;
      return updated.map((r) =>
        r.article === articleValue
          ? { ...r, duplicateError: duplicates.length > 1 }
          : r,
      );
    });
  }, []);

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
            {rows.map((row) => (
              <TableRow
                key={row.rowId}
                row={row}
                onInputChange={handleArticleChange}
                onGetClick={handleGet}
                onQuantityChange={handleQuantityChange}
                onDeleteClick={handleDeleteRow}
              />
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
