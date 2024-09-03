'use client';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import FormCheckbox from '@/components/UI/Form/FormCheckbox/FormCheckbox';
import FormInput from '@/components/UI/Form/FormInput/FormInput';
import FormText from '@/components/UI/Form/FormText/FormText';
import { deleteWorkPlace } from '@/store/workPlaceSlice';
import Period from '@/components/UI/Period/Period';
import styles from './WorkPlace.module.scss';

const WorkPlaceItem = ({ multiply, id, disabled }) => {
  const [disabledTime, setDisabledTime] = useState(false);
  const handleDisabledTime = () => {
    setDisabledTime(!disabledTime);
    console.log(disabledTime);
  };
  const dispatch = useDispatch();
  return (
    <div id="workplace" className={styles.workperiod}>
      {multiply ? (
        <div className={styles.label__wrap}>
          <label
            className={
              disabled
                ? `${styles.period__label} ${styles.disabled}`
                : styles.period__label
            }
          >
            Период работы
          </label>
          <div className={styles.period__line}></div>
          <button
            className={styles.period__btnwrap}
            onClick={() => {
              dispatch(deleteWorkPlace(id));
            }}
          >
            <img
              className={styles.period__deletebtn}
              src="/images/form/delete.svg"
              alt="Delete"
            />
          </button>
        </div>
      ) : (
        <label
          className={
            disabled
              ? `${styles.period__label} ${styles.disabled}`
              : styles.period__label
          }
        >
          Период работы
        </label>
      )}
      <div className={styles.period}>
        <Period disabled={disabled} disabledTime={disabledTime} />
        <FormCheckbox
          array={['по настоящее время']}
          nameCheckbox="presenttime"
          id="presenttime"
          disabled={disabled}
          onChange={handleDisabledTime}
        />
      </div>
      <FormInput
        id="company_name"
        label="Название компании"
        type="text"
        inputName="company_name"
        disabled={disabled}
      />
      <FormInput
        id="profession"
        label="Профессия"
        type="text"
        inputName="profession"
        disabled={disabled}
      />
      <FormText
        id="responsibilities"
        label="Обязанности"
        inputName="responsibilities"
        rows={7}
        min={50}
        placeholder="Введите не менее 50 символов"
        disabled={disabled}
      />
      <FormText
        id="achievements"
        label="Достижения"
        inputName="achievements"
        rows={7}
        min={50}
        placeholder="Введите не менее 50 символов"
        disabled={disabled}
      />
    </div>
  );
};

export default WorkPlaceItem;
