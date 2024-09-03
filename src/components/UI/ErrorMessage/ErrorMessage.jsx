import styles from './ErrorMessage.module.scss';

const ErrorMessage = ({ text }) => {
  return (
    <div className={styles.errorbox}>
      <div className={styles.errortext}>{text}</div>
    </div>
  );
};

export default ErrorMessage;
