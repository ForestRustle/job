import styles from "./FilterSection.module.scss";
const FilterSection = ({ label, onReset, hasValue, children }) => (
  <div className={styles.filterSection}>
    <div className={styles.filterReset}>
      <span className={styles.filterLabel}>{label}</span>
      {hasValue && (
        <button className={styles.reset} onClick={onReset}>
          Сбросить
        </button>
      )}
    </div>
    {children}
  </div>
);

export default FilterSection;
