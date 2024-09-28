'use client';

import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styles from './Notifications.module.scss';
import FormCheckbox from '@/components/UI/Form/FormCheckbox/FormCheckbox';
import { updatePage } from '@/store/accountApplicantDataSlice';
// import { updatePage } from '@/store/accountCompanytDataSlice';

const Notifications = () => {
  const page = useSelector((state) => state.page);
  const mode = useSelector(({ mode }) => mode); 
  const dispatch = useDispatch();
  const [isChecked, setIsChecked] = useState(false);
  const notifications = [
    "Приглашения на вакансию",
    "Новое сообщение в чате"
  ]
  const hendleChange = () => {
    setIsChecked(!isChecked);
    if(mode) dispatch(updatePage(1, isChecked)); 
    else dispatch(updatePage(1, isChecked)) //добавить сохранение данных в разные слайсы в зависимости от пользователя(employer/applicant)
    
  }

  return <div className={styles.container}>
    <label className={styles.container__lable}>Уведомления на Email</label>
    <FormCheckbox array={notifications} onChange={hendleChange}/>
  </div>;
};

export default Notifications;
