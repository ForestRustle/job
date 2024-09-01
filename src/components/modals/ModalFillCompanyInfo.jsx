"use client";

import PhotoCamera from "@mui/icons-material/PhotoCamera";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Link from "next/link"; // Импортируем Link из next/link
import { useState } from "react";

const ModalFillCompanyInfo = ({ open, handleClose, handleNext }) => {
  const [companyName, setCompanyName] = useState("");
  const [taxNumber, setTaxNumber] = useState("");
  const [companyAddress, setCompanyAddress] = useState("");
  const [website, setWebsite] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [description, setDescription] = useState("");
  const [logo, setLogo] = useState(null);

  const handleLogoChange = (event) => {
    setLogo(event.target.files[0]);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (
      !companyName ||
      !taxNumber ||
      !companyAddress ||
      !website ||
      !email ||
      !phone ||
      !description
    ) {
      alert("Пожалуйста, заполните все поля.");
      return;
    }
    console.log({
      companyName,
      taxNumber,
      companyAddress,
      website,
      email,
      phone,
      description,
      logo,
    });
    handleNext();
  };

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>Заполните информацию о компании</DialogTitle>
      <DialogContent>
        <form onSubmit={handleFormSubmit}>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            mb={2}
          >
            <Box width="70%">
              <Typography variant="body1">Название компании</Typography>
              <TextField
                fullWidth
                variant="outlined"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                required
              />
            </Box>
            <Box textAlign="center">
              <Typography variant="body1">Логотип</Typography>
              <IconButton color="primary" component="label">
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={handleLogoChange}
                />
                <PhotoCamera />
              </IconButton>
              <Typography variant="caption">
                {logo ? logo.name : "Загрузить"}
              </Typography>
            </Box>
          </Box>

          <Typography variant="body1">Налоговый номер компании</Typography>
          <TextField
            fullWidth
            variant="outlined"
            value={taxNumber}
            onChange={(e) => setTaxNumber(e.target.value)}
            required
            margin="dense"
          />

          <Typography variant="body1">Адрес компании</Typography>
          <TextField
            fullWidth
            variant="outlined"
            value={companyAddress}
            onChange={(e) => setCompanyAddress(e.target.value)}
            required
            margin="dense"
          />
          <Link href="#" variant="body2">
            Добавить адрес
          </Link>

          <Typography variant="body1">Сайт компании</Typography>
          <TextField
            fullWidth
            variant="outlined"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            required
            margin="dense"
          />

          <Typography variant="body1">Email</Typography>
          <TextField
            type="email"
            fullWidth
            variant="outlined"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            margin="dense"
          />

          <Typography variant="body1">Номер телефона</Typography>
          <TextField
            fullWidth
            variant="outlined"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            margin="dense"
          />

          <Typography variant="body1">Описание компании</Typography>
          <TextField
            fullWidth
            multiline
            rows={4}
            variant="outlined"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            margin="dense"
          />
          <Typography variant="caption" color="error">
            Введите не менее 50 символов
          </Typography>

          <Button
            type="submit"
            color="primary"
            variant="contained"
            style={{ marginTop: 20 }}
          >
            Далее
          </Button>
        </form>
      </DialogContent>
      <DialogActions>
        <Link href="/" passHref>
          <Button>Назад</Button>
        </Link>
      </DialogActions>
    </Dialog>
  );
};

export default ModalFillCompanyInfo;
