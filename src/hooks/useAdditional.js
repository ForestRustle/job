import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { usePathname } from "next/navigation";
import {
  patchVacancy,
  postVacancy,
  updateVacancyKey,
} from "@/store/API/vacanciesSlice";
import { useRouter } from "next/navigation";
import { saveFormState } from "@/utils/formStateStorage";
import { normalizeText } from "@/helpers/normalizeText";
import { isVacancyCreateRoute } from "@/constants/routes";

export const useAdditional = (openWarningModal, setOpenWarningModal) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const pathname = usePathname();
  // Селекторы
  const userData = useSelector((state) => state.accountUser.employer);
  const vacancyData = useSelector((state) => state.vacancies.vacancy);
  const currentPage = useSelector((state) => state.page);
  const currentStep = useSelector((state) => state.progress.currentStep);

  // Константы
  const levels = ['Среднее', 'Среднее специальное', 'Высшее', 'Не требуется'];

  // Состояния
  const [isRadioSelected, setRadioSelected] = useState(false);
  const [errRadio, setErrRadio] = useState(false);
  const [langErrors, setLangErrors] = useState({});
  const [formData, setFormData] = useState({
    id: vacancyData.id || null,
    language: vacancyData.language,
    education_level: vacancyData.education_level || null,
  });

  // Эффекты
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

  // Вспомогательные функции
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
    });
    return next;
  };

  // Обработчики
  const handleRadioChange = (response) => {
    const updatedValue = Number(response.target.value);
    setFormData((prevFormData) => ({
      ...prevFormData,
      education_level: updatedValue,
    }));
    setRadioSelected(true);
  };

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

  const handleNext = () => {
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

    return true;
  };

  const publishVacancy = () => {
    // Валидация языков
    const nextLangErrors = validateLanguages(vacancyData.language);
    setLangErrors(nextLangErrors);
    const langsOK = Object.keys(nextLangErrors).length === 0;

    // Валидация уровня образования
    const radioOK = isFilled(formData.education_level);

    if (!langsOK || !radioOK) {
      setErrRadio(!radioOK);
      return false;
    }

    setErrRadio(false);
    
    // Обновляем данные в Redux
    dispatch(updateVacancyKey({ key: 'education_level', data: formData.education_level }));
    dispatch(updateVacancyKey({ key: 'language', data: formData.language }));

    // Нормализация текстовых полей
    const normalizedDescription = normalizeText(vacancyData.description || '', { preserveLineBreaks: true });
    const normalizedQualificationRequirements = normalizeText(vacancyData.qualification_requirements || '', { preserveLineBreaks: true });
    const normalizedResponsibilities = normalizeText(vacancyData.responsibilities || '', { preserveLineBreaks: true });
    const normalizedConditions = normalizeText(vacancyData.conditions || '', { preserveLineBreaks: true });

    // Подготовка данных для отправки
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
      education_level: formData.education_level,
      experience_from: vacancyData.experience_from,
      experience_to: vacancyData.experience_to,
      is_active: vacancyData.is_active,
      is_archieved: vacancyData.is_archieved,
      salary_from: vacancyData.salary_from,
      salary_to: vacancyData.salary_to,
      remote_is_available: vacancyData.remote_is_available,
      no_experience: vacancyData.no_experience,
    };

    console.log('Отправляемые данные вакансии:', postData);

    // Отправка данных
    if (vacancyData.id && userData.vacancy_ids.includes(vacancyData.id)) {
      dispatch(patchVacancy({ id: vacancyData.id, data: postData }));
    } else {
      dispatch(postVacancy(postData));
    }

  

    return true;
  };

  const handlePublic = () => {
    if (isVacancyCreateRoute(pathname)) {
      // Если создаем новую вакансию, сразу публикуем
      publishVacancy();
      return true;
    } else {
      // Если редактируем существующую, показываем warning modal
      setOpenWarningModal(!openWarningModal);
      return false;
    }
  };

  return {
    // Данные
    formData,
    levels,
    langErrors,
    errRadio,
    isRadioSelected,
    openWarningModal,
    // Методы
    handleRadioChange,
    setOpenWarningModal,
    clearLangError,
    handleBack,
    handleNext,
    handlePublic,
    publishVacancy,
  };
};
