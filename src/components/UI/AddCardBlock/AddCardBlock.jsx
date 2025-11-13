'use client';

import Link from 'next/link';
import { linkHrefCreateResume } from '@/Links';
import styles from './AddCardBlock.module.scss';

const AddCardBlock = ({ title = 'Добавить новое резюме', href = linkHrefCreateResume }) => {
  return (
    <div className={styles.addBlock}>
      <p className={styles.addBlock__title}>{title}</p>
      <Link className={styles.addBlock__button} href={href}>
        <img
          src="/images/card/plus.png"
          alt="add"
          className={styles.addBlock__button}
        />
      </Link>
    </div>
  );
};

export default AddCardBlock;

