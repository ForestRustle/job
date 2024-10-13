'use client';
import Link from 'next/link';
import { useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import usePreventScroll from '../../hooks/usePreventScroll';
import FormAddress from '../UI/Form/FormAddress/FormAddress';
import FormInput from '../UI/Form/FormInput/FormInput';
import FormAvatar from '../UI/Form/FormAvatar/FormAvatar';
import styles from './ModalFillCompanyInfo.module.scss';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
import { updatePage } from '@/store/vacancyDataSlice';
import {
  regexEmail,
  regexTaxNum,
  regexPhone,
  regexUrl,
  regexProfessionEducationWork,
} from '@/regex';

const ModalFillCompanyInfo = ({ open, handleNext }) => {
  usePreventScroll(open);

  const dispatch = useDispatch();
  const storeData = useSelector((state) => state.vacancyData.page3);

  const [companyName, setCompanyName] = useState(storeData.companyName || '');
  const [taxNumber, setTaxNumber] = useState(storeData.taxNumber || '');
  const [companyAddress, setCompanyAddress] = useState(
    storeData.companyAddress || ''
  );
  const [website, setWebsite] = useState(storeData.website || '');
  const [email, setEmail] = useState(storeData.email || '');
  const [phone, setPhone] = useState(storeData.phone || '');
  const [description, setDescription] = useState(storeData.description || '');
  const [logo, setLogo] = useState(storeData.companyLogo || null);

  const [showErrors, setShowErrors] = useState(false);
  const [errors, setErrors] = useState({
    taxNumber: '',
    email: '',
    phone: '',
    companyName: '',
    companyAddress: '',
    website: '',
    description: '',
  });

  const fileInputRef = useRef(null);

  const handleFieldChange = (field, setState) => (e) => {
    let value = e.target.value;

    setErrors((prevErrors) => ({
      ...prevErrors,
      [field]: '',
    }));

    if (field === 'companyName') {
      let updatedValue = value
        .replace(/\s{2,}/g, '  ')
        .replace(/^\s+|\s+$/g, ' ');
      if (updatedValue.length > 0) {
        value = updatedValue[0].toUpperCase() + updatedValue.slice(1);
      }
    }
    if (field === 'description') {
      value = value.replace(/\s{2,}/g, ' ');
      if (value.startsWith(' ')) {
        value = value.slice(1);
      }
      if (value.length > 0) {
        value = value[0].toUpperCase() + value.slice(1);
      }
    }

    // if (field === 'tel') {
    //   const inputValue = value.replace(/\D/g, "");
    //   let formattedValue = "+7(";

    //   if (inputValue.length > 1) formattedValue += `${inputValue.slice(1, 4)}`;
    //   if (inputValue.length >= 5)
    //     formattedValue += `)${inputValue.slice(4, 7)}`;
    //   if (inputValue.length >= 8)
    //     formattedValue += `-${inputValue.slice(7, 9)}`;
    //   if (inputValue.length >= 10)
    //     formattedValue += `-${inputValue.slice(9, 11)}`;

    //   const firstThreeDigits = inputValue.slice(1, 4);
    //   if (firstThreeDigits === "000") {
    //     setState("+7(");
    //   } else {
    //     setState(formattedValue);
    //   }
    // } else
    if (field === 'taxNumber') {
      const inputValue = value.replace(/\D/g, '');

      let formattedValue = '';
      if (inputValue.length > 0) formattedValue += `${inputValue.slice(0, 2)}`;
      if (inputValue.length >= 3)
        formattedValue += ` ${inputValue.slice(2, 4)}`;
      if (inputValue.length >= 5)
        formattedValue += ` ${inputValue.slice(4, 10)}`;
      if (inputValue.length >= 11)
        formattedValue += ` (${inputValue.slice(10, 12)}`;
      if (inputValue.length >= 12) formattedValue += `)`;

      setState(formattedValue);
    } else {
      setState(value);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Backspace' && taxNumber.endsWith(')')) {
      const newValue = taxNumber.slice(0, -1);
      setTaxNumber(newValue);
      event.preventDefault();
    }
  };
  // const handlePhoneFocus = (setState) => () => {
  //   setState("+7(");
  // };

  const handleDescriptionChange = (e) => {
    let value = e.target.value;

    value = value.replace(/\s{2,}/g, ' ');
    if (value.startsWith(' ')) {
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
        ? 'Поле не заполнено'
        : !regexProfessionEducationWork.test(companyName)
        ? 'Некорректное значение в поле'
        : companyName.startsWith('-') || companyName.endsWith('-')
        ? 'Удалите дефис вначале или конце строки'
        : companyName.length > 100
        ? 'Введите менее 100 символов'
        : '',
      taxNumber: !taxNumber
        ? 'Поле не заполнено'
        : !regexTaxNum.test(taxNumber)
        ? 'Некорретно введен налоговый номер (10-12 цифр)'
        : taxNumber.length < 12
        ? 'Заполните налоговый номер полностью'
        : '',
      companyAddress: !companyAddress ? 'Поле не заполнено' : '',
      website: !website
        ? ''
        : !regexUrl.test(website)
        ? 'Неправильный формат ссылки'
        : '',
      email: !email
        ? 'Поле не заполнено'
        : email.includes('--')
        ? 'Некорректное значение в поле: подряд два дефиса'
        : email.includes('——')
        ? 'Некорректное значение в поле: подряд два тире'
        : email.includes('––')
        ? 'Некорректное значение в поле: подряд два тире'
        : email.includes('__')
        ? 'Некорректное значение в поле: подряд два нижних подчеркивания'
        : !regexEmail.test(email)
        ? 'Некорректное значение в поле'
        : email.length > 254 || email.length < 6
        ? 'Введите не менее 6 и не более 254 символов'
        : '',
      tel: !phone
        ? 'Поле не заполнено'
        : !regexPhone.test(phone)
        ? 'Номер телефона должен содержать только цифры и минимум 11 цифр'
        : '',
      description: !description
        ? 'Поле не заполнено'
        : description.length < 50
        ? 'Введите не менее 50 символов'
        : description.length > 1000
        ? 'Введите не более 50 символов'
        : '',
    };

    setErrors(newErrors);

    return Object.values(newErrors).some((error) => error !== '');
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

  if (!open) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <form
          onSubmit={handleFormSubmit}
          className={styles.formModal}
          noValidate
        >
          <div className={styles.formContainer}>
            <div className={styles.formFields}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Название компании</label>
                <input
                  className={`${styles.formInput} ${
                    showErrors && errors.companyName ? styles.errorBorder : ''
                  }`}
                  value={companyName}
                  onChange={handleFieldChange('companyName', setCompanyName)}
                  required
                  maxLength={100}
                />
                {showErrors && errors.companyName && (
                  <ErrorMessage
                    text={
                      errors.companyName === 'Поле не заполнено'
                        ? ''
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
                    showErrors && errors.taxNumber ? styles.errorBorder : ''
                  }`}
                  value={taxNumber}
                  onKeyDown={handleKeyDown}
                  onChange={handleFieldChange('taxNumber', setTaxNumber)}
                  required
                />
                {showErrors && errors.taxNumber && (
                  <ErrorMessage
                    text={
                      errors.taxNumber === 'Поле не заполнено'
                        ? ''
                        : errors.taxNumber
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
                        companyAddress: '',
                      }));
                    }}
                    showLabel={false}
                    selectedInfo={companyAddress}
                    className={
                      showErrors && errors.companyAddress
                        ? styles.errorBorder
                        : ''
                    }
                  />
                </div>

                {showErrors && errors.companyAddress && (
                  <ErrorMessage
                    text={
                      errors.companyAddress === 'Поле не заполнено'
                        ? ''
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
                <label className={styles.formLabel}>Сайт компании</label>
                <input
                  className={`${styles.formInput} ${
                    showErrors && errors.website ? styles.errorBorder : ''
                  }`}
                  value={website}
                  onChange={handleFieldChange('website', setWebsite)}
                  required
                />
                {showErrors && errors.website && (
                  <ErrorMessage
                    text={
                      errors.website === 'Поле не заполнено'
                        ? ''
                        : errors.website
                    }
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
                <label className={styles.formLabel}>Email</label>
                <input
                  className={`${styles.formInput} ${
                    showErrors && errors.email ? styles.errorBorder : ''
                  }`}
                  type="email"
                  value={email}
                  onChange={handleFieldChange('email', setEmail)}
                  placeholder="example@gmail.com"
                  required
                />
                {showErrors && errors.email && (
                  <ErrorMessage
                    text={
                      errors.email === 'Поле не заполнено' ? '' : errors.email
                    }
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
                  onChange={handleFieldChange('tel', setPhone)}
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
                  onChange={handleFieldChange('tel', setPhone)}
                  className={`${styles.formInput} ${
                    showErrors && errors.tel ? styles.errorBorder : ''
                  }`}
                />
                {showErrors && errors.phone && (
                  <ErrorMessage
                    text={
                      errors.phone === 'Поле не заполнено' ? '' : errors.phone
                    }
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
                    showErrors && errors.description ? styles.errorBorder : ''
                  }`}
                  onChange={handleFieldChange('description', setDescription)}
                  rows={7}
                  value={description}
                />
                {showErrors && errors.description && (
                  <ErrorMessage
                    text={
                      errors.description === 'Поле не заполнено'
                        ? ''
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
