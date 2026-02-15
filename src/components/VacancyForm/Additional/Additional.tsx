'use client';
import styles from './Additional.module.scss';
import FormButton from '@/components/UI/Form/FormButton/FormButton';
import FormLanguages from '@/components/UI/Form/FormLanguages/FormLanguages';
import FormRadio from '@/components/UI/Form/FormRadio/FormRadio';
import { useEditVacancy } from '@/contexts/EditVacancyContext';

const Additional = () => {
    // Получаем данные и методы из контекста
    const { additionalInfo } = useEditVacancy();
    const {
        formData,
        levels,
        langErrors,
        errRadio,
        handleRadioChange,
        clearLangError,
        handleBack,
        handlePublic,
        handleSaveToArchive,
    } = additionalInfo;

    return (
        <div className={styles.rightBlock}>
            <div className={styles.rightBlock__education}>
                <label
                    id="lableRadio"
                    className={errRadio ? styles.label__title_err : styles.label__title}
                >
                    Уровень образования кандидата
                </label>
                <div className={styles.wrap}>
                    {levels.map((level, index) => (
                        <FormRadio
                            key={`${index}`}
                            label={level}
                            idRadio={`education-${index}`}
                            nameRadio={`education-`}
                            selectedValue={formData.education_level}
                            onChange={handleRadioChange}
                            value={index + 1}
                        />
                    ))}
                </div>
            </div>
            <div className={styles.rightBlock__languages}>
                <FormLanguages langErrors={langErrors} clearLangError={clearLangError} />
            </div>
            <div className={styles.rightBlock__buttons}>
                <FormButton
                    onClickNext={handlePublic}
                    onClickBack={handleBack}
                    onSaveToArchive={handleSaveToArchive}
                />
            </div>
        </div>
    );
};

export default Additional;
