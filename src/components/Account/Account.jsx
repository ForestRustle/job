'use client';

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styles from './Account.module.scss';
import About from './About/About';
import Notifications from './Notifications/Notifications';
import Security from './Security/Security';
import Support from './Support/Support';
import AboutCompany from './AboutCompany/AboutCompany';
import CompanyVacancies from './CompanyVacancies/CompanyVacancies';

const Account = () => {
  const page = useSelector((state) => state.page);
  const mode = useSelector(({ mode }) => mode);
  const dispatch = useDispatch();

  return (
    <>
      {mode ? (
        <form className={styles.form}>
          {page === 0 && <About />}
          {page === 1 && <Notifications />}
          {page === 2 && <Security />}
          {page === 3 && <Support />}
        </form>
      ) : (
        <form className={styles.form}>
          {page === 0 && <AboutCompany />}
          {page === 1 && <CompanyVacancies />}
          {page === 2 && <Notifications />}
          {page === 3 && <Security />}
          {page === 4 && <Support />}
        </form>
      )}
    </>
  );
};

export default Account;
