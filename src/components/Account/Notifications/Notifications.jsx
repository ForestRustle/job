'use client';

import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styles from './Notifications.module.scss';
import FormCheckbox from '@/components/UI/Form/FormCheckbox/FormCheckbox';
import { updatePage } from '@/store/accountApplicantDataSlice';

const Notifications = () => {
  const page = useSelector((state) => state.page);
  const dispatch = useDispatch();
  const [isChecked, setIsChecked] = useState(false);
  const notifications = [
    "Приглашения на вакансию",
    "Новое сообщение в чате"
  ]
  const hendleChange = () => {
    setIsChecked(!isChecked);
    dispatch(updatePage(1, isChecked))
  }

  return <div className={styles.container}>
    <lable className={styles.container__lable}>Уведомления на Email</lable>
    <FormCheckbox array={notifications}/>
  </div>;
};

export default Notifications;
