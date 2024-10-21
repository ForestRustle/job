"use client";
import Account from "@/components/Account/AccountEmployer";
import AsideSteps from "@/components/Account/AsideSteps/AsideSteps";
import Nav from "@/components/Nav/Nav";
import styles from "./page.module.scss";

export default function EmployerAccount() {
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
