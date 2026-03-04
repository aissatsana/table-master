import { useCallback } from 'react';

import { fetchProductByArticle } from '@/shared/api';
import { generateRowId } from '@/shared/lib/index';

export function useProductsRow(setRows) {
  function addRow() {
    setRows((prev) => [
      ...prev,
      { rowId: generateRowId(), article: '', loading: false },
    ]);
  }

  const changeArticle = useCallback(
    (rowId, value) => {
      setRows((prev) =>
        prev.map((r) => (r.rowId === rowId ? { ...r, article: value } : r)),
      );
    },
    [setRows],
  );

  const getByArticle = useCallback(
    (rowId, articleValue) => {
      if (!rowId || !articleValue) return;

      setRows((prev) =>
        prev.map((r) => (r.rowId === rowId ? { ...r, loading: true } : r)),
      );

      fetchProductByArticle(articleValue)
        .then((product) => {
          setRows((prev) =>
            prev.map((r) =>
              r.rowId === rowId
                ? {
                    ...r,
                    ...product,
                    rowId,
                    loading: false,
                    article: articleValue,
                  }
                : r,
            ),
          );
        })
        .catch((err) => {
          alert(err.message);
          setRows((prev) =>
            prev.map((r) =>
              r.rowId === rowId
                ? { rowId: r.rowId, article: r.article, loading: false }
                : r,
            ),
          );
        });
    },
    [setRows],
  );

  const changeQuantity = useCallback(
    (rowId, value) => {
      if (!rowId) return;
      const typedValue = Number(value) || 0;

      setRows((prev) =>
        prev.map((r) =>
          r.rowId === rowId
            ? {
                ...r,
                quantity: typedValue,
              }
            : r,
        ),
      );
    },
    [setRows],
  );

  const deleteRow = useCallback(
    (rowId) => {
      if (!rowId) return;
      setRows((prev) => prev.filter((r) => r.rowId !== rowId));
    },
    [setRows],
  );

  return { addRow, changeArticle, getByArticle, changeQuantity, deleteRow };
}
