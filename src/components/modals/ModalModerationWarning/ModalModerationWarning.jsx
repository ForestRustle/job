'use client';
import styles from './ModalModerationWarning.module.scss';
import usePreventScroll from '@/hooks/usePreventScroll';

const ModalModerationWarning = ({ open, handleClose, handleConfirm, isArchived = false, changed = false }) => {
  usePreventScroll(open);

  if (!open) return null;

  return (
    <div className={styles.modal_overlay} onClick={handleClose}>
      <div className={styles.modal_company_info} onClick={(e) => e.stopPropagation()}>
        <h2 className={styles.modal_title}>Предупреждение</h2>
        <div className={styles.modal_content}>
          <p className={styles.modal_content_text}>
            {(() => {
              const ACTIONS = {
                ARCHIVE: "восстановлена из архива",
                PUBLISH: "снята с публикации"
              };
              const SUFFIXES = {
                ARCHIVE: "и отправлена в архив",
                PUBLISH: "и отправлена на модерацию"
              };
              const PREFIXES = {
                CHANGED: "После внесения изменений вакансия будет",
                DEFAULT: "Вакансия будет"
              };
              
              const action = isArchived ? ACTIONS.ARCHIVE : ACTIONS.PUBLISH;
              const suffix = isArchived ? SUFFIXES.PUBLISH :changed ? SUFFIXES.PUBLISH : SUFFIXES.ARCHIVE;
              const prefix = changed ? PREFIXES.CHANGED : PREFIXES.DEFAULT;
              return `${prefix} ${action} ${suffix}. Продолжить?`;
            })()}
          </p>
        </div>
        <div className={styles.modal_actions}>
          <button
            className={`${styles.modal_dialog_button} ${styles.modal_back_btn}`}
            onClick={handleClose}
          >
            <span className={styles.first_letter}>О</span>тмена
          </button>
          <button
            onClick={handleConfirm}
            className={`${styles.modal_dialog_button} ${styles.modal_next_btn}`}
          >
            <span className={styles.first_letter}>П</span>родолжить
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalModerationWarning;
