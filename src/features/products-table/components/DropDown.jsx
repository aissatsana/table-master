import { memo } from 'react';

import styles from '../styles.module.scss';

function DropDownInner({ options, onChange }) {
  const defaultOption = options.find((o) => o.isDefault);

  return (
    <select
      className={styles.select}
      defaultValue={defaultOption?.value}
      onChange={(e) => onChange(e.target.value)}
    >
      {options.map(({ text, value }) => (
        <option className={styles.option} value={value} key={value}>
          {text}
        </option>
      ))}
    </select>
  );
}

export const DropDown = memo(DropDownInner);
