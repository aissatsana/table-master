import { memo, useState } from 'react';

import styles from '../styles.module.scss';

function ArticleCellInner({ placeholder, loading, onSubmit }) {
  const [value, setValue] = useState('');

  function handleBlur() {
    onSubmit(value);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      e.target.blur();
    }
  }

  return (
    <td className={`${styles.cell} ${styles.articleCell}`}>
      <div className={styles.articleRow}>
        <input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className={styles.input}
          disabled={loading}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
        />
        {loading && <span className={styles.spinner} aria-hidden />}
      </div>
    </td>
  );
}

export const ArticleCell = memo(ArticleCellInner);
