import Link from "next/link";
import usePreventScroll from "../../../hooks/usePreventScroll";
import styles from "./SecondModalForAccount.module.scss";

const SecondModalForAccount = ({ onClose }) => {
  usePreventScroll(true);
  return (
    <div className={styles.modal_overlay}>
      <div className={styles.modal}>
        <h2>Отклик отправлен</h2>
        <p>Узнать о статусе отклика можно в чате</p>
        <div className={styles.modal_buttons}>
          <button onClick={onClose}>Вернуться в поиск</button>
          <Link href="/applicant/chat" passHref>
            <button>Перейти в чат</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SecondModalForAccount;
