// import styles from './page.module.scss';

// export default function SearchVacancy() {
//     return <main className={styles.main}>searchVacancy</main>;
// }
"use client";
import ResponseModalForEmployer from "@/components/ResponseModalForEmployer/ResponseModalForEmployer"; // Импорт модального окна
import { useState } from "react";
import styles from "./page.module.scss";

export default function SearchVacancy() {
  const [isModalOpen, setIsModalOpen] = useState(false); // Управление состоянием для показа модального окна

  const handleOpenModal = () => {
    setIsModalOpen(true); // Открыть модальное окно
  };

  const handleCloseModal = () => {
    setIsModalOpen(false); // Закрыть модальное окно
  };

  return (
    <main className={styles.main}>
      <h1>Поиск вакансий</h1>
      <button onClick={handleOpenModal}>Откликнуться на вакансию</button>

      {isModalOpen && <ResponseModalForEmployer onClose={handleCloseModal} />}
    </main>
  );
}
