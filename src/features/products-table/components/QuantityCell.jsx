import styles from '../styles.module.scss';

export function QuantityCell({ value, onChange }) {
  return (
    <td className={styles.cell}>
      {value != null ? (
        <input
          type="number"
          min="0"
          value={value}
          onChange={onChange}
          className={styles.inputQuantity}
        />
      ) : (
        <span className={styles.empty}>—</span>
      )}
    </td>
  );
}
