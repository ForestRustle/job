"use client";
import ResponseModalForEmployer from "@/components/Response/ResponseModalForEmployer/ResponseModalForEmployer";
import Filter from "@/components/UI/Filter/Filter";
import { useEffect, useState } from "react";
import styles from "./page.module.scss";
import EmployerCard from "@/components/UI/EmployerCard/EmployerCard";
// import { vacanciesData } from "@/components/Account/CompanyVacancies/MockData";
import { getVacanciesList, getVacancyForApplicant, setIsLoading } from "@/store/API/vacanciesSlice";
import { useDispatch, useSelector } from "react-redux";
import VacansyCardSkeleton from "@/components/UI/CardSkeletons/vacancyCardSkeletons";
import VacancyDescriptionSkeleton from "@/components/UI/CardSkeletons/vacancyDescriptionSkeletons";
import VacancieDescription from "@/components/UI/Descriptions/VacancieDescription/VacancieDescription";
import { setAllCards, setCurrentId } from "@/store/favPageSlice";

export default function SearchVacancy() {
  const dispatch = useDispatch();
  const [showResponseModal, setShowResponseModal] = useState(false);
  // const [isLoading, setIsLoading] = useState(true);

  const isLoading = useSelector((state) => state.vacancies.isLoading);
  const n = 5;

  useEffect(() => {
    dispatch(getVacanciesList());
    // dispatch(setAllCards(vacanciesList));
    // dispatch(setIsLoading(false));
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
        <aside className={styles.aside}>
          {isLoading ? (
            [...Array(n)].map((index) => <VacansyCardSkeleton key={index} />)
          ) : (
            <>
              {data.map((item, index) => {
                return <EmployerCard key={item.id} index={index} item={item} />;
              })}
            </>
          )}
        </aside>
        <div className={styles.content}>
        {isLoading ? (
            <VacancyDescriptionSkeleton />
          ) : (
            <VacancieDescription  setIsLoading={setIsLoading}/>
          )}
        </div>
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
