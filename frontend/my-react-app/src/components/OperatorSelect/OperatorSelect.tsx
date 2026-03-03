import styles from "./OperatorSelect.module.css";
type Props={
  value:string;
  onChange: React.ChangeEventHandler<HTMLSelectElement>;
}
function OperatorSelect({ value, onChange }:Props) {
  return (
    <div className={styles.wrapper}>
      <label className={styles.label}>Choose operator</label>
      <select value={value} onChange={onChange} className={styles.select}>
        <option value="">Select</option>
        <option value="+">+</option>
        <option value="-">-</option>
        <option value="*">*</option>
        <option value="/">/</option>
      </select>
    </div>
  );
}

export default OperatorSelect;