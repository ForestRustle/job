'use client';
import { useEffect } from 'react';
import styles from './ModalPublish.module.scss';
import Link from 'next/link';
import { linkHrefVacancies } from '@/Links';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';

const ModalPublishResume = ({ open, handleClose }) => {
  const { isMobule } = useResponsiveLayout();
  useEffect(() => {
    if (open && !isMobule) {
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
        {/* <div className={styles.modalDialogContent}>
          <p id="alert-dialog-description" className={styles.modalDialogText}>
            После модерации Вам придёт уведомление
          </p>
        </div> */}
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
          <button
            onClick={handleClose}
            className={`${styles.modalDialogButton} ${styles.resumeButton}`}
          >
            <span className={styles.firstLetter}>С</span>мотреть резюме
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalPublishResume;
