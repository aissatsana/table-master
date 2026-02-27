import { MOCK_PRODUCTS } from '../constants/mockData';

export function fetchProductByArticle(article) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const found = MOCK_PRODUCTS.find((p) => p.article === article);
      if (!found) {
        reject(new Error(`Товар по артикулу "${article}" не найден`));
        return;
      }
      resolve({
        ...found,
        quantity: found.multiplicity,
      });
    }, 500);
  });
}
