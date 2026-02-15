'use client';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
import { toUnicode } from 'punycode/';
import {
    errorEmailFormat,
    errorEmpty,
    errorMaxSymbols,
    errorMinSymbols,
    errorPhoneFormat,
    errorSymbol,
    errorSymbolinCompanyName,
    // errorTaxNumberFormat,
    errorInnFormat,
    errorUrlFormat,
} from '@/error';
import { useUserId } from '@/hooks/useUserId';
import {
    regexEmail,
    regexPhone,
    regexProfessionEducationWork,
    regexLetterNumberInCompanyName,
    // regexTaxNum,
    regexINN,
    regexUrl,
} from '@/regex';
import {
    getEmployerData,
    patchEmployerData,
    updateAccountUser,
} from '@/store/API/accountUserSlice';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import usePreventScroll from '../../hooks/usePreventScroll';
import FormAddress from '../UI/Form/FormAddress/FormAddress';
import FormAvatar from '../UI/Form/FormAvatar/FormAvatar';
import FormInput from '../UI/Form/FormInput/FormInput';
import FormText from '../UI/Form/FormText/FormText';
import styles from './ModalFillCompanyInfo.module.scss';
import { useFormateINN } from '@/hooks/useFormateINN';
import { normalizeFormText } from '@/utils/normalizeFormText';
import { normalizeTelForSubmit } from '@/helpers/formatNumberInput';

