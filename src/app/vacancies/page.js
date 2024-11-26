"use client";
import ResponseModalForEmployer from "@/components/Response/ResponseModalForEmployer/ResponseModalForEmployer";
import Filter from "@/components/UI/Filter/Filter";
import { useEffect, useState } from "react";
import styles from "./page.module.scss";
import EmployerCard from "@/components/UI/EmployerCard/EmployerCard";
import { vacanciesData } from "@/components/Account/CompanyVacancies/MockData";
import { getVacanciesList } from "@/store/API/vacanciesSlice";
import { useDispatch, useSelector } from "react-redux";

export default function SearchVacancy() {
  const dispatch = useDispatch();
  const [showResponseModal, setShowResponseModal] = useState(false);

  useEffect(() => {
    dispatch(getVacanciesList());
  }, []);

  const vacanciesList = useSelector((state) => state.vacancies.vacanciesList);
  console.log(vacanciesList);

  const data = vacanciesList;
  return (
    <main className={styles.main}>
      <div className={styles.filter}>
        <Filter isBig={true} forVacancy={true} />
      </div>

      <div className={styles.new}>Новые вакансии</div>
      <div className={styles.container}>
        <aside>
          {data.map((item, index) => {
            return <EmployerCard key={item.id} index={index} item={item} />;
          })}
        </aside>
        {/* <button onClick={() => setShowResponseModal(true)}>
          SearchVacancy
        </button>
        {showResponseModal && (
          <ResponseModalForEmployer
            onClose={() => setShowResponseModal(false)}
          />
        )} */}
      </div>
    </main>
  );
}
