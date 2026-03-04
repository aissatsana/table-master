import { useState } from 'react';

import { TableRow } from './components';
import { useProductsRow, useRowErrors } from './hooks';

import styles from './styles.module.scss';

/**
 * Таблица товаров — намеренно неоптимизированная версия
 * Пустая таблица, кнопка «Добавить товар» добавляет строку; в строке — инпут артикула и кнопка «Получить».
 * Задачи: см. ТЗ.md в корне проекта.
 */
function ProductsTable() {
  const [rows, setRows] = useState([]);

  const errors = useRowErrors(rows);

  const { addRow, deleteRow, changeQuantity, getByArticle } =
    useProductsRow(setRows);

  return (
    <div className={styles.wrap}>
      <div className={styles.toolbar}>
        <button type="button" className={styles.addBtn} onClick={addRow}>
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
                multiplicityError={errors[row.rowId]?.multiplicityError}
                duplicateError={errors[row.rowId]?.duplicateError}
                getRow={getByArticle}
                onQuantityChange={changeQuantity}
                onDeleteClick={deleteRow}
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
