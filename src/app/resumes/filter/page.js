'use client';
import styles from './page.module.scss';
import Sorter from '@/components/UI/Sorter/Sorter';
import { useEffect, useState } from 'react';
import ApplicantCard from '@/components/UI/ApplicantCard/ApplicantCard';
import ResumeDescription from '@/components/UI/Descriptions/ResumeDescriptions/ResumeDescription';
import { useDispatch, useSelector } from 'react-redux';
import { getResumeDetailById, getResumeList } from '@/store/API/resumeSlice';
import { setCurrentResume, setIsLoading } from '@/store/applicantCardSlice';
import ResumeCardSkeleton from '@/components/UI/CardSkeletons/resumeCardSkeletons';
import ResumeDescriptionSkeleton from '@/components/UI/CardSkeletons/resumeDescriptionSkeletons';

export default function FilterResume() {
  const dispatch = useDispatch();
  const isLoading = useSelector((state) => state.resume.isLoading);
  const resumeList = useSelector((state) => state.resume.resumeList);
  useEffect(() => {
    if (resumeList.length > 0) {
      dispatch(getResumeDetailById(resumeList[0].id));
    }
  }, [resumeList]);
  return (
    <main className={styles.main}>
      <div className={styles.sorter}>
        <Sorter forResume={true} />
      </div>
      <div className={styles.container}>
        <aside className={styles.aside}>
          {isLoading ? <ResumeCardSkeleton /> : <ApplicantCard />}
        </aside>
        <div className={styles.content}>
          {isLoading ? <ResumeDescriptionSkeleton /> : <ResumeDescription />}
        </div>
      </div>
    </main>
  );
}
