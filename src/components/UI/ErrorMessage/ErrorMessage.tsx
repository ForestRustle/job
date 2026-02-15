import styles from './ErrorMessage.module.scss';

const ErrorMessage = ({ noimg, text, center, biggerText }) => {
    // Проверяем, является ли text массивом
    const isArray = Array.isArray(text);
    const hasContent = isArray ? text.length > 0 : text !== '';

    return (
        <>
            {hasContent ? (
                <div
                    className={`${styles.errorbox} ${styles.errorMessage} ${
                        center && styles.center
                    } ${biggerText && styles.biggerText}`}
                >
                    {noimg || isArray ? null : (
                        <img
                            className={styles.errorimg}
                            src="/images/form/state-error.svg"
                            alt="error"
                        />
                    )}
                    <div
                        className={`${styles.errortext} ${center && styles.center} ${
                            biggerText && styles.biggerText
                        }`}
                    >
                        {isArray ? (
                            <ul className={styles.errorList}>
                                {text.map((error, index) => (
                                    <li key={index} className={styles.errorItem}>
                                        <img
                                            className={styles.errorimg}
                                            src="/images/form/state-error.svg"
                                            alt="error"
                                        />
                                        <span className={styles.errorText}>{error}</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            text
                        )}
                    </div>
                </div>
            ) : null}
        </>
    );
};

export default ErrorMessage;
{
    /* <div className={`${styles.errorbox} ${styles.errorMessage}`}>
      {noimg ? null : (
        <img
          className={styles.errorimg}
          src="/images/form/state-error.svg"
          alt="error"
        />
      )}
      <div className={styles.errortext}>{text}</div>
    </div> */
}
