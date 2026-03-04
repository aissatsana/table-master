import styles from '../styles.module.scss';

export function ArticleCell({
  value,
  placeholder,
  loading,
  onChange,
  onSubmit,
}) {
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
          value={value ?? ''}
          onChange={onChange}
          className={styles.input}
          disabled={loading}
          onBlur={onSubmit}
          onKeyDown={handleKeyDown}
        />
        {loading && <span className={styles.spinner} aria-hidden />}
      </div>
    </td>
  );
}
