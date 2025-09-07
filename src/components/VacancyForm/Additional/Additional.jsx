'use client';
import styles from './Additional.module.scss';
import FormButton from '@/components/UI/Form/FormButton/FormButton';
import FormLanguages from '@/components/UI/Form/FormLanguages/FormLanguages';
import FormRadio from '@/components/UI/Form/FormRadio/FormRadio';
import { setFirstPageForm } from '@/store/pageSlice';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  patchVacancy,
  postVacancy,
  updateVacancyKey,
} from '@/store/API/vacanciesSlice';
import { useRouter } from 'next/navigation';
import { linkHrefEmployerAccount } from '@/Links';
import { saveFormState } from '@/utils/formStateStorage';
import { setStep } from '@/store/progressSlice';
import { normalizeText } from '@/helpers/normalizeText';

const Additional = () => {
  const dispatch = useDispatch();

  const userData = useSelector((state) => {
    return state.accountUser.employer;
  });

  const vacancyData = useSelector((state) => state.vacancies.vacancy);
  const currentPage = useSelector((state) => state.page);
  const currentStep = useSelector((state) => state.progress.currentStep);
  const [isRadioSelected, setRadioSelected] = useState(false);
  const [errRadio, setErrRadio] = useState(false);
  const [langErrors, setLangErrors] = useState({});
  const levels = ['Среднее', 'Среднее специальное', 'Высшее', 'Не требуется'];
  const [formData, setFormData] = useState({
    id: vacancyData.id || null,
    language: vacancyData.language,
    education_level: vacancyData.education_level || null, //integer
  });

  useEffect(() => {
    setFormData((formData) => ({
      ...formData,
      language: vacancyData.language,
    }));
  }, [vacancyData.language]);

  useEffect(() => {
    saveFormState(currentPage, currentStep);
  }, [currentPage, currentStep]);



  useEffect(() => {
    if (Boolean(formData.education_level)) {
      setRadioSelected(true);
    }
  }, [formData.education_level]);

  const handleRadioChange = (response) => {
    const updatedValue = Number(response.target.value);
    setFormData((prevFormData) => ({
      ...prevFormData,
      education_level: updatedValue,
    }));
    setRadioSelected(true);
  };

  const handleBack = () => {
    dispatch(
      updateVacancyKey({
        key: 'education_level',
        data: formData.education_level,
      })
    );
    dispatch(updateVacancyKey({ key: 'language', data: formData.language }));
    return true;
  };

  const isFilled = (v) => v !== null && v !== undefined && v !== '';

  const validateLanguages = (rows = []) => {
    const next = {};
    rows.forEach((row, index) => {
      const langChosen = isFilled(row && row.language);
      const levelChosen = isFilled(row && row.language_level);

      if (langChosen && !levelChosen) {
        next[index] = { ...(next[index] || {}), level: true };
      }
      if (!langChosen && levelChosen) {
        next[index] = { ...(next[index] || {}), language: true };
      }
      //Валидация на случай, если оба поля присутствуют, но не заполнены. Временно убрана в связи с требованиями документации
      // if (!langChosen && !levelChosen) {
      //   next[index] = { ...(next[index] || {}), language: true, level: true };
      // }
    });
    return next;
  }

  const clearLangError = (index, key) => {
    setLangErrors((prev) => {
      if (!prev[index]) return prev;
      const next = { ...prev };
      const row = { ...next[index] };
      delete row[key];
      if (Object.keys(row).length === 0) delete next[index];
      else next[index] = row;
      return next;
    });
  };

  const handlePublic = () => {
    const nextLangErrors = validateLanguages(vacancyData.language);
    setLangErrors(nextLangErrors);
    const langsOK = Object.keys(nextLangErrors).length === 0;

    const radioOK = isFilled(formData.education_level);

    if (!langsOK || !radioOK) {
      setErrRadio(!radioOK);
      return false;
    }

    setErrRadio(false);
    dispatch(updateVacancyKey({ key: 'education_level', data: formData.education_level }));
    dispatch(updateVacancyKey({ key: 'language', data: formData.language }));

    const normalizedDescription = normalizeText(vacancyData.description || '', { preserveLineBreaks: true });
    const normalizedQualificationRequirements = normalizeText(vacancyData.qualification_requirements || '', { preserveLineBreaks: true });
    const normalizedResponsibilities = normalizeText(vacancyData.responsibilities || '', { preserveLineBreaks: true });
    const normalizedConditions = normalizeText(vacancyData.conditions || '', { preserveLineBreaks: true });

    const postData = {
      language: formData.language,
      position: vacancyData.position,
      description: normalizedDescription,
      qualification_requirements: normalizedQualificationRequirements,
      responsibilities: normalizedResponsibilities,
      work_schedule: vacancyData.work_schedule,
      work_format: vacancyData.work_format,
      address: vacancyData.address,
      city: vacancyData.city,
      conditions: normalizedConditions,
      education_level: formData.education_level, //integer
      experience_from: vacancyData.experience_from, //integer
      experience_to: vacancyData.experience_to, //integer
      is_active: vacancyData.is_active,
      is_archieved: vacancyData.is_archieved,
      salary_from: vacancyData.salary_from, //integer
      salary_to: vacancyData.salary_to, //integer
      remote_is_available: vacancyData.remote_is_available,
      no_experience: vacancyData.no_experience,
    };

    console.log('Отправляемые данные вакансии:', postData);

    if (vacancyData.id && userData.vacancy_ids.includes(vacancyData.id)) {
      dispatch(patchVacancy({ id: vacancyData.id, data: postData }));
    } else {
      dispatch(postVacancy(postData));
    }

    return true;
  };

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
          onClickNext={() => handlePublic()}
          onClickBack={handleBack}
        />
      </div>
    </div>
  );
};

export default Additional;
