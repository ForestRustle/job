import { useEffect, useState } from 'react';
import { toUnicode } from 'punycode/';
import { useSelector, useDispatch } from 'react-redux';
import Notification from '@/components/UI/Notification/Notification';
import { updatePageApplicant } from '@/store/accountApplicantDataSlice';
import styles from './About.module.scss';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
import FormInput from '@/components/UI/Form/FormInput/FormInput';
import { regexEmail, regexNameSurname, regexPhone } from '@/regex';
import {
    errorEmailFormat,
    errorEmpty,
    errorMaxSymbols,
    errorMinSymbols,
    errorPhoneFormat,
    errorSymbol,
} from '@/error';
import { patchApplicantData, updateAccountUser } from '@/store/API/accountUserSlice';
import { useUserId } from '@/hooks/useUserId';
import { updateNavToBackPage } from '@/store/navigationSlice';
import { linkHrefApplicantAccount } from '@/Links';
import { normalizeFormText } from '@/utils/normalizeFormText';
import { normalizeTelForSubmit } from '@/helpers/formatNumberInput';

const About = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(
            updateNavToBackPage({
                key: 'backPage',
                data: {
                    link: linkHrefApplicantAccount,
                    title: 'Аккаунт',
                    currentPageTitle: 'О себе',
                },
            })
        );
    }, [dispatch]);

    const accountUserData = useSelector((state) => state.accountUser.applicant);

    const [formData, setFormData] = useState({
        first_name: accountUserData.first_name || '',
        last_name: accountUserData.last_name || '',
        user: {
            email: accountUserData.user.email || '',
            phone: accountUserData.user.phone || '',
        },
    });

    useEffect(() => {
        if (accountUserData) {
            setFormData({
                first_name: accountUserData.first_name || '',
                last_name: accountUserData.last_name || '',
                user: {
                    email: accountUserData.user.email || '',
                    phone: accountUserData.user.phone || '',
                },
            });
        }
    }, [accountUserData]);

    const [showNotification, setShowNotification] = useState(false);
    const [didSubmit, setDidSubmit] = useState(false);

    const [errors, setErrors] = useState({});
    const [isSaving, setIsSaving] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        let updatedValue = value;

        if (name === 'first_name' || name === 'last_name') {
            updatedValue = value.replace(/\s{2,}/g, ' ').trim();
            if (updatedValue) {
                updatedValue = updatedValue
                    .split(/[- ]/)
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(name === 'first_name' || name === 'last_name' ? ' ' : '-');
            }
        }

        if (name === 'email') {
            updatedValue = updatedValue.trim();
        }

        setFormData((prev) =>
            name === 'email' || name === 'phone'
                ? {
                      ...prev,
                      user: { ...prev.user, [name]: updatedValue },
                  }
                : { ...prev, [name]: updatedValue }
        );

        if (errors[name]) {
            setErrors((prev) => {
                const { [name]: _omitted, ...rest } = prev;
                return rest;
            });
        }
    };

    const validateForm = () => {
        const normalizedData = normalizeFormText(formData);
        const newErrors = {};

        if (!normalizedData.first_name) newErrors.first_name = errorEmpty;
        else if (!regexNameSurname.test(normalizedData.first_name))
            newErrors.first_name = errorSymbol;
        else if (normalizedData.first_name.length > 30) newErrors.first_name = errorMaxSymbols(30);

        if (!normalizedData.last_name) newErrors.last_name = errorEmpty;
        else if (!regexNameSurname.test(normalizedData.last_name))
            newErrors.last_name = errorSymbol;
        else if (normalizedData.last_name.length > 30) newErrors.last_name = errorMaxSymbols(30);

        if (!normalizedData.user.email) newErrors.email = errorEmpty;
        else if (!regexEmail.test(normalizedData.user.email)) newErrors.email = errorEmailFormat;
        else if (normalizedData.user.email.length < 6) newErrors.email = errorMinSymbols(6);
        else if (normalizedData.user.email.length > 254) newErrors.email = errorMaxSymbols(254);

        if (!normalizedData.user.phone) newErrors.phone = errorEmpty;
        else if (!regexPhone.test(normalizedData.user.phone)) newErrors.phone = errorPhoneFormat;

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        setIsSaving(true);

        const normalizedData = normalizeFormText(formData);
        const normalizedTel = normalizeTelForSubmit(normalizedData.user.phone);
        const payload = {
            ...normalizedData,
            user: {
                ...normalizedData.user,
                phone: normalizedTel,
            },
        };
        try {
            const updatedData = await dispatch(
                patchApplicantData({ user_id: useUserId('access_token'), data: payload })
            ).unwrap();

            setFormData({
                first_name: updatedData.first_name || '',
                last_name: updatedData.last_name || '',
                user: {
                    email: updatedData.user.email || '',
                    phone: updatedData.user.phone || '',
                },
            });
            setDidSubmit(true);
            setShowNotification(true);
        } catch (error) {
            setErrors((prevErrors) => ({
                ...prevErrors,
                phone: error.user?.phone || error.phone || 'Ошибка сервера',
            }));
        } finally {
            setIsSaving(false);
        }
    };

    // Reset notification flags whenever formData changes after a submit
    useEffect(() => {
        if (didSubmit) {
            setDidSubmit(false);
            setShowNotification(false);
        }
    }, [formData.first_name, formData.last_name, formData.user.phone, formData.user.email]);

    return (
        <div className={styles.container}>
            {didSubmit && showNotification && (
                <div className={styles.notification}>
                    <Notification
                        text="Изменения сохранены"
                        onClose={() => setShowNotification(false)}
                    />
                </div>
            )}

            <form onSubmit={handleSubmit} className={styles.form} role="form">
                <div className={styles.formCard}>
                    <div className={styles.formGroup}>
                        <FormInput
                            label="Имя"
                            type="text"
                            id="first_name"
                            inputName="first_name"
                            value={formData.first_name}
                            onChange={handleChange}
                            className={`${styles.input} ${errors.first_name ? styles.errorBorder : ''}`}
                        />
                        {errors.first_name && <ErrorMessage text={errors.first_name} />}
                    </div>

                    <div className={styles.formGroup}>
                        <FormInput
                            label="Фамилия"
                            type="text"
                            id="last_name"
                            inputName="last_name"
                            value={formData.last_name}
                            onChange={handleChange}
                            className={`${styles.input} ${errors.last_name ? styles.errorBorder : ''}`}
                        />
                        {errors.last_name && <ErrorMessage text={errors.last_name} />}
                    </div>

                    <div className={styles.formGroup}>
                        <FormInput
                            label="Email"
                            type="email"
                            id="email"
                            inputName="email"
                            value={formData.user.email ? toUnicode(formData.user.email) : ''}
                            onChange={handleChange}
                            disabled
                            className={`${styles.input} ${errors.email ? styles.errorBorder : ''}`}
                        />
                        {errors.email && <ErrorMessage text={errors.email} />}
                    </div>

                    <div className={styles.formGroup}>
                        <FormInput
                            label="Номер телефона"
                            type="tel"
                            id="phone"
                            inputName="phone"
                            value={formData.user.phone}
                            onChange={handleChange}
                            className={`${styles.input} ${errors.phone ? styles.errorBorder : ''}`}
                        />
                        {errors.phone && <ErrorMessage text={errors.phone} />}
                    </div>
                </div>

                <button type="submit" className={styles.button} disabled={isSaving}>
                    Сохранить
                </button>
            </form>
        </div>
    );
};

export default About;
