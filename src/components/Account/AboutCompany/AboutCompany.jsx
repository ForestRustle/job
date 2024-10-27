'use client';
import { useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import FormAddress from '@/components/UI/Form/FormAddress/FormAddress';
import FormInput from '@/components/UI/Form/FormInput/FormInput';
import FormAvatar from '@/components/UI/Form/FormAvatar/FormAvatar';
import styles from './AboutCompany.module.scss';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
import Notification from '@/components/UI/Notification/Notification';
import { updatePageEmployer } from '@/store/accountEmployerDataSlice';
import {
  regexEmail,
  regexTaxNum,
  regexPhone,
  regexUrl,
  regexProfessionEducationWork,
} from '@/regex';
import {
  errorEmpty,
  errorMaxSymbols,
  errorMinSymbols,
  errorSymbol,
  errorTaxNumberFormat,
  errorPhoneFormat,
  errorUrlFormat,
  errorEmailFormat,
} from '@/error';

const AboutCompany = () => {
  const dispatch = useDispatch();

  const employerDataFromAccount = useSelector(
    (state) => state.accountEmployerData
  );
  const dataForThisForm = {
    taxNumber: employerDataFromAccount.page0.taxNumber,
    email: employerDataFromAccount.page0.email,
    phone: employerDataFromAccount.page0.phone,
    companyName: employerDataFromAccount.page0.companyName,
    companyAddress: employerDataFromAccount.page0.companyAddress,
    website: employerDataFromAccount.page0.website,
    description: employerDataFromAccount.page0.description,
    companyLogo: employerDataFromAccount.page0.companyLogo,
  };
  const [showNotification, setShowNotification] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [errors, setErrors] = useState({
    taxNumber: '',
    email: '',
    phone: '',
    companyName: '',
    companyAddress: '',
    website: '',
    description: '',
  });
  const [showErrors, setShowErrors] = useState(false);

  const [companyName, setCompanyName] = useState(dataForThisForm.companyName);
  const [taxNumber, setTaxNumber] = useState(dataForThisForm.taxNumber);
  const [companyAddress, setCompanyAddress] = useState(
    dataForThisForm.companyAddress
  );
  const [website, setWebsite] = useState(dataForThisForm.website);
  const [email, setEmail] = useState(dataForThisForm.email);
  const [phone, setPhone] = useState(dataForThisForm.phone);
  const [description, setDescription] = useState(dataForThisForm.description);
  const [logo, setLogo] = useState(dataForThisForm.companyLogo || null);

  const handleFieldChange = (field, setState) => (e) => {
    let value = e.target.value;

    setErrors((prevErrors) => ({
      ...prevErrors,
      [field]: '',
    }));
    if (field === 'email') {
      value = value.trim();
    }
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
    setState(value);
  };

  const handleLogoChange = (imageData) => {
    setLogo(imageData);
  };

  const validateForm = () => {
    const newErrors = {
      companyName: !companyName
        ? errorEmpty
        : !regexProfessionEducationWork.test(companyName)
        ? errorSymbol
        : companyName.startsWith('-') || companyName.endsWith('-')
        ? errorSymbol + ': дефис в начале или конце'
        : companyName.length > 100
        ? errorMaxSymbols(100)
        : '',
      taxNumber: !taxNumber
        ? errorEmpty
        : !regexTaxNum.test(taxNumber)
        ? errorTaxNumberFormat
        : taxNumber.length < 12
        ? errorMinSymbols(10)
        : '',
      companyAddress:
        !companyAddress || companyAddress === '' ? errorEmpty : '',
      website: !website ? '' : !regexUrl.test(website) ? errorUrlFormat : '',
      email: !email
        ? errorEmpty
        : email.includes('--')
        ? errorSymbol + ': подряд два дефиса'
        : email.includes('——')
        ? errorSymbol + ': подряд два тире'
        : email.includes('––')
        ? errorSymbol + ': подряд два тире'
        : email.includes('__')
        ? errorSymbol + ': подряд два __'
        : email.includes('..')
        ? errorSymbol + ': подряд две точки'
        : !regexEmail.test(email)
        ? errorEmailFormat
        : email.length < 6
        ? errorMinSymbols(6)
        : email.length > 254
        ? errorMaxSymbols(254)
        : '',
      phone: !phone
        ? errorEmpty
        : phone.length < 18
        ? errorMinSymbols(11)
        : phone.length > 18
        ? errorMaxSymbols(11)
        : !regexPhone.test(phone)
        ? errorPhoneFormat
        : '',
      description: !description
        ? errorEmpty
        : description.length < 50
        ? errorMinSymbols(50)
        : description.length > 1000
        ? errorMaxSymbols(1000)
        : '',
    };

    setErrors(newErrors);

    return Object.values(newErrors).some((error) => error !== '');
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setShowErrors(true);
    if (!validateForm()) {
      setIsSaving(true);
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
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setIsSaving(false);
      setShowNotification(true);
      dispatch(updatePageEmployer({ pageIndex: 0, data: formData }));
    }
  };

  return (
    <div className={styles.modalContent}>
      {showNotification && (
        <div className={styles.notification}>
          <Notification
            text="Изменения сохранены"
            onClose={() => setShowNotification(false)}
          />
        </div>
      )}
      <div
        role="form"
        // onSubmit={handleFormSubmit}
        className={styles.formModal}
        noValidate
      >
        <div className={styles.formContainer}>
          <div className={styles.formFields}>
            <div className={styles.formGroup}>
              <FormInput
                className={`${styles.formInput} ${
                  showErrors && errors.companyName ? styles.errorBorder : ''
                }`}
                value={companyName}
                onChange={handleFieldChange('companyName', setCompanyName)}
                id="companyName"
                label="Название компании"
                type="text"
                inputName="companyName"
              />
              {/* <label className={styles.formLabel}>Название компании</label>
              <input
                className={`${styles.formInput} ${
                  showErrors && errors.companyName ? styles.errorBorder : ''
                }`}
                value={companyName}
                onChange={handleFieldChange('companyName', setCompanyName)}
                // required
                maxLength={100}
              /> */}
              {showErrors && errors.companyName && (
                <ErrorMessage
                  text={
                    errors.companyName === errorEmpty ? '' : errors.companyName
                  }
                />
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
                onChange={handleFieldChange('taxNumber', setTaxNumber)}
                disabled
              />
              {showErrors && errors.taxNumber && (
                <ErrorMessage
                  text={errors.taxNumber === errorEmpty ? '' : errors.taxNumber}
                />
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
                    errors.companyAddress === errorEmpty
                      ? ''
                      : errors.companyAddress
                  }
                />
              )}
            </div>
            <div className={styles.formGroup}>
              {/* <label className={styles.formLabel}>Сайт компании</label>
              <input
                className={`${styles.formInput} ${
                  showErrors && errors.website ? styles.errorBorder : ''
                }`}
                value={website}
                onChange={handleFieldChange('website', setWebsite)}
              /> */}
              <FormInput
                className={`${styles.formInput} ${
                  showErrors && errors.website ? styles.errorBorder : ''
                }`}
                value={website}
                onChange={handleFieldChange('website', setWebsite)}
                id="website"
                label="Сайт компании"
                type="url"
                inputName="website"
              />
              {showErrors && errors.website && (
                <ErrorMessage
                  text={errors.website === errorEmpty ? '' : errors.website}
                />
              )}
            </div>
            <div className={styles.formGroup}>
              <FormInput
                className={`${styles.formInput} ${
                  showErrors && errors.email ? styles.errorBorder : ''
                }`}
                type="email"
                value={email}
                onChange={handleFieldChange('email', setEmail)}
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
                onChange={handleFieldChange('email', setEmail)}
                placeholder="example@gmail.com"
              /> */}

              {showErrors && errors.email && (
                <ErrorMessage
                  text={errors.email === errorEmpty ? '' : errors.email}
                />
              )}
            </div>
            <div className={styles.formGroup}>
              <FormInput
                id="phone"
                label="Номер телефона"
                type="tel"
                inputName="phone"
                placeholder="+7 (777) 777 77 77"
                value={phone}
                onChange={handleFieldChange('phone', setPhone)}
                className={`${styles.formInput} ${
                  errors.phone ? styles.errorBorder : ''
                }`}
              />

              {showErrors && errors.phone && (
                <ErrorMessage
                  text={errors.phone === errorEmpty ? '' : errors.phone}
                />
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
                    errors.description === errorEmpty ? '' : errors.description
                  }
                  noimg={true}
                />
              )}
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
          </div>
        </div>

        <div className={styles.formActions}>
          <button
            type="submit"
            className={styles.nextButton}
            onClick={handleFormSubmit}
            disabled={isSaving}
          >
            Сохранить
          </button>
        </div>
      </div>
    </div>
  );
};

export default AboutCompany;
