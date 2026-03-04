import { useMemo } from 'react';

export function useRowErrors(rows) {
  return useMemo(() => {
    const articlesCount = rows.reduce((acc, { article, name }) => {
      if (article && name) {
        acc[article] = (acc[article] || 0) + 1;
      }
      return acc;
    }, {});

    return rows.reduce((acc, r) => {
      acc[r.rowId] = {
        multiplicityError:
          r.quantity && r.multiplicity
            ? r.quantity % r.multiplicity !== 0
            : false,
        duplicateError:
          r.article && r.name ? articlesCount[r.article] > 1 : false,
      };
      return acc;
    }, {});
  }, [rows]);
}
