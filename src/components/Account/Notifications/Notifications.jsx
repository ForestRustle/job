'use client';

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styles from './Notifications.module.scss';
import FormCheckbox from '@/components/UI/Form/FormCheckbox/FormCheckbox';

const Notifications = () => {
  const page = useSelector((state) => state.page);
  const dispatch = useDispatch();
  const notifications = [
    "Приглашения на вакансию",
    "Новое сообщение в чате"
  ]

  return <div className={styles.container}>
    <lable className={styles.container__lable}>Уведомления на Email</lable>
    <FormCheckbox array={notifications}/>
  </div>;
};

export default Notifications;
