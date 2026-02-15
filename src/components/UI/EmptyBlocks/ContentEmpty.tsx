'use client';

import React from 'react';
import styles from './EmptyBlocks.module.scss';

export const ContentEmptyBlock = () => {
    return (
        <div className={styles.content__empty}>
            <div className={styles.content__empty__box}>
                <p className={styles.content__empty__box__title}>
                    По вашему запросу ничего не найдено
                </p>
                <p className={styles.content__empty__box__txt}>
                    Попробуйте изменить параметры поиска{' '}
                </p>
            </div>
        </div>
    );
};