const ModalFillCompanyInfo = ({ open, handleNext }) => {
    usePreventScroll(open);
    const dispatch = useDispatch();

    const accountUserData = useSelector((state) => state.accountUser.employer);
    const accountPatchErrors = useSelector((state) => state.accountUser.responseErrors);
    const token = useUserId('access_token');

    useEffect(() => {
        console.log('Account data:', accountUserData);
        dispatch(getEmployerData(useUserId('access_token')));
    }, [dispatch]);

    const [formData, setFormData] = useState({
        company_name: accountUserData.company_name || '',
        tux_number: accountUserData.tux_number || '',
        logoFile: null,
        logoPreview: accountUserData.logo || null,
        legal_address: accountUserData.legal_address || '',
        url: accountUserData.url || '',
        description: accountUserData.description || '',
        user: {
            email: accountUserData.user.email || '',
            phone: accountUserData.user.phone || '',
        },
    });

    useEffect(() => {
        if (accountUserData && accountUserData.user) {
            setFormData({
                company_name: accountUserData.company_name || '',
                tux_number: accountUserData.tux_number || '',
                logoFile: null,
                logoPreview: accountUserData.logo || null,
                legal_address: accountUserData.legal_address || '',
                url: accountUserData.url || '',
                description: accountUserData.description || '',
                user: {
                    email: accountUserData.user.email || '',
                    phone: accountUserData.user.phone || '',
                },
            });
        }
    }, [accountUserData]);

    const [showErrors, setShowErrors] = useState(false);
    const [errors, setErrors] = useState({
        tux_number: '',
        email: '',
        phone: '',
        company_name: '',
        legal_address: '',
        url: '',
        description: '',
    });

    const fileInputRef = useRef(null);

    useEffect(() => {
        if (accountPatchErrors && accountPatchErrors.length > 0) {
            const phoneError = accountPatchErrors[0]?.phone;
            if (phoneError) {
                setErrors((prevErrors) => ({
                    ...prevErrors,
                    phone: phoneError,
                }));
                setShowErrors(true);
            }
        } else if (accountPatchErrors && accountPatchErrors.length === 0) {
            setErrors((prevErrors) => ({
                ...prevErrors,
                phone: '',
            }));
        }
    }, [accountPatchErrors]);

    const handleChange = (e) => {
        let value = e.target.value;
        const name = e.target.name;

        setErrors((prevErrors) => ({
            ...prevErrors,
            [name]: '',
        }));

        if (name === 'company_name') {
            let updatedValue = value.replace(/\s{2,}/g, '  ').replace(/^\s+|\s+$/g, ' ');
            if (updatedValue.length > 0) {
                value = updatedValue[0].toUpperCase() + updatedValue.slice(1);
            }
        }

        if (name === 'email') {
            value = value.trim();
        }
        if (name === 'description') {
            value = value.replace(/\s{2,}/g, ' ');
            if (value.startsWith(' ')) {
                value = value.slice(1);
            }
            if (value.length > 0) {
                value = value[0].toUpperCase() + value.slice(1);
            }
        }

        setFormData((prevData) => {
            if (name === 'email' || name === 'phone') {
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

    const handleLogoChange = (imageData) => {
        if (imageData === null) {
            setFormData((prevData) => ({
                ...prevData,
                logoFile: null,
                logoPreview: null,
            }));
        } else {
            setFormData((prevData) => ({
                ...prevData,
                logoFile: imageData.file,
                logoPreview: imageData.preview,
            }));
        }
    };

    const validateForm = () => {
        const normalizedData = normalizeFormText(formData);
        const newErrors = {
            company_name: !normalizedData.company_name
                ? errorEmpty
                : !regexLetterNumberInCompanyName.test(normalizedData.company_name)
                  ? errorSymbolinCompanyName
                  : normalizedData.company_name.startsWith('-') ||
                      normalizedData.company_name.endsWith('-') ||
                      normalizedData.company_name.startsWith('—') ||
                      normalizedData.company_name.endsWith('—')
                    ? errorSymbol + ': дефис в начале или конце'
                    : normalizedData.company_name.length < 2
                      ? errorMinSymbols(2)
                      : normalizedData.company_name.length > 100
                        ? errorMaxSymbols(100)
                        : '',
            tux_number: !normalizedData.tux_number
                ? errorEmpty
                : !regexINN.test(normalizedData.tux_number)
                  ? errorInnFormat
                  : normalizedData.tux_number.length !== 10 &&
                      normalizedData.tux_number.length !== 12
                    ? 'ИНН должен содержать 10 или 12 цифр'
                    : '',
            legal_address:
                !normalizedData.legal_address || normalizedData.legal_address === ''
                    ? errorEmpty
                    : '',
            url: !normalizedData.url
                ? ''
                : !regexUrl.test(normalizedData.url)
                  ? errorUrlFormat
                  : '',
            email: !normalizedData.user.email
                ? errorEmpty
                : normalizedData.user.email.includes('--')
                  ? errorSymbol + ': подряд два дефиса'
                  : normalizedData.user.email.includes('——')
                    ? errorSymbol + ': подряд два тире'
                    : normalizedData.user.email.includes('––')
                      ? errorSymbol + ': подряд два тире'
                      : normalizedData.user.email.includes('__')
                        ? errorSymbol + ': подряд два __'
                        : normalizedData.user.email.includes('..')
                          ? errorSymbol + ': подряд две точки'
                          : !regexEmail.test(normalizedData.user.email)
                            ? errorEmailFormat
                            : normalizedData.user.email.length < 6
                              ? errorMinSymbols(6)
                              : normalizedData.user.email.length > 254
                                ? errorMaxSymbols(254)
                                : '',
            phone: !normalizedData.user.phone
                ? errorEmpty
                : !regexPhone.test(normalizedData.user.phone)
                  ? errorPhoneFormat
                  : '',
            description: !normalizedData.description
                ? errorEmpty
                : normalizedData.description.length < 50
                  ? errorMinSymbols(50)
                  : normalizedData.description.length > 3000
                    ? errorMaxSymbols(3000)
                    : '',
        };

        setErrors(newErrors);

        return Object.values(newErrors).some((error) => error !== '');
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        const hasErrors = validateForm();
        setShowErrors(true);
        if (hasErrors) {
            return;
        }
        const normalizedData = normalizeFormText(formData);
        const normalizedTel = normalizeTelForSubmit(normalizedData.user.phone);

        try {
            let logoToSend;
            if (normalizedData.logoFile instanceof File) {
                logoToSend = normalizedData.logoFile;
            } else if (normalizedData.logoFile === null && normalizedData.logoPreview === null) {
                logoToSend = null;
            } else {
                logoToSend = undefined;
            }

            const result = await dispatch(
                patchEmployerData({
                    user_id: useUserId('access_token'),
                    data: {
                        ...normalizedData,
                        user: { ...normalizedData.user, phone: normalizedTel },
                    },
                    logo: logoToSend,
                })
            ).unwrap();

            setErrors((prevErrors) => ({
                ...prevErrors,
                phone: '',
            }));

            dispatch(
                updateAccountUser({
                    user: 'employer',
                    data: result,
                })
            );
            handleNext();
        } catch (error) {
            console.log('Failed to update employer data:', error);
        }
    };

    const handleButtonClick = () => {
        fileInputRef.current.click();
    };

    if (!open) return null;

    return (
        <div className={styles.modalOverlay}>
            <div className={styles.modalContent}>
                <form onSubmit={handleFormSubmit} className={styles.formModal} noValidate>
                    <div className={styles.infoContainer}>
                        <Link href="/" passHref>
                            <img src="/images/chats/back.svg" alt="back" />
                        </Link>
                        <h1 className={styles.infoTitle}>Информация о компании</h1>
                    </div>
                    <div className={styles.formContainer}>
                        <div className={styles.logoContainer}>
                            <FormAvatar
                                id="applicantPhoto"
                                nameFile="applicantPhoto"
                                accept=".jpg, .jpeg, .png, .bmp"
                                onImageChange={handleLogoChange}
                                employerAvatar={true}
                                storeImage={formData.logoPreview}
                            />
                        </div>
                        <div className={styles.formFields}>
                            <div className={styles.formGroup}>
                                <FormInput
                                    className={`${styles.formInput} ${
                                        showErrors && errors.company_name ? styles.errorBorder : ''
                                    }`}
                                    value={formData.company_name}
                                    onChange={handleChange}
                                    id="company_name"
                                    label="Название компании"
                                    type="text"
                                    inputName="company_name"
                                />
                                {showErrors && errors.company_name && (
                                    <ErrorMessage
                                        text={
                                            errors.company_name === errorEmpty
                                                ? ''
                                                : errors.company_name
                                        }
                                    />
                                )}
                            </div>
                            <div className={styles.formGroup}>
                                <FormInput
                                    id="tux_number"
                                    label="ИНН компании"
                                    inputName="tux_number"
                                    value={useFormateINN(formData.tux_number)}
                                    disabled={true}
                                    onChange={handleChange}
                                    className={`${styles.formInput} ${
                                        showErrors && errors.tux_number ? styles.errorBorder : ''
                                    }`}
                                />
                                {showErrors && errors.tux_number && (
                                    <ErrorMessage
                                        text={
                                            errors.tux_number === errorEmpty
                                                ? ''
                                                : errors.tux_number
                                        }
                                    />
                                )}
                            </div>
                            <div className={styles.addressForm}>
                                <div className={styles.formGroup}>
                                    <FormAddress
                                        id="legal_address"
                                        onChange={(value) => {
                                            setFormData((prevData) => {
                                                return {
                                                    ...prevData,
                                                    legal_address: value,
                                                };
                                            });
                                            setErrors((prevErrors) => ({
                                                ...prevErrors,
                                                legal_address: '',
                                            }));
                                        }}
                                        selectedInfo={formData.legal_address}
                                        className={
                                            showErrors && errors.legal_address
                                                ? styles.errorBorder
                                                : ''
                                        }
                                    />
                                </div>

                                {showErrors && errors.legal_address && (
                                    <ErrorMessage
                                        text={
                                            errors.legal_address === errorEmpty
                                                ? ''
                                                : errors.legal_address
                                        }
                                    />
                                )}
                            </div>
                            <div className={styles.formGroup}>
                                <FormInput
                                    className={`${styles.formInput} ${
                                        showErrors && errors.url ? styles.errorBorder : ''
                                    }`}
                                    value={formData.url}
                                    onChange={handleChange}
                                    id="url"
                                    label="Сайт компании"
                                    type="url"
                                    inputName="url"
                                />
                                {showErrors && errors.url && (
                                    <ErrorMessage
                                        text={errors.url === errorEmpty ? '' : errors.url}
                                    />
                                )}
                            </div>
                            <div className={styles.formGroup}>
                                <FormInput
                                    className={`${styles.formInput} ${
                                        showErrors && errors.email ? styles.errorBorder : ''
                                    }`}
                                    type="email"
                                    value={
                                        formData.user.email ? toUnicode(formData.user.email) : ''
                                    }
                                    onChange={handleChange}
                                    placeholder="example@gmail.com"
                                    id="email"
                                    label="Email"
                                    inputName="email"
                                    disabled={true}
                                />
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
                                    value={formData.user.phone}
                                    onChange={handleChange}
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
                                <FormText
                                    className={`${styles.formInputDescription}  ${
                                        showErrors && errors.description ? styles.errorBorder : ''
                                    }`}
                                    onChange={handleChange}
                                    rows={7}
                                    name="description"
                                    value={formData.description}
                                    id="description"
                                    label="Описание компании"
                                    inputName="description"
                                />
                                {showErrors && errors.description && (
                                    <ErrorMessage
                                        text={
                                            errors.description === errorEmpty
                                                ? ''
                                                : errors.description
                                        }
                                        noimg={true}
                                    />
                                )}
                            </div>
                        </div>
                    </div>

                    <div className={styles.formActions}>
                        <Link href="/" className={styles.backButtonBox} passHref>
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
