import styles from './InputField.module.css';
type Props={
  label:string;
  value:string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
}
function InputField({ label, value, onChange }: Props) {
  return (
    <div className={styles.wrapper}>
      <label className={styles.label}>{label}</label>
      <input
        type="number"
        value={value}
        onChange={onChange}
        className={styles.input}
      />
    </div>
  );
}

export default InputField;