"use client";
import { useRef, useState } from "react";

import FormAddress from "@/components/UI/Form/FormAddress/FormAddress";
import FormAvatar from "@/components/UI/Form/FormAvatar/FormAvatar";

import styles from "./AboutCompany.module.scss";

const AboutCompany = () => {
  // const [companyName, setCompanyName] = useState("");
  // const [taxNumber, setTaxNumber] = useState("");
  // const [companyAddress, setCompanyAddress] = useState("");
  // const [website, setWebsite] = useState("");
  // const [email, setEmail] = useState("");
  // const [phone, setPhone] = useState("");
  // const [description, setDescription] = useState("");
  // const [logo, setLogo] = useState(null);
  // const [logoPreview, setLogoPreview] = useState(null);
  // const [showErrors, setShowErrors] = useState(false);
  // const [errors, setErrors] = useState({
  //   taxNumber: "",
  //   email: "",
  //   phone: "",
  //   companyName: "",
  //   companyAddress: "",
  //   website: "",
  //   description: "",
  // });

  // const fileInputRef = useRef(null);

  // const handleFieldChange = (field, setState) => (e) => {
  //   let value = e.target.value;

  //   if (field === "companyName") {
  //     let updatedValue = value
  //       .replace(/\s{2,}/g, "  ")
  //       .replace(/^\s+|\s+$/g, " ");
  //     if (updatedValue.length > 0) {
  //       value = updatedValue[0].toUpperCase() + updatedValue.slice(1);
  //     }
  //   }

  //   if (field === "phone") {
  //     const inputValue = value.replace(/\D/g, "");
  //     let formattedValue = "+7(";

  //     if (inputValue.length > 1) formattedValue += `${inputValue.slice(1, 4)}`;
  //     if (inputValue.length >= 5)
  //       formattedValue += `) ${inputValue.slice(4, 7)}`;
  //     if (inputValue.length >= 8)
  //       formattedValue += `-${inputValue.slice(7, 9)}`;
  //     if (inputValue.length >= 10)
  //       formattedValue += `-${inputValue.slice(9, 11)}`;

  //     const firstThreeDigits = inputValue.slice(1, 4);
  //     if (firstThreeDigits === "000") {
  //       setState("+7(");
  //     } else {
  //       setState(formattedValue);
  //     }
  //   } else if (field === "taxNumber") {
  //     const inputValue = value.replace(/\D/g, "");
  //     let formattedValue = "";

  //     if (inputValue.length > 0) formattedValue += `${inputValue.slice(0, 2)}`;
  //     if (inputValue.length >= 3)
  //       formattedValue += ` ${inputValue.slice(2, 4)}`;
  //     if (inputValue.length >= 5)
  //       formattedValue += ` ${inputValue.slice(4, 10)}`;
  //     if (inputValue.length >= 11)
  //       formattedValue += ` (${inputValue.slice(10, 12)})`;

  //     setState(formattedValue);
  //   } else {
  //     setState(value);
  //   }
  // };

  // const handlePhoneFocus = (setState) => () => {
  //   setState("+7(");
  // };

  // const handleDescriptionChange = (e) => {
  //   setDescription(e.target.value);
  // };

  // const handleLogoChange = (imageData) => {
  //   setLogo(imageData);
  //   // const file = event.target.files[0];
  //   // setLogo(file);
  //   // setLogoPreview(URL.createObjectURL(file));
  // };

  // const validateForm = () => {
  //   const newErrors = {
  //     taxNumber: !/^\d{10,12}$/.test(taxNumber)
  //       ? "Неправильный налоговый номер (10-12 цифр)"
  //       : taxNumber.length > 100
  //       ? "Введите менее 100 символов"
  //       : taxNumber.startsWith("-")
  //       ? "Удалите дефис в начале строки"
  //       : taxNumber.endsWith("-")
  //       ? "Удалите дефис в конце строки"
  //       : "",
  //     email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  //       ? "Неправильный формат email"
  //       : email.length > 254 || email.length < 6
  //       ? "Введите не менее 6 и не более 254 символов"
  //       : "",
  //     phone: !/^\d{10,}$/.test(phone)
  //       ? "Номер телефона должен содержать только цифры и минимум 10 цифр"
  //       : "",
  //     companyName: !companyName ? "Это поле обязательно" : "",
  //     companyAddress: !companyAddress ? "Это поле обязательно" : "",
  //     website: !website
  //       ? "Это поле обязательно"
  //       : // : .test(website)
  //         // ? 'Неправильный формат ссылки'
  //         "",
  //     description:
  //       description.length < 50 ? "Введите не менее 50 символов" : "",
  //   };

  //   setErrors(newErrors);

  //   return Object.values(newErrors).some((error) => error !== "");
  // };

  // const handleFormSubmit = (e) => {
  //   e.preventDefault();
  //   setShowErrors(true);
  //   if (validateForm()) {
  //     return;
  //   }
  // };

  // const handleButtonClick = () => {
  //   fileInputRef.current.click();
  // };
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
    companyName: "",
    companyAddress: "",
    website: "",
    description: "",
  });

  const fileInputRef = useRef(null);

  const handleFieldChange = (field, setState) => (e) => {
    let value = e.target.value;

    // Логика форматирования для поля названия компании
    if (field === "companyName") {
      let updatedValue = value
        .replace(/\s{2,}/g, "  ")
        .replace(/^\s+|\s+$/g, " ");
      if (updatedValue.length > 0) {
        value = updatedValue[0].toUpperCase() + updatedValue.slice(1);
      }
    }

    // Логика для форматирования телефона
    if (field === "phone") {
      const inputValue = value.replace(/\D/g, "");
      let formattedValue = "+7(";

      if (inputValue.length > 1) formattedValue += `${inputValue.slice(1, 4)}`;
      if (inputValue.length >= 5)
        formattedValue += `) ${inputValue.slice(4, 7)}`;
      if (inputValue.length >= 8)
        formattedValue += `-${inputValue.slice(7, 9)}`;
      if (inputValue.length >= 10)
        formattedValue += `-${inputValue.slice(9, 11)}`;

      const firstThreeDigits = inputValue.slice(1, 4);
      if (firstThreeDigits === "000") {
        setState("+7(");
      } else {
        setState(formattedValue);
      }
    } else if (field === "taxNumber") {
      const inputValue = value.replace(/\D/g, "");
      let formattedValue = "";

      if (inputValue.length > 0) formattedValue += `${inputValue.slice(0, 2)}`;
      if (inputValue.length >= 3)
        formattedValue += ` ${inputValue.slice(2, 4)}`;
      if (inputValue.length >= 5)
        formattedValue += ` ${inputValue.slice(4, 10)}`;
      if (inputValue.length >= 11)
        formattedValue += ` (${inputValue.slice(10, 12)})`;

      setState(formattedValue);
    } else {
      setState(value);
    }
  };

  const handlePhoneFocus = (setState) => () => {
    setState("+7(");
  };

  const handleDescriptionChange = (e) => {
    setDescription(e.target.value);
  };

  const handleLogoChange = (imageData) => {
    setLogo(imageData);
  };

  const validateForm = () => {
    const newErrors = {
      taxNumber: !/^\d{10,12}$/.test(taxNumber)
        ? "Неправильный налоговый номер (10-12 цифр)"
        : taxNumber.length > 100
        ? "Введите менее 100 символов"
        : taxNumber.startsWith("-")
        ? "Удалите дефис в начале строки"
        : taxNumber.endsWith("-")
        ? "Удалите дефис в конце строки"
        : "",
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ? "Неправильный формат email"
        : email.length > 254 || email.length < 6
        ? "Введите не менее 6 и не более 254 символов"
        : "",
      phone: !/^\d{10,}$/.test(phone)
        ? "Номер телефона должен содержать только цифры и минимум 10 цифр"
        : "",
      companyName: !companyName ? "Это поле обязательно" : "",
      companyAddress: !companyAddress ? "Это поле обязательно" : "",
      website: !website ? "Это поле обязательно" : "",
      description:
        description.length < 50 ? "Введите не менее 50 символов" : "",
    };

    setErrors(newErrors);

    // Если есть хоть одна ошибка, вернуть true (есть ошибки)
    return Object.values(newErrors).some((error) => error !== "");
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setShowErrors(true);

    // Проверка валидации формы
    if (validateForm()) {
      return; // Прерываем отправку формы, если есть ошибки
    }

    // Здесь отправляем форму, если нет ошибок
    console.log("Форма отправлена успешно!", {
      companyName,
      taxNumber,
      companyAddress,
      website,
      email,
      phone,
      description,
      logo,
    });
  };

  return (
    <div className={styles.pageContainer}>
      <div
        role="form"
        onSubmit={handleFormSubmit}
        className={styles.formContainer}
        noValidate
      >
        <div className={styles.content}>
          <div className={styles.formFields}>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Название компании</label>
              <input
                className={`${styles.formInput} ${
                  showErrors && errors.companyName ? styles.errorBorder : ""
                }`}
                value={companyName}
                onChange={handleFieldChange("companyName", setCompanyName)}
                required
              />
              {showErrors && errors.companyName && (
                <div className={styles.errorMessage}>
                  <img
                    src="/images/modals/error.svg"
                    alt="Error icon"
                    className={styles.errorIcon}
                  />
                  <span className={styles.errorText}>{errors.companyName}</span>
                </div>
              )}
            </div>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>
                Налоговый номер компании
              </label>
              <input
                className={`${styles.formInput} ${
                  showErrors && errors.taxNumber ? styles.errorBorder : ""
                }`}
                value={taxNumber}
                onChange={handleFieldChange("taxNumber", setTaxNumber)}
                placeholder="50 50 223344 (12)"
                required
              />
              {showErrors && errors.taxNumber && (
                <div className={styles.errorMessage}>
                  <img
                    src="/images/modals/error.svg"
                    alt="Error icon"
                    className={styles.errorIcon}
                  />
                  <span className={styles.errorText}>{errors.taxNumber}</span>
                </div>
              )}
            </div>
            <div className={styles.addressForm}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Адрес</label>

                <FormAddress
                  id="companyAddress"
                  onChange={setCompanyAddress}
                  showLabel={false}
                  className={`${
                    showErrors && errors.companyAddress
                      ? styles.errorBorder
                      : ""
                  }`}
                />
              </div>

              {showErrors && errors.companyAddress && (
                <div
                  className={`${styles.addressCompany} ${styles.errorMessage}`}
                >
                  <img
                    src="/images/modals/error.svg"
                    alt="Error icon"
                    className={styles.errorIcon}
                  />
                  <span className={styles.errorText}>
                    {errors.companyAddress}
                  </span>
                </div>
              )}
            </div>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Сайт компании</label>
              <input
                className={`${styles.formInput} ${
                  showErrors && errors.website ? styles.errorBorder : ""
                }`}
                value={website}
                onChange={handleFieldChange("website", setWebsite)}
                required
              />
              {showErrors && errors.website && (
                <div className={styles.errorMessage}>
                  <img
                    src="/images/modals/error.svg"
                    alt="Error icon"
                    className={styles.errorIcon}
                  />
                  <span className={styles.errorText}>{errors.website}</span>
                </div>
              )}
            </div>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Email</label>
              <input
                className={`${styles.formInput} ${
                  showErrors && errors.email ? styles.errorBorder : ""
                }`}
                type="email"
                value={email}
                onChange={handleFieldChange("email", setEmail)}
                placeholder="example@gmail.com"
                required
              />
              {showErrors && errors.email && (
                <div className={styles.errorMessage}>
                  <img
                    src="/images/modals/error.svg"
                    alt="Error icon"
                    className={styles.errorIcon}
                  />
                  <span className={styles.errorText}>{errors.email}</span>
                </div>
              )}
            </div>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Номер телефона</label>
              <input
                className={`${styles.formInput} ${
                  showErrors && errors.phone ? styles.errorBorder : ""
                }`}
                value={phone}
                onChange={handleFieldChange("phone", setPhone)}
                placeholder="+7 (777) 777 77 77"
                required
                onFocus={handlePhoneFocus}
                name="phone"
              />
              {showErrors && errors.phone && (
                <div className={styles.errorMessage}>
                  <img
                    src="/images/modals/error.svg"
                    alt="Error icon"
                    className={styles.errorIcon}
                  />
                  <span className={styles.errorText}>{errors.phone}</span>
                </div>
              )}
            </div>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Описание компании</label>
              <textarea
                className={`${styles.formInputDescription} ${
                  description.length < 50 ? styles.errorBorder : ""
                }`}
                rows={7}
                value={description}
                onChange={handleDescriptionChange}
              />
              {description.length < 50 && (
                <p className={styles.errorText}>Введите не менее 50 символов</p>
              )}
            </div>
          </div>

          <div className={styles.logoContainer}>
            <FormAvatar
              id="companyLogo"
              nameFile="companyLogo"
              accept=".jpg, .jpeg, .png, .bmp"
              onImageChange={handleLogoChange}
              employerAvatar={true}
            />
          </div>
        </div>

        <div className={styles.formActions}>
          <button type="submit" className={styles.submitButton}>
            Сохранить
          </button>
        </div>
      </div>
    </div>
  );
};

export default AboutCompany;
