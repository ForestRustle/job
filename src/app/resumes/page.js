"use client";
import ResponseModalForAccount from "@/components/Response/ResponseModalForAccount/ResponseModalForAccount";
import Filter from "@/components/UI/Filter/Filter";
import { useEffect, useState } from "react";
import styles from "./page.module.scss";
import ApplicantCard from "@/components/UI/ApplicantCard/ApplicantCard";
import ResumeDescription from "@/components/UI/Descriptions/ResumeDescriptions/ResumeDescription";
import { useDispatch, useSelector } from "react-redux";
import { getResumeDetailById, getResumeList } from "@/store/API/resumeSlice";
import { setCurrentId } from "@/store/applicantCardSlice";
import ResumeCardSkeleton from "@/components/UI/CardSkeletons/resumeCardSkeletons";
import ResumeDescriptionSkeleton from "@/components/UI/CardSkeletons/resumeDescriptionSkeletons";
import { getReactionList } from "@/store/API/reactionSlice";

export default function SearchResume() {
  const dispatch = useDispatch();
  let psrsms = {
    salary: "",
    schedule: "",
    work_format: "",
    education: "",
    job_title: "",
    city: "",
    experience_from: "",
    experience_to: "",
    no_experience: "",
  };
  // const isLoading = useSelector((state) => state.resumeCard.isLoading);
  const isLoading = useSelector((state) => state.resume.isLoading);
  const currentCardId = useSelector((state) => state.resumeCard.currentId);

  useEffect(() => {
    dispatch(getReactionList());
    dispatch(getResumeList({}));
    // console.log("getList");
    // dispatch(getResumeDetailById(currentCardId));
  }, []);

  //   useEffect(() => {
  //     dispatch(getResumeDetailById(currentCardId));
  //  },[currentCardId]);

  const resumeList = useSelector((state) => state.resume.resumeList.results);
  console.log(resumeList);
  const isRender = useSelector((state) => state.resumeCard.isRender); //resumeCard
  const n = 5;
  // !запрос первой карты
  useEffect(() => {
    if (resumeList.length > 0) {
      const id = resumeList[0].id;
      dispatch(getResumeDetailById(id));
      dispatch(setCurrentId(id));
    }
  }, [resumeList]);

  //   const data = resumeList.length > 0? resumeList : [];

  //   useEffect(() => {
  //     console.log(resumeList);
  //  }, [isRender]);

  // берём моковые данные id резюме, для примера, позже будет передаваться через пропс
  // const id = 28;
  // Получаем данные с бэка
  //
  // useEffect(() => {
  //   getData(id);
  // }, []);

  // const data = useSelector((state) => state.resume.resume);

  return (
    <main className={styles.main}>
      <div className={styles.filter}>
        <Filter isBig={true} forResume={true} />
      </div>
      <div className={styles.new}>Новые резюме</div>
      <div className={styles.container}>
        <aside className={styles.aside}>
          {isLoading ? (
            [...Array(n)].map((index) => <ResumeCardSkeleton key={index} />)
          ) : (
            <>
              {resumeList.length > 0
                ? resumeList.map((item) => {
                    return <ApplicantCard item={item} key={item.id} />;
                  })
                : ""}
            </>
          )}
        </aside>
        <div className={styles.content}>
          {/* {isLoading ? <ResumeDescriptionSkeleton /> : <ResumeDescription />} */}
        </div>
      </div>
    </main>
  );
}
