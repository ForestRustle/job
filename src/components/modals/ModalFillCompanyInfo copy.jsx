"use client";
import ErrorMessage from "@/components/UI/ErrorMessage/ErrorMessage";
import {
  errorEmailFormat,
  errorEmpty,
  errorMaxSymbols,
  errorMinSymbols,
  errorPhoneFormat,
  errorSymbol,
  errorTaxNumberFormat,
  errorUrlFormat,
} from "@/error";
import { useUserId } from "@/hooks/useUserId";
import {
  regexEmail,
  regexLetterNumberSymbol,
  regexPhone,
  regexTaxNum,
  regexUrl,
} from "@/regex";
import { getEmployerData } from "@/store/API/accountUserSlice";
import { updatePage } from "@/store/vacancyDataSlice";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import usePreventScroll from "../../hooks/usePreventScroll";
import FormAddress from "../UI/Form/FormAddress/FormAddress";
import FormAvatar from "../UI/Form/FormAvatar/FormAvatar";
import FormInput from "../UI/Form/FormInput/FormInput";
import styles from "./ModalFillCompanyInfo.module.scss";

const ModalFillCompanyInfo = ({ open, handleNext }) => {
  usePreventScroll(open);
  const dispatch = useDispatch();

  const accountUserData = useSelector((state) => state.accountUser.employer);
  useEffect(() => {
    dispatch(getEmployerData(useUserId("access_token")));
  }, [dispatch]);

  const [formData, setFormData] = useState({
    company_name: accountUserData.company_name || null,
    tux_number: accountUserData.tux_number || null,
    logo: accountUserData.logo || null,
    legal_address: accountUserData.legal_address || null,
    url: accountUserData.url || null,
    description: accountUserData.description || null,
    user: {
      email: accountUserData.user.email || null,
      phone: accountUserData.user.phone || null,
    },
  });

  useEffect(() => {
    if (accountUserData || formData.user.email === "") {
      setFormData({
        company_name: accountUserData.company_name,
        tux_number: accountUserData.tux_number,
        logo: accountUserData.logo,
        legal_address: accountUserData.legal_address,
        url: accountUserData.url,
        description: accountUserData.description,
        user: {
          email: accountUserData.user.email,
          phone: accountUserData.user.phone,
        },
      });
    }
  }, [accountUserData, formData.user.email]);

  const [showErrors, setShowErrors] = useState(false);
  const [errors, setErrors] = useState({
    tux_number: "",
    email: "",
    phone: "",
    company_name: "",
    legal_address: "",
    url: "",
    description: "",
  });

  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    let value = e.target.value;
    const name = e.target.name;

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: "",
    }));

    if (name === "companyName") {
      let updatedValue = value
        .replace(/\s{2,}/g, "  ")
        .replace(/^\s+|\s+$/g, " ");
      if (updatedValue.length > 0) {
        value = updatedValue[0].toUpperCase() + updatedValue.slice(1);
      }
    }
    if (name === "email") {
      value = value.trim();
    }
    if (name === "description") {
      value = value.replace(/\s{2,}/g, " ");
      if (value.startsWith(" ")) {
        value = value.slice(1);
      }
      if (value.length > 0) {
        value = value[0].toUpperCase() + value.slice(1);
      }
    }

    // if (name === 'taxNumber') {
    //   const inputValue = value.replace(/\D/g, '');

    //   let formattedValue = '';
    //   if (inputValue.length > 0) formattedValue += `${inputValue.slice(0, 2)}`;
    //   if (inputValue.length >= 3)
    //     formattedValue += ` ${inputValue.slice(2, 4)}`;
    //   if (inputValue.length >= 5)
    //     formattedValue += ` ${inputValue.slice(4, 10)}`;
    //   if (inputValue.length >= 11)
    //     formattedValue += ` (${inputValue.slice(10, 12)}`;
    //   if (inputValue.length >= 12) formattedValue += `)`;

    //   setState(formattedValue);
    // } else {
    //   setState(value);
    // }
    setFormData((prevData) => {
      if (name === "email" || name === "phone") {
        return {
          ...prevData,
          user: {
            ...prevData.user,
            [name]: value,
          },
        };
      }
      return {
        ...prevData,
        [name]: value,
      };
    });
  };

  // const handleKeyDown = (event) => {
  //   if (event.key === 'Backspace' && taxNumber.endsWith(')')) {
  //     const newValue = taxNumber.slice(0, -1);
  //     setTaxNumber(newValue);
  //     event.preventDefault();
  //   }
  // };

  const handleDescriptionChange = (e) => {
    let value = e.target.value;

    value = value.replace(/\s{2,}/g, " ");
    if (value.startsWith(" ")) {
      value = value.slice(1);
    }
    if (value.length > 0) {
      value = value[0].toUpperCase() + value.slice(1);
    }

    setDescription(value);
  };

  const handleLogoChange = (imageData) => {
    setLogo(imageData);
    // const file = event.target.files[0];
    // setLogo(file);
    // setLogoPreview(URL.createObjectURL(file));
  };

  const validateForm = () => {
    // const urlPattern =
    //   /^(https?:\/\/)?([\w\-]+\.)+[\w\-]+(\/[\w\-._~:\/?#[\]@!$&'()*+,;=]*)?$/;
    // const regexTaxNum = /^\d+ \d+ \d+(\s\(\d+\))?$/;
    // const regexEmail =
    //   /^(?=.{6,})[a-zA-Z0-9](?:[a-zA-Z0-9._%+-]*[a-zA-Z0-9])?@[a-zA-Z0-9]+\.[a-zA-Z0-9]{2,254}$/;
    const newErrors = {
      companyName: !companyName
        ? errorEmpty
        : !regexLetterNumberSymbol.test(companyName)
        ? errorSymbol
        : companyName.startsWith("-") || companyName.endsWith("-")
        ? errorSymbol + ": дефис в начале или конце"
        : companyName.length > 100
        ? errorMaxSymbols(100)
        : "",
      taxNumber: !taxNumber
        ? errorEmpty
        : !regexTaxNum.test(taxNumber)
        ? errorTaxNumberFormat
        : taxNumber.length < 12
        ? errorMinSymbols(10)
        : "",
      companyAddress: !companyAddress ? errorEmpty : "",
      website: !website ? "" : !regexUrl.test(website) ? errorUrlFormat : "",
      email: !email
        ? errorEmpty
        : email.includes("--")
        ? errorSymbol + ": подряд два дефиса"
        : email.includes("——")
        ? errorSymbol + ": подряд два тире"
        : email.includes("––")
        ? errorSymbol + ": подряд два тире"
        : email.includes("__")
        ? errorSymbol + ": подряд два __"
        : email.includes("..")
        ? errorSymbol + ": подряд две точки"
        : !regexEmail.test(email)
        ? errorEmailFormat
        : email.length < 6
        ? errorMinSymbols(6)
        : email.length > 254
        ? errorMaxSymbols(254)
        : "",
      phone: !phone
        ? errorEmpty
        : phone.length < 18
        ? errorMinSymbols(11)
        : phone.length > 18
        ? errorMaxSymbols(11)
        : !regexPhone.test(phone)
        ? errorPhoneFormat
        : "",
      description: !description
        ? errorEmpty
        : description.length < 50
        ? errorMinSymbols(50)
        : description.length > 1000
        ? errorMaxSymbols(1000)
        : "",
    };

    setErrors(newErrors);

    return Object.values(newErrors).some((error) => error !== "");
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setShowErrors(true);
    if (validateForm()) {
      return;
    } else {
      const formData = {
        companyName: companyName,
        taxNumber: taxNumber,
        companyAddress: companyAddress,
        website: website,
        email: email,
        phone: phone,
        description: description,
        companyLogo: logo,
      };
      dispatch(updatePage({ pageIndex: 3, data: formData }));
    }

    handleNext();
  };

  const handleButtonClick = () => {
    fileInputRef.current.click();
  };
  const isMobile = window.innerWidth <= 360; // Определение мобильной версии

  if (!open) return null;

  return (
    <div
      className={`${styles.modalOverlay} ${
        isMobile ? styles.mobileModalOverlay : ""
      }`}
    >
      <div
        className={`${styles.modalContent} ${
          isMobile ? styles.mobileModalContent : ""
        }`}
      >
        <form
          onSubmit={handleFormSubmit}
          className={styles.formModal}
          noValidate
        >
          <div className={styles.formContainer}>
            <div className={styles.formnames}>
              <div className={styles.formGroup}>
                {/* <label className={styles.formLabel}>Название компании</label>
                <input
                  className={`${styles.formInput} ${
                    showErrors && errors.companyName ? styles.errorBorder : ''
                  }`}
                  value={companyName}
                  onChange={handleChange('companyName', setCompanyName)}
                  required
                  // maxLength={100}
                /> */}
                <FormInput
                  className={`${styles.formInput} ${
                    showErrors && errors.companyName ? styles.errorBorder : ""
                  }`}
                  value={companyName}
                  onChange={handleChange("companyName", setCompanyName)}
                  id="companyName"
                  label="Название компании"
                  type="text"
                  inputName="companyName"
                />
                {showErrors && errors.companyName && (
                  <ErrorMessage
                    text={
                      errors.companyName === errorEmpty
                        ? ""
                        : errors.companyName
                    }
                  />
                  // <div className={styles.errorMessage}>
                  //   <img
                  //     src="/images/modals/error.svg"
                  //     alt="Error icon"
                  //     className={styles.errorIcon}
                  //   />
                  //   <span className={styles.errorText}>
                  //     {errors.companyName}
                  //   </span>
                  // </div>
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
                  onKeyDown={handleKeyDown}
                  onChange={handleChange("taxNumber", setTaxNumber)}
                  required
                />
                {showErrors && errors.taxNumber && (
                  <ErrorMessage
                    text={
                      errors.taxNumber === errorEmpty ? "" : errors.taxNumber
                    }
                  />
                  // <div className={styles.errorMessage}>
                  //   <img
                  //     src="/images/modals/error.svg"
                  //     alt="Error icon"
                  //     className={styles.errorIcon}
                  //   />
                  //   <span className={styles.errorText}>{errors.taxNumber}</span>
                  // </div>
                )}
              </div>
              <div className={styles.addressForm}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Адрес</label>

                  <FormAddress
                    id="companyAddress"
                    onChange={(value) => {
                      setCompanyAddress(value);
                      setErrors((prevErrors) => ({
                        ...prevErrors,
                        companyAddress: "",
                      }));
                    }}
                    showLabel={false}
                    selectedInfo={companyAddress}
                    className={
                      showErrors && errors.companyAddress
                        ? styles.errorBorder
                        : ""
                    }
                  />
                </div>

                {showErrors && errors.companyAddress && (
                  <ErrorMessage
                    text={
                      errors.companyAddress === errorEmpty
                        ? ""
                        : errors.companyAddress
                    }
                  />
                  // <div
                  //   className={`${styles.addressCompany} ${styles.errorMessage}`}
                  // >
                  //   <img
                  //     src="/images/modals/error.svg"
                  //     alt="Error icon"
                  //     className={styles.errorIcon}
                  //   />
                  //   <span className={styles.errorText}>
                  //     {errors.companyAddress}
                  //   </span>
                  // </div>
                )}
              </div>
              <div className={styles.formGroup}>
                <FormInput
                  className={`${styles.formInput} ${
                    showErrors && errors.website ? styles.errorBorder : ""
                  }`}
                  value={website}
                  onChange={handleChange("website", setWebsite)}
                  id="website"
                  label="Сайт компании"
                  type="url"
                  inputName="website"
                />
                {/* <label className={styles.formLabel}>Сайт компании</label>
                <input
                  className={`${styles.formInput} ${
                    showErrors && errors.website ? styles.errorBorder : ''
                  }`}
                  value={website}
                  onChange={handleChange('website', setWebsite)}
                  required
                /> */}
                {showErrors && errors.website && (
                  <ErrorMessage
                    text={errors.website === errorEmpty ? "" : errors.website}
                  />
                  // <div className={styles.errorMessage}>
                  //   <img
                  //     src="/images/modals/error.svg"
                  //     alt="Error icon"
                  //     className={styles.errorIcon}
                  //   />
                  //   <span className={styles.errorText}>{errors.website}</span>
                  // </div>
                )}
              </div>
              <div className={styles.formGroup}>
                <FormInput
                  className={`${styles.formInput} ${
                    showErrors && errors.email ? styles.errorBorder : ""
                  }`}
                  type="email"
                  value={email}
                  onChange={handleChange("email", setEmail)}
                  placeholder="example@gmail.com"
                  id="email"
                  label="Email"
                  inputName="email"
                />
                {/* <label className={styles.formLabel}>Email</label>
                <input
                  className={`${styles.formInput} ${
                    showErrors && errors.email ? styles.errorBorder : ''
                  }`}
                  type="email"
                  value={email}
                  onChange={handleChange('email', setEmail)}
                  placeholder="example@gmail.com"
                  required
                /> */}
                {showErrors && errors.email && (
                  <ErrorMessage
                    text={errors.email === errorEmpty ? "" : errors.email}
                  />
                  // <div className={styles.errorMessage}>
                  //   <img
                  //     src="/images/modals/error.svg"
                  //     alt="Error icon"
                  //     className={styles.errorIcon}
                  //   />
                  //   <span className={styles.errorText}>{errors.email}</span>
                  // </div>
                )}
              </div>
              <div className={styles.formGroup}>
                {/* <label className={styles.formLabel}>Номер телефона</label> */}
                {/* <input
                  className={`${styles.formInput} ${
                    showErrors && errors.phone ? styles.errorBorder : ""
                  }`}
                  value={phone}
                  onChange={handleChange('tel', setPhone)}
                  placeholder="+7 (777) 777 77 77"
                  required
                  onFocus={handlePhoneFocus}
                  name='tel'
                /> */}
                <FormInput
                  id="tel"
                  label="Номер телефона"
                  type="tel"
                  inputName="tel"
                  placeholder="+7 (777) 777 77 77"
                  value={phone}
                  onChange={handleChange("phone", setPhone)}
                  className={`${styles.formInput} ${
                    showErrors && errors.phone ? styles.errorBorder : ""
                  }`}
                />
                {showErrors && errors.phone && (
                  <ErrorMessage
                    text={errors.phone === errorEmpty ? "" : errors.phone}
                  />
                  // <div className={styles.errorMessage}>
                  //   <img
                  //     src="/images/modals/error.svg"
                  //     alt="Error icon"
                  //     className={styles.errorIcon}
                  //   />
                  //   <span className={styles.errorText}>{errors.phone}</span>
                  // </div>
                )}
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Описание компании</label>
                <textarea
                  className={`${styles.formInputDescription}  ${
                    showErrors && errors.description ? styles.errorBorder : ""
                  }`}
                  onChange={handleChange("description", setDescription)}
                  rows={7}
                  value={description}
                />
                {showErrors && errors.description && (
                  <ErrorMessage
                    text={
                      errors.description === errorEmpty
                        ? ""
                        : errors.description
                    }
                    noimg={true}
                  />
                  //
                )}
                {/* {description.length < 50 && (
                  <p className={styles.errorText}>
                    Введите не менее 50 символов
                  </p>
                )}
                {description.length > 1000 && (
                  <p className={styles.errorText}>
                    Введите не более 1000 символов
                  </p>
                )} */}
              </div>
            </div>
            <div className={styles.logoContainer}>
              <FormAvatar
                id="applicantPhoto"
                nameFile="applicantPhoto"
                accept=".jpg, .jpeg, .png, .bmp"
                onImageChange={handleLogoChange}
                employerAvatar={true}
                storeImage={logo}
              />
              {/* <label htmlFor="logo-upload" className={styles.formIcon}>
                {logoPreview ? (
                  <img
                    src={logoPreview}
                    alt="Uploaded logo"
                    className={styles.logoPreview}
                  />
                ) : (
                  <img
                    src="/images/modals/camera.svg"
                    alt="Добавить фото"
                    width={45}
                    height={45}
                  />
                )}

                <input
                  id="logo-upload"
                  type="file"
                  hidden
                  ref={fileInputRef}
                  accept="image/jpeg,image/png,image/jpg,image/bmp,"
                  // onChange={handleLogoChange}
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file.size > 6 * 1024 * 1024) {
                      alert('Файл должен быть не более 6МБ');
                      return;
                    }
                    handleLogoChange(e);
                  }}
                />
              </label>

              {logo ? (
                <p className={styles.formLabel}>{logo.name}</p>
              ) : (
                <button
                  type="button"
                  className={styles.buttonLogo}
                  onClick={handleButtonClick}
                >
                  Добавить фото
                </button>
              )} */}
            </div>
          </div>

          <div className={styles.formActions}>
            <Link href="/" passHref>
              <button type="button" className={styles.backButton}>
                Назад
              </button>
            </Link>
            <button type="submit" className={styles.nextButton}>
              Сохранить
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalFillCompanyInfo;
