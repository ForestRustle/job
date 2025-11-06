'use client';
import { useEffect } from 'react';
import styles from './ModalPublish.module.scss';
import { linkHrefEmployerAccount, linkHrefResumes } from '@/Links';
import Link from 'next/link';
import { setPage } from '@/store/pageSliceAccount';
import { useDispatch } from 'react-redux';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import { isVacancyEditMode } from '@/constants/routes';
import { usePathname } from 'next/navigation';
import { useSelector } from 'react-redux';

const ModalPublishVacancy = ({ open, handleClose}) => {
  const dispatch = useDispatch();
  const { isMobile } = useResponsiveLayout();
  const pathname = usePathname();
  const isEditMode = isVacancyEditMode(pathname);
  const publish = useSelector((state) => state.vacancies.publish);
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
          {publish === 0 ? 'Вакансия сохранена в архив' : isEditMode ? 'Вакансия изменена' : 'Вакансия создана'}
        </h2>
        <div className={styles.modalDialogContent}>
          <p id="alert-dialog-description" className={styles.modalDialogText}>
           {publish === 1 &&  'После модерации Вам придёт уведомление'}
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
          <Link
            href={linkHrefEmployerAccount}
            onClick={() => {
              dispatch(setPage(1));
              handleClose();
            }}
            className={`${styles.modalDialogButton} ${styles.resumeButton}`}
          >
            <span className={styles.firstLetter}>В</span>акансии компании
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ModalPublishVacancy;
