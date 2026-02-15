import Link from 'next/link';
import usePreventScroll from '../../../hooks/usePreventScroll';
import styles from './ThirdEmployerModal.module.scss';

const ThirdEmployerModal = ({ onClose }) => {
    usePreventScroll(true);
    const handleClose = () => {
        onClose();
    };

    const isMobile = window.innerWidth <= 580;

    return (
        <div className={styles.modal_overlay}>
            <div className={styles.modal}>
                <h2>Приглашение отправлено</h2>
                <p>
                    {window.innerWidth <= 580 ? (
                        <>
                            Узнать о статусе приглашения <br /> можно в чате
                        </>
                    ) : (
                        'Узнать о статусе приглашения можно в чате'
                    )}
                </p>
                <div className={styles.modal_buttons}>
                    <button
                        onClick={handleClose}
                        className={isMobile ? styles.button_mobile : styles.button}
                    >
                        {isMobile ? 'Вернуться в поиск' : 'Назад к резюме'}
                    </button>
                    <Link href="/employer/chat" passHref>
                        <button className={styles.button}>Перейти в чат</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ThirdEmployerModal;
