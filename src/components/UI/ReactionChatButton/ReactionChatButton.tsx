'use client';
import { useState } from 'react';
import styles from './ReactionChatButton.module.scss';
import { usePathname } from 'next/navigation';

const ReactionChatButton = ({ onClickReset, onClickAgree }) => {
    const pathname = usePathname();
    return (
        <div className={`${styles.buttonBox} `}>
            <button className={`${styles.button} ${styles.reset}`} onClick={onClickReset}>
                Отказать
            </button>
            <button className={`${styles.button} ${styles.agree}`} onClick={onClickAgree}>
                {pathname.includes('applicant') ? 'Принять' : 'Пригласить'}
            </button>
        </div>
    );
};

export default ReactionChatButton;
