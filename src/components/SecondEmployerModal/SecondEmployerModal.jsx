import styles from "./SecondEmployerModal.module.scss";

const SecondEmployerModal = ({
  onClose,
  onPrev,
  onNext,
  message,
  setMessage,
}) => {
  return (
    <div className={styles.modal_overlay}>
      <div className={styles.modal}>
        <h2>Пригласить</h2>
        <p>
          Добавьте сообщение, чтобы сделать ваше приглашение более
          привлекательным
        </p>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Введите ваше сообщение"
        />
        <div className={styles.modal_buttons}>
          <button onClick={onPrev} className={styles.button}>
            Назад к поиску
          </button>
          <button onClick={onNext} className={styles.button}>
            Пригласить
          </button>
        </div>
      </div>
    </div>
  );
};

export default SecondEmployerModal;
