'use client';
import FormButton from '../../UI/Form/FormButton/FormButton';
import FormInput from '../../UI/Form/FormInput/FormInput';
import FormRadio from '../../UI/Form/FormRadio/FormRadio';
import Tooltip from '../../UI/Tooltip/Tooltip';
import { useDispatch, useSelector } from 'react-redux';
import { turnPageBack, turnPageNext } from '@/store/pageSlice';
import {
  addEducationPlace,
  deleteEducationPlace,
} from '@/store/educationPlaceSlice';
import styles from './Education.module.scss';

const Education = () => {
  const dispatch = useDispatch();
  const { institutes, multiply } = useSelector(
    ({ educationPlace }) => educationPlace
  );
  const levels = [
    'Среднее',
    'Среднее специальное',
    'Высшее',
    'Без образования',
  ];
  const years = [];
  for (
    let i = new Date().getFullYear() + 10;
    i !== new Date(1970, 0, 1).getFullYear() - 1;
    i--
  ) {
    years.push(i);
  }
  const handleAddEducationPlace = (e) => {
    e.preventDefault();
    dispatch(addEducationPlace());
  };
  return (
    <div className={styles.form__page4}>
      <div className={styles.box}>
        {institutes.map((count) => (
          <div className={styles.place} key={count} id={count}>
            <div className={styles.radio}>
              {multiply ? (
                <div className={styles.label__wrap}>
                  <label className={styles.label__title}>
                    Уровень образования
                  </label>
                  <div className={styles.label__line}></div>
                  <button
                    className={styles.label__btnwrap}
                    onClick={() => {
                      dispatch(deleteEducationPlace(count));
                    }}
                  >
                    <img
                      className={styles.label__deletebtn}
                      src="/images/form/delete.svg"
                      alt="Delete"
                    />
                  </button>
                </div>
              ) : (
                <label className={styles.label__title}>
                  Уровень образования
                </label>
              )}
              {levels.map((level, index) => (
                <FormRadio
                  key={`${count}-${index}`}
                  label={level}
                  idRadio={`education-${count}-${index}`}
                  nameRadio={`education-${count}`}
                  value={level}
                />
              ))}
            </div>
            <FormInput
              id="institute"
              label="Учебное заведение"
              type="text"
              inputName="institute"
              isCleanedInput={true}
            />
            <FormInput
              id="faculty"
              label="Факультет"
              type="text"
              inputName="faculty"
              isCleanedInput={true}
            />
            <FormInput
              id="speciality"
              label="Специальность"
              type="text"
              isCleanedInput={true}
              inputName="speciality"
            />
            <div className={styles.year}>
              <label htmlFor="year" className={styles.year__label}>
                Год окончания
              </label>
              <div className={styles.year__box}>
                <select className={styles.date} id="year">
                  {years.map((year, index) => (
                    <option
                      key={index}
                      index={index}
                      value={year}
                      className={styles.year__item}
                    >
                      {year}
                    </option>
                  ))}
                </select>
                <Tooltip text="Если еще учитесь, укажите примерный год окончания" />
              </div>
            </div>
          </div>
        ))}
        <button
          id="addButton"
          onClick={handleAddEducationPlace}
          className={styles.addButton}
        >
          Добавить учебное заведение
        </button>
      </div>
      <FormButton
        nameButtonBack="Назад"
        nameButtonNext="Далее"
        onClickNext={() => {
          dispatch(turnPageNext());
        }}
        onClickBack={() => {
          dispatch(turnPageBack());
        }}
      />
    </div>
  );
};

export default Education;
