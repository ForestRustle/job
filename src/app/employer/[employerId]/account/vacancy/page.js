'use client';

import Nav from '@/components/Nav/Nav';
import ProgressBarV from '@/components/VacancyForm/ProgressBar/ProgressBarV';
import VacancyForm from '@/components/VacancyForm/VacancyForm';
import { linkHrefEditVacancy } from '@/Links';
import styles from './page.module.scss';
import Link from 'next/link';

const EditVacancyPage = () => {
  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Nav page="Вакансия" isVacancy={true} />
        <Link className={styles.nav__btn} href={linkHrefEditVacancy}>
          Редактировать
        </Link>
      </nav>
      <div className={styles.container}>
        <aside></aside>
        <div></div>
      </div>
    </main>
  );
};

export default EditVacancyPage;
