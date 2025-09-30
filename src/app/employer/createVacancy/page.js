'use client';
import Nav from '@/components/Nav/Nav';
import ProgressBarV from '@/components/VacancyForm/ProgressBar/ProgressBarV';
import VacancyForm from '@/components/VacancyForm/VacancyForm';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { EditVacancyProvider } from '@/contexts/EditVacancyContext';
import styles from './page.module.scss';
import BackButton from '@/components/UI/BackButton/BackButton';
import { linkHrefResumes } from '@/Links';
import { setStep } from '@/store/progressSlice';
import { setFirstPageForm } from '@/store/pageSlice';

const CreateVacancyPage = () => {
  const dispatch = useDispatch();

  const openPublish = useSelector((state) => state.form.openPublish);
  const openInfoVacancy = useSelector((state) => state.form.openInfoVacancy);
  const openInfoVacancyFill = useSelector(
    (state) => state.form.openInfoVacancyFill
  );
  const formResetVersion = useSelector((state) => state.vacancies.formResetVersion);

  useEffect(() => {
    dispatch(setStep(0));
    // Сброс состояний при размонтировании компонента
    return () => {
      dispatch(setFirstPageForm()); // Сбрасываем page в 0
      dispatch(setStep(0)); // Сбрасываем currentStep в 0
    };
  }, [dispatch]);

  return (
    <EditVacancyProvider key={`edit-${formResetVersion}`}>
      <main className={styles.main}>
        <nav className={styles.nav}>
          <Nav page="Создание вакансии" />
        </nav>
        {!openPublish && !openInfoVacancy && !openInfoVacancyFill && (
          <div className={styles.back}>
            <BackButton
              nameLink={'Создание вакансии'}
              linkToBack={linkHrefResumes}
              isMobile={true}
            />
          </div>
        )}

        <div className={styles.container}>
          <aside>
            <div className={styles.sidebarContainer}>
              {!openPublish && !openInfoVacancy && !openInfoVacancyFill && (
                <ProgressBarV />
              )}
            </div>
          </aside>
          <VacancyForm key={`form-${formResetVersion}`} />
        </div>
      </main>
    </EditVacancyProvider>
  );
};

export default CreateVacancyPage;
