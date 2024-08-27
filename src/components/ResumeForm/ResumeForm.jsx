'use client';
import styles from './ResumeForm.module.scss';
import { useSelector } from 'react-redux';
import Profession from './Profession/Profession';
import MainInfo from './MainInfo/MainInfo';
import Experience from './Experience/Experience';
import Education from './Education/Education';

const ResumeForm = () => {
  const page = useSelector(({ page }) => page);
  return (
    <form className={styles.form}>
      {page === 0 ? <Profession /> : null}
      {page === 1 ? <MainInfo /> : null}
      {page === 2 ? <Experience /> : null}
      {page === 3 ? <Education /> : null}
    </form>
  );
};

export default ResumeForm;
