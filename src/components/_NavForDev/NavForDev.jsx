import Link from 'next/link';
import styles from './Nav.module.scss';

const NavForDev = () => {
  return (
    <nav className={styles.nav}>
      <ul>
        <li>
          <Link href="/applicant/1/createResume">Создать резюме</Link>
        </li>
        <li>
          <Link href="/applicant/1/account">Личный кабинет соискателя</Link>
        </li>
        <li>
          <Link href="/applicant/1/favorites">Favs</Link>
        </li>
        <li>
          <Link href="/applicant/1/chat">Chat applicant</Link>
        </li>
        <li>
          <Link href="/applicant/1/chat/aboutEmployer/employerVacancies">
            Вакансии из чата
          </Link>
        </li>
        <li>
          <Link href="/applicant/1/chat/aboutEmployer">O компании из чата</Link>
        </li>

        <li>
          <Link href="/vacancies">Поиск вакансий</Link>
        </li>

        <li>
          <Link href="/vacancies/filter">Фильтр вакансий</Link>
        </li>
      </ul>
      <ul>
        <li>
          <Link href="/employer/1/createVacancy">Создать вакансию</Link>
        </li>

        <li>
          <Link href="/employer/1/account">Личный кабинет работодателя</Link>
        </li>
        <li>
          <Link href="/employer/1/chat">Chat employer</Link>
        </li>

        <li>
          <Link href="/resumes">Поиск резюме</Link>
        </li>

        <li>
          <Link href="/resumes/filter">Фильтр резюме</Link>
        </li>
      </ul>
    </nav>
  );
};

export default NavForDev;
