'use client';
import styles from './page.module.scss';
import Account from '@/components/Account/AccountApplicant';
import Nav from '@/components/Nav/Nav';
import AsideSteps from '@/components/Account/AsideSteps/AsideSteps';
import { useDispatch, useSelector } from 'react-redux';
import { postApplicantDetail } from '@/store/API/resumeApiSlice';

export default function ApplicantAccount() {
  // const dispatch = useDispatch();
  // const dataSlice = useSelector(state => state.accountApplicantData.page0);
  // console.log(dataSlice);
  // const resume = dispatch(postApplicantDetail());
  // console.log(resume);
  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Nav page="Аккаунт" />
      </nav>
      <div className={styles.container}>
        <aside>
          <div className={styles.sidebarContainer}>
            <AsideSteps />
          </div>
        </aside>
        <div>
          <Account />
        </div>
      </div>
    </main>
  );
}
