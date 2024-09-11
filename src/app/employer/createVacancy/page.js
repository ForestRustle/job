"use client";
import Nav from "@/components/Nav/Nav";
import ProgressBarV from "@/components/VacancyForm/ProgressBar/ProgressBarV";
import VacancyForm from "@/components/VacancyForm/VacancyForm";
import styles from "./page.module.scss";

export default function CreateVacancy() {
  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Nav page="Создание вакансии" />
      </nav>
      <div className={styles.container}>
        <aside>
          <div className={styles.sidebarContainer}>
            <ProgressBarV />
          </div>
        </aside>
        <VacancyForm />
      </div>
    </main>
  );
}
