'use client';
import styles from './page.module.scss';
import Account from '@/components/Account/AccountApplicant';
import Nav from '@/components/Nav/Nav';
import AsideSteps from '@/components/Account/AsideSteps/AsideSteps';

export default function ApplicantAccount() {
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
