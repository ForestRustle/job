'use client';

import React from 'react';
import { useSelector } from 'react-redux';
import styles from './Account.module.scss';
import About from './About/About';
import Security from './Security/Security';
import Support from './Support/Support';
import ApplicantResumes from './ApplicantResumes/ApplicantResumes';

const Account = () => {
    const page = useSelector((state) => state.pageSave); // находится в pageSliceAccount

    return (
        <div className={styles.form}>
            {page === 0 && <About />}
            {page === 1 && <ApplicantResumes />}
            {page === 2 && <Security />}
            {page === 3 && <Support />}
        </div>
    );
};

export default Account;
