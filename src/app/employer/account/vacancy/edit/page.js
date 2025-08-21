'use client';
import Nav from '@/components/Nav/Nav';
import ProgressBarV from '@/components/VacancyForm/ProgressBar/ProgressBarV';
import { linkHrefAccountVacancy, linkHrefEmployerAccount } from '@/Links';
import VacancyForm from '@/components/VacancyForm/VacancyForm';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';

import styles from './page.module.scss';
import BackButton from '@/components/UI/BackButton/BackButton';
import LoadingSpinner from '@/components/UI/LoadingSpinner/LoadingSpinner';

const EditVacancyPage = () => {

  const openPublish = useSelector((state) => state.form.openPublish);
  const isLoading = useSelector((state) => state.vacancies.isLoading);

  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Nav page="Редактирование вакансии" isEditVacancy={true} />
        <Link className={styles.nav__btn} href={linkHrefAccountVacancy}>
          Отменить редактирование
        </Link>
      </nav>
      <div className={styles.container}>
        <div className={styles.back}>
          {!openPublish && (
            <BackButton
              nameLink={'Редактирование вакансии'}
              linkToBack={linkHrefEmployerAccount}
              isMobile={true}
            />
          )}
        </div>
        <aside>
          <div className={styles.sidebarContainer}>
            {!openPublish && <ProgressBarV />}
          </div>
        </aside>
        {isLoading ? <LoadingSpinner /> : <VacancyForm />}
      </div>
    </main>
  );
};

export default EditVacancyPage;
