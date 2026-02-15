'use client';

import { useState, useEffect, useImperativeHandle, forwardRef } from 'react';
import styles from './DevelopmentNotification.module.scss';

const DevelopmentNotification = forwardRef(
    ({ text = 'Функционал еще в разработке', autoHideDelay = 2000 }, ref) => {
        const [show, setShow] = useState(false);

        useImperativeHandle(ref, () => ({
            show: () => {
                setShow(true);
                if (autoHideDelay > 0) {
                    setTimeout(() => {
                        setShow(false);
                    }, autoHideDelay);
                }
            },
            hide: () => {
                setShow(false);
            },
        }));

        if (!show) return null;

        return (
            <div className={styles.notification}>
                <p className={styles.notification__text}>{text}</p>
            </div>
        );
    }
);

DevelopmentNotification.displayName = 'DevelopmentNotification';

export default DevelopmentNotification;
