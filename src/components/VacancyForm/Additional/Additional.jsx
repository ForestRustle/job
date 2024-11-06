import styles from './Additional.module.scss';
import FormButton from '@/components/UI/Form/FormButton/FormButton';
import FormLanguages from '@/components/UI/Form/FormLanguages/FormLanguages';
import FormRadio from '@/components/UI/Form/FormRadio/FormRadio';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateVacancyKey } from '@/store/API/vacanciesSlice';


const Additional = ({ id_vacancy }) => {
  const dispatch = useDispatch();
  // useEffect(() => {
  //   dispatch(getVacancyForEmployer(id_vacancy));
  // }, [dispatch]);
  const vacancyData = useSelector((state) => state.vacancies.vacancy);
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

  const [isRadioSelected, setRadioSelected] = useState(false);
  const [errRadio, setErrRadio] = useState(false);
  const levels = ['Среднее', 'Среднее специальное', 'Высшее', 'Не требуется'];

  const languages = useSelector((state) => state.language.languages);
  useEffect(() => {
    formData.language = languages;
  }, [languages]);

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

  const hendlePublic = () => {
    if (isRadioSelected) {
      setErrRadio(false);
      dispatch(
        updateVacancyKey({
          key: 'education_level',
          data: formData.education_level,
        })
      );
      dispatch(updateVacancyKey({ key: 'language', data: formData.language }));
      return true;
    } else {
      setErrRadio(true);
      return false;
    }
  };

  useEffect(() => {
    console.log(formData);
  }, [formData]);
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
        <FormLanguages />
      </div>
      <div className={styles.rightBlock__buttons}>
        <FormButton
          onClickNext={() => hendlePublic()}
          onClickBack={handleBack}
        />
      </div>
    </div>
  );
};

export default Additional;
