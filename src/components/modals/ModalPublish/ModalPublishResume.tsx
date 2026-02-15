'use client';
import { useEffect } from 'react';
import styles from './ModalPublish.module.scss';
import Link from 'next/link';
import { linkHrefVacancies, linkHrefApplicantAccount } from '@/Links';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import { useDispatch } from 'react-redux';
import { setPage } from '@/store/pageSliceAccount';

const ModalPublishResume = ({ open, handleClose }) => {
    const { isMobile } = useResponsiveLayout();
    const dispatch = useDispatch();
    useEffect(() => {
        if (open && !isMobile) {
            document.body.style.overflow = 'hidden';
            document.body.style.position = 'fixed';
            document.body.style.width = '100%';
        } else {
            document.body.style.overflow = 'auto';
            document.body.style.position = '';
            document.body.style.width = '';
        }

        return () => {
            document.body.style.overflow = 'auto';
            document.body.style.position = '';
            document.body.style.width = '';
        };
    }, [open]);

    if (!open) return null;

    return (
        <div className={styles.modalOverlay} onClick={handleClose}>
            <div className={styles.modalDialog} onClick={(e) => e.stopPropagation()}>
                <h2 id="alert-dialog-title" className={styles.modalDialogTitle}>
                    Резюме создано
                </h2>
                <div className={styles.modalDialogActions}>
                    <Link
                        href={linkHrefVacancies}
                        onClick={() => {
                            handleClose();
                        }}
                        className={`${styles.modalDialogButton} ${styles.backButton}`}
                    >
                        <span className={styles.firstLetter}>Н</span>а главную
                    </Link>
                    <Link
                        href={linkHrefApplicantAccount}
                        onClick={() => {
                            dispatch(setPage(1));
                            handleClose();
                        }}
                        className={`${styles.modalDialogButton} ${styles.resumeButton}`}
                    >
                        <span className={styles.firstLetter}>М</span>ои резюме
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ModalPublishResume;
