import styles from "./ModalStep4.module.scss";

const ModalStep4 = ({ isOpen, onLogin, onSkip }) => {
  if (!isOpen) return null;

  return (
    <div className={styles.modal_overlay}>
      <div className={styles.modal_info}>
        <div className={styles.modal_header}>
          <h2 className={styles.modal_title}>Пароль восстановлен</h2>
        </div>

        <div className={styles.button_group}>
          <button className={styles.primary_button} onClick={onLogin}>
            Войти
          </button>
          <button className={styles.secondary_button} onClick={onSkip}>
            Пропустить
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalStep4;
