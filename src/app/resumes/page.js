"use client";
import ResponseModalForAccount from "@/components/Response/ResponseModalForAccount/ResponseModalForAccount";
import Filter from "@/components/UI/Filter/Filter";
import { useEffect, useState } from "react";
import styles from "./page.module.scss";
import ApplicantCard from "@/components/UI/ApplicantCard/ApplicantCard";
import ResumeDescription from "@/components/UI/Descriptions/ResumeDescriptions/ResumeDescription";
import { useDispatch, useSelector } from "react-redux";
import { getResumeList } from "@/store/API/resumeSlice";

export default function SearchResume() {
  const dispatch = useDispatch();

  const params = {
    salary: '',
    schedule: '',
    work_format: '',
    education: '',
    job_title: 'Педагог-психолог',
    city: 'Рязань',
    experience_from: '',
    experience_to: '',
    no_experience: '',
    page: 1,
    page_size: 1,
  }
  // Получаем данные с бэка
  dispatch(getResumeList(params));
  const data = useSelector((state) => state.resume.resumeList);

  // useEffect(() => {
  //   console.log(data);
  // }, [data])
  console.log(data);
  // const isLoading = useSelector((state) => state.resume.isLoading);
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
          <ResumeDescription />
        </div>
      </div>
    </main>
  );
}
