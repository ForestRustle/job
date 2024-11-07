// "use client";
// import usePreventScroll from "../../../hooks/usePreventScroll";
// import styles from "./FirstEmployerModal.module.scss";

// const FirstEmployerModal = ({
//   onClose,
//   onNext,
//   selectedVacancy,
//   setSelectedVacancy,
//   onDetailsClick,
// }) => {
//   // Моковые данные для вакансий
//   const mockVacancies = [
//     { id: 1, title: "Web Designer", salary: "140,000 ₽", location: "Москва" },
//     { id: 2, title: "UX/UI Designer", salary: "140,000 ₽", location: "Москва" },
//     { id: 3, title: "Sales Manager", salary: "140,000 ₽", location: "Москва" },
//     { id: 4, title: "Sales Manager", salary: "140,000 ₽", location: "Москва" },
//     { id: 5, title: "UX/UI Designer", salary: "140,000 ₽", location: "Москва" },
//   ];
//   usePreventScroll(true);

//   return (
//     <div className={styles.modal_overlay}>
//       <div className={styles.modal}>
//         <h2>Выберите вакансию</h2>
//         <ul>
//           {mockVacancies.map((vacancy) => (
//             <li key={vacancy.id}>
//               <input
//                 type="radio"
//                 name="vacancy"
//                 value={vacancy.id}
//                 checked={selectedVacancy === vacancy.id}
//                 onChange={() => setSelectedVacancy(vacancy.id)}
//               />
//               {vacancy.title}, {vacancy.salary}, {vacancy.location}
//               <button onClick={() => onDetailsClick(vacancy.id)}>
//                 Подробнее
//               </button>
//             </li>
//           ))}
//         </ul>
//         <div className={styles.modal_buttons}>
//           <button onClick={onClose} className={styles.button}>
//             Отмена
//           </button>
//           <button
//             disabled={!selectedVacancy}
//             onClick={onNext}
//             className={styles.button}
//           >
//             Продолжить
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FirstEmployerModal;
'use client';
// import { useGetVacanciesQuery } from "@/store/backend/apiSlice"; // Импортируем нужный хук из RTK Query
import usePreventScroll from '../../../hooks/usePreventScroll';
import styles from './FirstEmployerModal.module.scss';

const FirstEmployerModal = ({
  onClose,
  onNext,
  selectedVacancy,
  setSelectedVacancy,
  onDetailsClick,
}) => {
  // Блокируем скролл при открытии модального окна
  usePreventScroll(true);

  // Получаем вакансии с помощью хука из RTK Query
  const { data: vacancies = [], error, isLoading } = useGetVacanciesQuery();

  if (isLoading) return <p>Загрузка вакансий...</p>;
  if (error) return <p>Ошибка при загрузке данных: {error.message}</p>;

  return (
    <div className={styles.modal_overlay}>
      <div className={styles.modal}>
        <h2>Выберите вакансию</h2>
        <ul>
          {vacancies.map((vacancy) => (
            <li key={vacancy.id}>
              <input
                type="radio"
                name="vacancy"
                value={vacancy.id}
                checked={selectedVacancy === vacancy.id}
                onChange={() => setSelectedVacancy(vacancy.id)}
              />
              {vacancy.title}, {vacancy.salary}, {vacancy.location}
              <button onClick={() => onDetailsClick(vacancy.id)}>
                Подробнее
              </button>
            </li>
          ))}
        </ul>
        <div className={styles.modal_buttons}>
          <button onClick={onClose} className={styles.button}>
            Отмена
          </button>
          <button
            disabled={!selectedVacancy}
            onClick={onNext}
            className={styles.button}
          >
            Продолжить
          </button>
        </div>
      </div>
    </div>
  );
};

export default FirstEmployerModal;
