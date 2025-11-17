'use client';

import Link from 'next/link';
import { linkHrefCreateResume } from '@/Links';
import styles from './AddCardBlock.module.scss';
import DevelopmentNotification from '../DevelopmentNotification/DevelopmentNotification';
import { useRef } from 'react';

const AddCardBlock = ({ title = 'Добавить новое резюме', href = linkHrefCreateResume }) => {
  const notificationRef = useRef(null);
  const handleClick = (e) => {
    e.preventDefault();
    notificationRef.current?.show();
  };

  return (
    <>
      <Link 
        className={styles.addBlock__link} 
        href="#"
        onClick={handleClick}
      >
        <div className={styles.addBlock}>
          <p className={styles.addBlock__title}>{title}</p>
          <img
            src="/images/card/plus.png"
            alt="add"
            className={styles.addBlock__button}
          />
        </div>
        <DevelopmentNotification ref={notificationRef}/>
      </Link>
   
    </>
  );
};

export default AddCardBlock;

