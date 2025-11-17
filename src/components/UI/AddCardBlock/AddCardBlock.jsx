'use client';

import Link from 'next/link';
import { linkHrefCreateResume } from '@/Links';
import styles from './AddCardBlock.module.scss';

const AddCardBlock = ({ title = 'Добавить новое резюме', href = linkHrefCreateResume }) => {
  return (
    <Link className={styles.addBlock__link} href={href}>
      <div className={styles.addBlock}>
        <p className={styles.addBlock__title}>{title}</p>
        <img
          src="/images/card/plus.png"
          alt="add"
          className={styles.addBlock__button}
        />
      </div>
    </Link>
  );
};

export default AddCardBlock;

