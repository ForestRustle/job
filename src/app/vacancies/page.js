"use client";
import ResponseModalForEmployer from "@/components/Response/ResponseModalForEmployer/ResponseModalForEmployer";
import Filter from "@/components/UI/Filter/Filter";
import { useState } from "react";
import styles from "./page.module.scss";
import EmployerCard from "@/components/UI/EmployerCard/EmployerCard";
import { vacanciesData } from "@/components/Account/CompanyVacancies/MockData";

export default function SearchVacancy() {
  const [showResponseModal, setShowResponseModal] = useState(false);

  const data = vacanciesData;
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
