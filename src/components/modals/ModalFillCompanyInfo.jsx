"use client";
import Link from "next/link";
import { useState } from "react";
import styles from "./ModalFillCompanyInfo.module.scss";
const ModalFillCompanyInfo = ({ open, handleClose, handleNext }) => {
  const [companyName, setCompanyName] = useState("");
  const [taxNumber, setTaxNumber] = useState("");
  const [companyAddress, setCompanyAddress] = useState("");
  const [website, setWebsite] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [description, setDescription] = useState("");
  const [logo, setLogo] = useState(null);

  const [showErrors, setShowErrors] = useState(false);
  const [errors, setErrors] = useState({
    taxNumber: "",
    email: "",
    phone: "",
  });

  const addressOptions = [
    { id: 1, address: "Адрес 1" },
    { id: 2, address: "Адрес 2" },
    { id: 3, address: "Адрес 3" },
  ];

  const handleFieldChange = (field, setState) => (e) => {
    setState(e.target.value);
  };

  const handleDescriptionChange = (e) => {
    setDescription(e.target.value);
  };

  const handleLogoChange = (event) => {
    setLogo(event.target.files[0]);
  };

  const validateForm = () => {
    const newErrors = {
      taxNumber: !/^\d{10,12}$/.test(taxNumber)
        ? "Неправильный налоговый номер (10-12 цифр)"
        : "",
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ? "Неправильный формат email"
        : "",
      phone: !/^\d{10,}$/.test(phone)
        ? "Номер телефона должен содержать только цифры и минимум 10 цифр"
        : "",
    };

    setErrors(newErrors);

    return (
      !companyName ||
      !taxNumber ||
      !companyAddress ||
      !website ||
      !email ||
      !phone ||
      description.length < 50 ||
      Object.values(newErrors).some((error) => error !== "")
    );
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setShowErrors(true);
    if (validateForm()) {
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

  if (!open) return null;

  return (
    <div className={styles.modalOverlay} onClick={handleClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <form
          onSubmit={handleFormSubmit}
          className={styles.formModal}
          noValidate
        >
          <div className={styles.formContainer}>
            <div className={styles.formFields}>
              {/* Company Name */}
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Название компании</label>
                <input
                  className={styles.formInput}
                  value={companyName}
                  onChange={handleFieldChange("companyName", setCompanyName)}
                  required
                />
              </div>

              {/* Tax Number */}
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>
                  Налоговый номер компании
                </label>
                <input
                  className={styles.formInput}
                  value={taxNumber}
                  onChange={handleFieldChange("taxNumber", setTaxNumber)}
                  required
                />
                {showErrors && errors.taxNumber && (
                  <p className={styles.errorText}>{errors.taxNumber}</p>
                )}
              </div>

              {/* Company Address */}
              <div className={styles.addressForm}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Адрес компании</label>
                  <select
                    className={styles.formInput}
                    value={companyAddress}
                    onChange={handleFieldChange(
                      "companyAddress",
                      setCompanyAddress
                    )}
                    required
                  >
                    <option value=""></option>
                    {addressOptions.map((option) => (
                      <option key={option.id} value={option.address}>
                        {option.address}
                      </option>
                    ))}
                  </select>
                </div>
                <Link href="/add-address" className={styles.addAddressLink}>
                  Добавить адрес
                </Link>
              </div>

              {/* Website */}
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Сайт компании</label>
                <input
                  className={styles.formInput}
                  value={website}
                  onChange={handleFieldChange("website", setWebsite)}
                  required
                />
              </div>

              {/* Email */}
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Email</label>
                <input
                  className={styles.formInput}
                  type="email"
                  value={email}
                  onChange={handleFieldChange("email", setEmail)}
                  required
                />
                {showErrors && errors.email && (
                  <p className={styles.errorText}>{errors.email}</p>
                )}
              </div>

              {/* Phone */}
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Номер телефона</label>
                <input
                  className={styles.formInput}
                  value={phone}
                  onChange={handleFieldChange("phone", setPhone)}
                  required
                />
                {showErrors && errors.phone && (
                  <p className={styles.errorText}>{errors.phone}</p>
                )}
              </div>

              {/* Description */}
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Описание компании</label>
                <textarea
                  className={styles.formInputDescription}
                  rows={8}
                  value={description}
                  onChange={handleDescriptionChange}
                  required
                />
                {description.length < 50 && (
                  <p className={styles.errorText}>
                    Введите не менее 50 символов
                  </p>
                )}
              </div>
            </div>

            {/* Logo */}
            <div className={styles.logoContainer}>
              <label htmlFor="logo-upload" className={styles.formIcon}>
                <img
                  src="/images/modals/camera.svg"
                  alt="Добавить фото"
                  width={45}
                  height={45}
                />
                <input
                  id="logo-upload"
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={handleLogoChange}
                />
              </label>
              <p className={styles.formLabel}>{logo ? logo.name : "Логотип"}</p>
            </div>
          </div>

          <div className={styles.formActions}>
            <button
              type="button"
              onClick={handleClose}
              className={styles.backButton}
            >
              Назад
            </button>
            <button type="submit" className={styles.nextButton}>
              Далее
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalFillCompanyInfo;
