import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { useEffect } from "react";
import styles from "./ModalPublishResume.module.scss";

const ModalPublishVacancy = ({ open, handleClose }) => {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
    } else {
      document.body.style.overflow = "auto";
      document.body.style.position = "";
      document.body.style.width = "";
    }

    return () => {
      document.body.style.overflow = "auto";
      document.body.style.position = "";
      document.body.style.width = "";
    };
  }, [open]);
  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      PaperProps={{
        className: styles.modalDialog,
      }}
    >
      <DialogTitle id="alert-dialog-title" className={styles.modalDialogTitle}>
        Резюме создано
      </DialogTitle>
      <DialogContent>
        <DialogContentText
          id="alert-dialog-description"
          className={styles.modalDialogText}
        >
          После модерации Вам придёт уведомление
        </DialogContentText>
      </DialogContent>
      <DialogActions className={styles.modalDialogActions}>
        <Button className={`${styles.modalDialogButton} ${styles.backButton}`}>
          <span className={styles.firstLetter}>Н</span>а главную
        </Button>
        <Button
          className={`${styles.modalDialogButton} ${styles.resumeButton}`}
        >
          <span className={styles.firstLetter}>С</span>мотреть резюме
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ModalPublishVacancy;