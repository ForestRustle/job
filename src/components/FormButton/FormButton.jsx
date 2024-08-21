import styles from './FormButton.module.scss';

function FormButton({
    nameButtonBack,
    nameButtonNext,
    themeBack,
    themeNext,
    onClickNext,
    onClickBack,
    type,
}) {
    return (
        <div className={styles.formBtn}>
            <button
                type={type}
                className={`${styles.btn} ${styles.back} ${themeBack}`}
                onClick={onClickBack}
            >
                {nameButtonBack}
            </button>
            <button
                type={type}
                className={`${styles.btn} ${styles.next} ${themeNext}`}
                onClick={onClickNext}
            >
                {nameButtonNext}
            </button>
        </div>
    );
}

export default FormButton;
