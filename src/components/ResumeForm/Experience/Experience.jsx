'use client';
import styles from './Experience.module.scss';
import FormButton from '../../FormButton/FormButton';
import FormCheckbox from '../../FormCheckbox/FormCheckbox';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { turnPageBack, turnPageNext } from '@/store/pageSlice';
import { addWorkPlace } from '@/store/workPlaceSlice';
import WorkPlaceItem from './WorkPlaceItem/WorkPlaceItem';

const Experience = () => {
  const dispatch = useDispatch();
  const workPlace = useSelector(({ workPlace }) => workPlace);
  const [disabled, setDisabled] = useState(false);
  const handleDisabled = () => {
    setDisabled(!disabled);
  };
  const handleAddWorkPlace = (e) => {
    e.preventDefault();
    dispatch(addWorkPlace());
  };

  return (
    <div className={styles.form__page3}>
      <div className={styles.formbox}>
        <FormCheckbox
          array={['Без опыта']}
          nameCheckbox="experience"
          id="experience"
          onChange={handleDisabled}
        />
        {workPlace.workCounts.map((count) => (
          <WorkPlaceItem
            key={count}
            id={count}
            disabled={disabled}
            multiply={workPlace.multiply}
          />
        ))}
        <button
          id="addButton"
          onClick={handleAddWorkPlace}
          className={styles.addButton}
          disabled={disabled}
        >
          Добавить место работы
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
export default Experience;
