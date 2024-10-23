import { useState } from "react";
import usePreventScroll from "../../../hooks/usePreventScroll";
import styles from "./FirstModalForAccount.module.scss";

const FirstModalForAccount = ({ onSubmit, onClose }) => {
  usePreventScroll(true);
  const [coverLetter, setCoverLetter] = useState("");

  const handleSubmit = () => {
    onSubmit(coverLetter);
  };

  return (
    <div className={styles.modal_overlay}>
      <div className={styles.modal}>
        <h2>Сопроводительное письмо</h2>
        <p>
          Приложите сопроводительное письмо, чтобы сделать отклик более
          привлекательным
        </p>
        <textarea
          value={coverLetter}
          onChange={(e) => setCoverLetter(e.target.value)}
          placeholder=""
        />
        <div className={styles.modal_buttons}>
          <button onClick={onClose}>Вернуться в поиск</button>
          <button onClick={handleSubmit}>Откликнуться</button>
        </div>
      </div>
    </div>
  );
};

export default FirstModalForAccount;
