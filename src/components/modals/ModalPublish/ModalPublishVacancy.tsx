'use client';
import { useEffect } from 'react';
import styles from './ModalPublish.module.scss';
import { linkHrefEmployerAccount, linkHrefResumes } from '@/Links';
import Link from 'next/link';
import { setPage } from '@/store/pageSliceAccount';
import { useDispatch } from 'react-redux';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import { useRouter } from 'next/navigation';

const ModalPublishVacancy = ({ open, handleClose, publish }) => {
    const dispatch = useDispatch();
    const router = useRouter();
    const { isMobile } = useResponsiveLayout();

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
                    {publish === 'publish' ? 'Вакансия опубликована' : 'Вакансия сохранена в архив'}
                </h2>
                <div className={styles.modalDialogContent}>
                    <p id="alert-dialog-description" className={styles.modalDialogText}>
                        {publish === 'publish' && 'После модерации Вам придёт уведомление'}
                    </p>
                </div>
                <div className={styles.modalDialogActions}>
                    <Link
                        href={linkHrefResumes}
                        className={`${styles.modalDialogButton} ${styles.backButton}`}
                        onClick={() => {
                            handleClose();
                        }}
                    >
                        <span className={styles.firstLetter}>Н</span>а главную
                    </Link>
                    <button
                        type="button"
                        onClick={() => {
                            dispatch(setPage(1));
                            handleClose();
                            router.push(linkHrefEmployerAccount);
                        }}
                        className={`${styles.modalDialogButton} ${styles.resumeButton}`}
                    >
                        <span className={styles.firstLetter}>В</span>акансии компании
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ModalPublishVacancy;
