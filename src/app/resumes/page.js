"use client";
import ResponseModalForAccount from "@/components/Response/ResponseModalForAccount/ResponseModalForAccount";
import Filter from "@/components/UI/Filter/Filter";
import { useEffect, useState } from "react";
import styles from "./page.module.scss";
import ApplicantCard from "@/components/UI/ApplicantCard/ApplicantCard";
import ResumeDescription from "@/components/UI/Descriptions/ResumeDescriptions/ResumeDescription";
import { useDispatch, useSelector } from "react-redux";
import { getResumeDetailById, getResumeList } from "@/store/API/resumeSlice";

export default function SearchResume() {
  const dispatch = useDispatch();
  // берём моковые данные id резюме, для примера, позже будет передаваться через пропс
  // const id = 28;
  // Получаем данные с бэка
  // dispatch(getResumeDetailById(id));
  
  // const data = useSelector((state) => state.resume.resume);
  // console.log(data);
  const isLoading = useSelector((state) => state.resumeCard.isLoading);
  console.log(isLoading);
  
  return (
    <main className={styles.main}>
      <div className={styles.filter}>
        <Filter isBig={true} forResume={true} />
      </div>

      <div className={styles.new}>Новые резюме</div>
      <div className={styles.container}>
        <aside className={styles.aside}>
          <ApplicantCard />
        </aside>
        <div className={styles.content}>
          {/* <ResumeDescription /> */}
        </div>
      </div>
    </main>
  );
}
