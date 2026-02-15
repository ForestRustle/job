'use client';
import styles from './GeneralInfo.module.scss';
import FormInput from '@/components/UI/Form/FormInput/FormInput';
import FormCheckbox from '@/components/UI/Form/FormCheckbox/FormCheckbox';
import FormButton from '@/components/UI/Form/FormButton/FormButton';
import FormAddress from '@/components/UI/Form/FormAddress/FormAddress';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
import Notification from '@/components/UI/Notification/Notification';
import LoadingSpinner from '@/components/UI/LoadingSpinner/LoadingSpinner';
import { regexSalary } from '@/regex';
import { useEditVacancy } from '@/contexts/EditVacancyContext';

const GeneralInfo = ({ id_vacancy }) => {
    // Получаем все данные и методы из контекста
    const { generalInfo } = useEditVacancy();
    const {
        formData,
        errors,
        checkboxValue,
        showNotification,
        disabledCity,
        disabledExperience,
        isLoading,
        workFormat,
        workSchedule,
        handleInputChange,
        handleCheckboxChange,
        handleAddressChange,
        handleNext,
        handleCancel,
        getErrorClass,
        setShowNotification,
    } = generalInfo;

    return (
        <div className={styles.form__page_0}>
            {isLoading ? (
                <LoadingSpinner />
            ) : (
                <>
                    {showNotification && (
                        <div className={styles.notification}>
                            <Notification
                                text="Адрес удалён"
                                btnName="Отменить"
                                onClick={handleCancel}
                                onClose={() => setShowNotification(false)}
                            />
                        </div>
                    )}
                    <div className={styles.form}>
                        <div className={styles.inputWrapper}>
                            <FormInput
                                id="position"
                                label="Профессия"
                                type="text"
                                inputName="position"
                                value={formData.position}
                                onChange={handleInputChange}
                                className={getErrorClass('position') ? styles.errorInput : ''}
                            />
                            {errors.find((error) => error.id === 'position') && (
                                <ErrorMessage
                                    text={errors.find((error) => error.id === 'position').text}
                                />
                            )}
                        </div>
                        <div className={styles.inputWrapper}>
                            <div className={styles.wrap}>
                                <label className={styles.label}>Заработная плата</label>
                                <div className={styles.box}>
                                    <FormInput
                                        limit="от"
                                        id="salary_from"
                                        type="textsalary"
                                        inputName="salary_from"
                                        value={formData.salary_from}
                                        onChange={handleInputChange}
                                        className={
                                            getErrorClass('salary') || getErrorClass('salary_from')
                                                ? styles.errorInput
                                                : ''
                                        }
                                        pattern={regexSalary}
                                    />
                                    <FormInput
                                        id="salary"
                                        type="textsalary"
                                        inputName="salary_to"
                                        limit={formData.salary_to ? 'до' : 'до, ₽'}
                                        value={formData.salary_to}
                                        pattern={regexSalary}
                                        onChange={handleInputChange}
                                        className={
                                            getErrorClass('salary') || getErrorClass('salary_to')
                                                ? styles.errorInput
                                                : ''
                                        }
                                    />
                                </div>
                            </div>
                            {errors.find((error) => error.id === 'salary_from') && (
                                <ErrorMessage
                                    text={errors.find((error) => error.id === 'salary_from').text}
                                />
                            )}
                            {errors.find((error) => error.id === 'salary_to') && (
                                <ErrorMessage
                                    text={errors.find((error) => error.id === 'salary_to').text}
                                />
                            )}
                            {errors.find((error) => error.id === 'salary') && (
                                <ErrorMessage
                                    text={errors.find((error) => error.id === 'salary').text}
                                />
                            )}
                        </div>
                        <div className={styles.city}>
                            <div className={styles.inputWrapper}>
                                <FormInput
                                    id="city"
                                    label="Город"
                                    type="text"
                                    inputName="city"
                                    disabled={disabledCity}
                                    value={formData.city}
                                    onChange={handleInputChange}
                                    className={getErrorClass('city') ? styles.errorInput : ''}
                                />
                                {errors.find((error) => error.id === 'city') && (
                                    <ErrorMessage
                                        text={errors.find((error) => error.id === 'city').text}
                                    />
                                )}
                            </div>
                            <FormCheckbox
                                array={['Можно удалённо']}
                                nameCheckbox="remote_is_available"
                                id="remote_is_available"
                                selectedValues={checkboxValue.remote_is_available}
                                onChange={(value) =>
                                    handleCheckboxChange('remote_is_available', value)
                                }
                                className={
                                    getErrorClass('remote_is_available') ? styles.errorInput : ''
                                }
                            />
                        </div>
                        <div className={styles.inputWrapper}>
                            <FormAddress
                                disabled={disabledCity}
                                id="address"
                                selectedInfo={formData.address}
                                className={getErrorClass('address') ? styles.errorInput : ''}
                                onChange={handleAddressChange}
                            />
                            {errors.find((error) => error.id === 'address') && (
                                <ErrorMessage
                                    text={errors.find((error) => error.id === 'address').text}
                                />
                            )}
                        </div>
                        <div className={styles.wrap}>
                            <div className={styles.inputWrapper}>
                                <label
                                    className={
                                        disabledExperience
                                            ? `${styles.label} ${styles.disabled}`
                                            : `${styles.label} `
                                    }
                                >
                                    Опыт работы
                                </label>
                                <div className={styles.box}>
                                    <FormInput
                                        id="experience"
                                        type="number"
                                        inputName="experience_from"
                                        limit={formData.experience_from ? 'от' : 'от, лет'}
                                        disabled={disabledExperience}
                                        value={formData.experience_from}
                                        onChange={handleInputChange}
                                        className={
                                            getErrorClass('experience') ||
                                            getErrorClass('experience_from')
                                                ? styles.errorInput
                                                : ''
                                        }
                                    />
                                    <FormInput
                                        id="experience"
                                        type="number"
                                        inputName="experience_to"
                                        disabled={disabledExperience}
                                        limit={formData.experience_to ? 'до' : 'до, лет'}
                                        value={formData.experience_to}
                                        onChange={handleInputChange}
                                        className={
                                            getErrorClass('experience') ||
                                            getErrorClass('experience_to')
                                                ? styles.errorInput
                                                : ''
                                        }
                                    />
                                </div>
                                {errors.find((error) => error.id === 'experience_from') && (
                                    <ErrorMessage
                                        text={
                                            errors.find((error) => error.id === 'experience_from')
                                                .text
                                        }
                                    />
                                )}
                                {errors.find((error) => error.id === 'experience_to') && (
                                    <ErrorMessage
                                        text={
                                            errors.find((error) => error.id === 'experience_to')
                                                .text
                                        }
                                    />
                                )}
                                {errors.find((error) => error.id === 'experience') && (
                                    <ErrorMessage
                                        text={
                                            errors.find((error) => error.id === 'experience').text
                                        }
                                    />
                                )}
                            </div>
                            <FormCheckbox
                                array={['Без опыта']}
                                nameCheckbox="no_experience"
                                id="experience"
                                onChange={(value) => handleCheckboxChange('no_experience', value)}
                                selectedValues={checkboxValue.no_experience}
                            />
                        </div>
                        <div className={styles.checkbox}>
                            <FormCheckbox
                                label="График работы"
                                array={workSchedule}
                                nameCheckbox="work_schedule"
                                id="work_schedule"
                                selectedValues={formData.work_schedule}
                                onChange={(value) => handleCheckboxChange('work_schedule', value)}
                                className={getErrorClass('work_schedule') ? styles.errorInput : ''}
                            />
                            <FormCheckbox
                                label="Формат работы"
                                array={workFormat}
                                nameCheckbox="work_format"
                                id="work_format"
                                selectedValues={formData.work_format}
                                onChange={(value) => handleCheckboxChange('work_format', value)}
                                className={getErrorClass('work_format') ? styles.errorInput : ''}
                            />
                        </div>
                    </div>
                    <FormButton themeBack="none" onClickNext={handleNext} />
                </>
            )}
        </div>
    );
};

export default GeneralInfo;
