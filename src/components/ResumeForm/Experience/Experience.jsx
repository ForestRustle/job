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
  // const [workCounts, setWorkCounts] = useState([1]);
  // const [multiply, setMultiply] = useState(false);

  const handleAddWorkPlace = (e) => {
    e.preventDefault();
    dispatch(addWorkPlace());
    // setWorkCounts((prevWorkCounts) => [
    //   ...prevWorkCounts,
    //   prevWorkCounts.length + 1,
    // ]);
    // const divToCopy = document.getElementById('workplace');
    // if (divToCopy) {
    //   const clonedContent = divToCopy.cloneNode(true);
    //   const newDiv = document.createElement('div');
    //   newDiv.appendChild(clonedContent);
    //   newDiv.className = `${styles.workperiod}`;
    //   document.getElementById('addButton').before(newDiv);
    // }
  };
  // useEffect(() => {
  //   workCounts.length > 1 ? setMultiply(true) : setMultiply(false);
  // }, [workCounts]);
  return (
    <div className={styles.form__page3}>
      <div className={styles.formbox}>
        <FormCheckbox
          array={['Без опыта']}
          nameCheckbox="experience"
          id="experience"
        />
        {workPlace.workCounts.map((count) => (
          <WorkPlaceItem key={count} id={count} multiply={workPlace.multiply} />
        ))}
        <button
          id="addButton"
          onClick={handleAddWorkPlace}
          className={styles.addButton}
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
