"use client";

import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Link from "next/link"; // Импортируем Link из next/link

const ModalCompanyInfo = ({ open, handleClose, handleNext }) => {
  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>Информация о компании</DialogTitle>
      <DialogContent>
        <p>Заполните информацию о компании перед созданием вакансии.</p>
      </DialogContent>
      <DialogActions>
        <Link href="/" passHref>
          <Button color="secondary">Назад</Button>
        </Link>
        <Button onClick={handleNext} color="primary" variant="contained">
          Далее
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ModalCompanyInfo;
