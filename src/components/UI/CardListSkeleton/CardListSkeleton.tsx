'use client';

import styles from './CardListSkeleton.module.scss';

const CardListSkeleton = () => {
    const n = 5;

    return (
        <div className={styles.cardList}>
            {[...Array(n)].map((_, index) => {
                return (
                    <div className={styles.card} key={index}>
                        <div className={styles.card__header}></div>
                        <div className={styles.card__content}>
                            <p className={styles.card__content__top}></p>
                            <p className={styles.card__content__bottom}></p>
                        </div>
                        <p className={styles.card__bottom}></p>
                        <div className={styles.card__footer}>
                            <p className={styles.card__footer__left}></p>
                            <div className={styles.card__footer__right}>
                                <p className={styles.card__footer__right__item}></p>
                                <p className={styles.card__footer__right__item}></p>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default CardListSkeleton;
