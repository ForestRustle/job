// "use client";
// import styles from "./page.module.scss";

// export default function CreateVacancy() {
//   return <main className={styles.main}>CreateVacancy</main>;
// }
"use client";

import { useState } from "react";
import ModalCompanyInfo from "../../../components/Modals/ModalCompanyInfo";
import ModalFillCompanyInfo from "../../../components/Modals/ModalFillCompanyInfo";

const CreateVacancyPage = () => {
  const [isCompanyInfoOpen, setCompanyInfoOpen] = useState(true);
  const [isFillInfoOpen, setFillInfoOpen] = useState(false);

  const handleCompanyInfoClose = () => {
    setCompanyInfoOpen(false);
    setFillInfoOpen(true); // Открываем следующее модальное окно
  };

  const handleFillInfoClose = () => {
    setFillInfoOpen(false);
    // Здесь может быть логика для перехода на страницу создания вакансии или другое действие
  };

  return (
    <div>
      <ModalCompanyInfo
        open={isCompanyInfoOpen}
        handleClose={() => setCompanyInfoOpen(false)}
        handleNext={handleCompanyInfoClose}
      />
      <ModalFillCompanyInfo
        open={isFillInfoOpen}
        handleClose={() => setFillInfoOpen(false)}
        handleNext={handleFillInfoClose}
      />
      {/* Основной контент страницы создания вакансии */}
      {/* Можно добавить описание или элементы, которые появятся позже */}
      {/* <p>Страница создания вакансии будет доступна позже.</p> */}
    </div>
  );
};

export default CreateVacancyPage;
