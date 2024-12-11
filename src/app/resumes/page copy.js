'use client';
import ResponseModalForAccount from '@/components/Response/ResponseModalForAccount/ResponseModalForAccount';
import Filter from '@/components/UI/Filter/Filter';
import { useEffect, useState } from 'react';
import styles from './page.module.scss';
import ApplicantCard from '@/components/UI/ApplicantCard/ApplicantCard';
import ResumeDescription from '@/components/UI/Descriptions/ResumeDescriptions/ResumeDescription';
import { useDispatch, useSelector } from 'react-redux';
import { getResumeDetailById, getResumeList } from '@/store/API/resumeSlice';
import { setCurrentResume, setIsLoading } from '@/store/applicantCardSlice';
import ResumeCardSkeleton from '@/components/UI/CardSkeletons/resumeCardSkeletons';
import ResumeDescriptionSkeleton from '@/components/UI/CardSkeletons/resumeDescriptionSkeletons';

export default function SearchResume() {
  const dispatch = useDispatch();
  //   let psrsms = {
  //     salary: "",
  //     schedule: "",
  //     work_format: "",
  //     education: "",
  //     job_title: "",
  //     city: "",
  //     experience_from: "",
  //     experience_to: "",
  //     no_experience: "",
  //   };
  //   const isLoading = useSelector((state) => state.resumeCard.isLoading);
  //   // const isLoading = useSelector((state) => state.resume.isLoading);
  //   const currentCardId = useSelector((state) => state.resumeCard.currentId);

  //   useEffect(() => {
  //     dispatch(getResumeList({}));
  //     console.log("getList");
  //     // dispatch(getResumeDetailById(currentCardId));
  //   }, []);

  // //   useEffect(() => {
  // //     dispatch(getResumeDetailById(currentCardId));
  // //  },[currentCardId]);

  //   const resumeList = useSelector((state) => state.resume.resumeList);
  //   console.log(resumeList);
  //   const isRender = useSelector((state) => state.resumeCard.isRender); //resumeCard
  //   const n = 5;

  //   //   const data = resumeList.length > 0? resumeList : [];

  //   //   useEffect(() => {
  //   //     console.log(resumeList);
  //   //  }, [isRender]);

  //   // берём моковые данные id резюме, для примера, позже будет передаваться через пропс
  //   const id = 28;
  //   // Получаем данные с бэка
  //   async function getData(id) {
  //     await dispatch(getResumeDetailById(id))
  //       .then((res) => {
  //         console.log(res);
  //         dispatch(setCurrentResume(res.payload));
  //       })
  //       .finally(() => dispatch(setIsLoading(false)));
  //   }
  //   useEffect(() => {
  //     getData(id);
  //   }, []);
  //   // getData(id);
  //   const data = useSelector((state) => state.resume.resume);

  const isLoading = useSelector((state) => state.resume.isLoading);
  const resumeList = useSelector((state) => state.resume.resumeList.results);
  const resume = useSelector((state) => state.resume.resume);

  useEffect(() => {
    dispatch(getResumeList());
  }, []);
  console.log(isLoading, resumeList);
  // !запрос первой карты

  useEffect(() => {
    if (resumeList.length > 0) {
      console.log(resumeList[0].id);
      dispatch(getResumeDetailById(32));
    }
  }, [resumeList]);

  return (
    <main className={styles.main}>
      <div className={styles.filter}>
        <Filter isBig={true} forResume={true} />
      </div>
      <div className={styles.new}>Новые резюме</div>
      <div className={styles.container}>
        <aside className={styles.aside}>
          {isLoading || resumeList.length === 0 ? (
            <ResumeCardSkeleton />
          ) : (
            <ApplicantCard />
          )}
        </aside>
        <div className={styles.content}>
          {isLoading || resumeList.length === 0 || resume.id === null ? (
            <ResumeDescriptionSkeleton />
          ) : (
            <ResumeDescription />
          )}
        </div>
      </div>
    </main>
  );
}
