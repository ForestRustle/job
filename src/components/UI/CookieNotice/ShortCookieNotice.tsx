import Link from 'next/link';
import styles from './CookieNotice.module.scss';

const ShortCookieNotice = ({ onAccept, onShowMore, showDetailed }) => {
    return (
        <div className={styles.cookieBar}>
            <div className={styles.cookieBox}>
                <div className={styles.container}>
                    <div className={styles.text}>
                        Мы используем файлы cookie{' '}
                        {!showDetailed && (
                            <button
                                onClick={onShowMore}
                                className={`${styles.link} ${styles.link_nounderline}`}
                            >
                                Подробнее
                            </button>
                        )}
                    </div>

                    <button onClick={onAccept} className={styles.button}>
                        Принять
                    </button>
                </div>
                {showDetailed && (
                    <div className={styles.details}>
                        Мы защищаем персональные данные пользователей и обрабатываем Cookies только
                        для персонализации сервисов. Запретить обработку Cookies можно в настройках
                        Вашего браузера. Пожалуйста, ознакомьтесь с{' '}
                        <Link href={'/privacy'} className={styles.link}>
                            Условиями обработки персональных данных{' '}
                        </Link>
                        <span className={styles.link}> и </span>{' '}
                        <Link href={'/cookies'} className={styles.link}>
                            Cookies
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};
export default ShortCookieNotice;
