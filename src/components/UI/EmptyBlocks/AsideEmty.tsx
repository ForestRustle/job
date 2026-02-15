'use client';

import React from 'react';
import styles from './EmptyBlocks.module.scss';

export const AsideEmptyBlock = () => {
    return (
        <div className={styles.aside__empty}>
            <img
                className={styles.aside__empty__img}
                src="/images/card/empty_file.svg"
                alt="empty-file"
            />
        </div>
    );
};
