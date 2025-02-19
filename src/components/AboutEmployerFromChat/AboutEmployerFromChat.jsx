'use client';
import { linkHrefApplicantAboutEmployersVacancies } from '@/Links';
import Link from 'next/link';
import styles from './AboutEmployerFromChat.module.scss';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { parseText } from '@/hooks/useDivideIntoParagraphs';
import LoadingSpinner from '../UI/LoadingSpinner/LoadingSpinner';

const AboutEmployerFromChat = () => {
  const employerData = useSelector((state) => state.accountUser.aboutEmployer);
  const isLoading = useSelector((state) => state.accountUser.isLoading);
  const navigation = useSelector(({ navigation }) => navigation.backPage);
  const router = useRouter();

  function declineVacancy(count) {
    if (count === 1) {
      return `${count} вакансия`;
    } else if (count > 1 && count < 5) {
      return `${count} вакансии`;
    } else {
      return `${count} вакансий`;
    }
  }

  return isLoading ? (
    <div className={styles.box}>
      <LoadingSpinner />
    </div>
  ) : employerData.company_name ? (
    <div className={styles.grid}>
      <div className={styles.backContainer}>
        <Link className={styles.backLink} href={navigation.link}>
          <img src="/images/chats/back.svg" alt="back" />
        </Link>
        <h1 className={styles.titleCompany}>О компании</h1>
      </div>
      <div className={styles.mobileLogo}>
        <div className={styles.logowrap}>
          <img
            src={
              employerData.logo
                ? employerData.logo
                : '/images/card/avatars_def/logo_def_company2.svg'
            }
            alt="logo"
            className={styles.logo}
          />
        </div>
        <p>{employerData.company_name}</p>
      </div>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarContent}>
          <h2 className={styles.heading}>Адрес</h2>
          <p className={styles.paragraph2}>{employerData.legal_address}</p>
        </div>
        <div className={styles.sidebarContent}>
          <h2 className={styles.heading}>Контакты</h2>
          <p className={styles.paragraph2}>
            {employerData.url ? employerData.url : employerData.user.email}
          </p>
        </div>
        <div className={styles.sidebarContent}>
          <h2 className={styles.heading}>Вакансии компании</h2>
          <button
            onClick={() => {
              router.push(linkHrefApplicantAboutEmployersVacancies);
            }}
            className={styles.link}
          >
            {declineVacancy(employerData.vacancy_ids.length)}
          </button>
        </div>
      </aside>

      <main className={styles.mainContent}>
        <div className={styles.header}>
          <h1 className={styles.title}>О компании</h1>
          <div className={styles.logoContainer}>
            <div className={styles.logowrap}>
              {' '}
              <img
                src={
                  employerData.logo
                    ? employerData.logo
                    : '/images/card/avatars_def/logo_def_company2.svg'
                }
                alt="logo"
                className={styles.logo}
              />
            </div>
            <p>{employerData.company_name}</p>
          </div>
        </div>
        <hr className={styles.divider} />
        <div className={styles.description}>
          {parseText(employerData.description)}
        </div>
      </main>
    </div>
  ) : (
    <div className={styles.box}>
      <p>Данные недоступны, вернитесь к предыдущей странице</p>
    </div>
  );
};

export default AboutEmployerFromChat;
