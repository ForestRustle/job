'use client';
import Nav from '@/components/Nav/Nav';
import ProgressBarV from '@/components/VacancyForm/ProgressBar/ProgressBarV';
import { linkHrefAccountVacancy } from '@/Links';
import VacancyForm from '@/components/VacancyForm/VacancyForm';
import Link from 'next/link';

import styles from './page.module.scss';

const EditVacancyPage = () => {
  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Nav page="Редактирование вакансии" isEditVacancy={true} />
        <Link className={styles.nav__btn} href={linkHrefAccountVacancy}>
          Отменить редактирование
        </Link>
      </nav>
      <div className={styles.container}>
        <aside>
          <div className={styles.sidebarContainer}>
            <ProgressBarV />
          </div>
        </aside>
        <VacancyForm />
      </div>
    </main>
  );
};

export default EditVacancyPage;
