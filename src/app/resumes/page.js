"use client";
import ResponseModalForAccount from "@/components/Response/ResponseModalForAccount/ResponseModalForAccount";
import Filter from "@/components/UI/Filter/Filter";
import { useEffect, useState } from "react";
import styles from "./page.module.scss";
import ApplicantCard from "@/components/UI/ApplicantCard/ApplicantCard";
import ResumeDescription from "@/components/UI/Descriptions/ResumeDescriptions/ResumeDescription";
import { useDispatch, useSelector } from "react-redux";
import { getResumeDetailById, getResumeList } from "@/store/API/resumeSlice";
import { setCurrentResume, setIsLoading } from "@/store/applicantCardSlice";
import ResumeCardSkeleton from "@/components/UI/CardSkeletons/resumeCardSkeletons";
import ResumeDescriptionSkeleton from "@/components/UI/CardSkeletons/resumeDescriptionSkeletons";

export default function SearchResume() {
  const dispatch = useDispatch();

  const isLoading = useSelector((state) => state.resumeCard.isLoading);
  // берём моковые данные id резюме, для примера, позже будет передаваться через пропс
  const id = 28;
  // Получаем данные с бэка
  async function getData(id) {
    await dispatch(getResumeDetailById(id))
      .then((res) => {
        console.log(res);
        dispatch(setCurrentResume(res.payload));
      })
      .finally(() => dispatch(setIsLoading(false)));
  }
  useEffect(() => {
    getData(id);
  }, []);
  // getData(id);
  const data = useSelector((state) => state.resume.resume);

  return (
    <main className={styles.main}>
      <div className={styles.filter}>
        <Filter isBig={true} forResume={true} />
      </div>
      <div className={styles.new}>Новые резюме</div>
      <div className={styles.container}>
        <aside className={styles.aside}>
          {isLoading ? <ResumeCardSkeleton /> : <ApplicantCard />}
        </aside>
        <div className={styles.content}>
          {isLoading ?  <ResumeDescriptionSkeleton /> : <ResumeDescription />}
        </div>
      </div>
    </main>
  );
}
