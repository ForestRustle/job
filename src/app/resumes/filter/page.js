'use client';
import styles from './page.module.scss';
import Sorter from '@/components/UI/Filter/Sorter/Sorter';
import SorterForMobile from '@/components/UI/Filter/SorterForMobile/SorterForMobile';
import { useEffect, useState } from 'react';
import ApplicantCard from '@/components/UI/ApplicantCard/ApplicantCard';
import ResumeDescription from '@/components/UI/Descriptions/ResumeDescriptions/ResumeDescription';
import { useDispatch, useSelector } from 'react-redux';
import { getResumeDetailById, getResumeList } from '@/store/API/resumeSlice';
import ResumeCardSkeleton from '@/components/UI/CardSkeletons/resumeCardSkeletons';
import ResumeDescriptionSkeleton from '@/components/UI/CardSkeletons/resumeDescriptionSkeletons';
import { getReactionList } from '@/store/API/reactionSlice';
import FilterPage from '@/components/UI/Filter/FilterMobilePage/FilterMobilePage';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import FilterForMobile from '@/components/UI/Filter/FilterForMobile/FilterForMobile';
import FilterMobilePage from '@/components/UI/Filter/FilterMobilePage/FilterMobilePage';
import VacansyCardSkeleton from '@/components/UI/CardSkeletons/vacancyCardSkeletons';
import VacansyCompanyCardSkeleton from '@/components/UI/VacancyCard/Skelertons/VacancyCompanyCardSkeletons';
import BackButton from '@/components/UI/BackButton/BackButton';
import { AsideEmptyBlock } from '@/components/UI/EmptyBlocks/AsideEmty';
import { ContentEmptyBlock } from '@/components/UI/EmptyBlocks/ContentEmpty';
import { useCookie } from '@/hooks/useCookie';

export default function FilterResume() {
  const dispatch = useDispatch();
  const n = 5;
  const employerData = useSelector((state) => state.accountUser.employer);
  const isLoading = useSelector((state) => state.resume.isLoading);
  const { isAsideVisible, setAsideVisible, isMobile } = useResponsiveLayout();
  const visibleMobileFilter = useSelector(
    (state) => state.filter.visibleMobileFilter
  );
  const resumeList = useSelector((state) => state.resume.resumeList.results);

  const sortedResumes = useSelector((state) => state.sort.resumes);
  const displayResumes = sortedResumes.length > 0 ? sortedResumes : resumeList;

  const idResume = useSelector((state) => state.resume.resume.id);
  const data = resumeList.length > 0 ? resumeList : [];
  
  const goBack = () => {
    setAsideVisible(true);
  };

  useEffect(() => {
    dispatch(getReactionList());
  }, []);

  // useEffect(() => {
  //   if (!(resumeList.length > 0) && employerData.user.email) {
  //     dispatch(getResumeList({}));
  //     dispatch(getReactionList());
  //   }
  // }, [useCookie('user_mode'), employerData]);

  return (
    <>
      {visibleMobileFilter ? (
        <FilterMobilePage forVacancy={false} />
      ) : (
        <main className={styles.main}>
          <div className={styles.sorter}>
            {isMobile && isAsideVisible && (
              <FilterForMobile forVacancy={false} />
            )}
            {!isMobile ? (
              <Sorter forResume={true} />
            ) : (
              isAsideVisible && <Sorter forResume={true} />
            )}
          </div>

          {isMobile ? (
            !isAsideVisible ? (
              <div className={styles.container}>
                <div className={styles.content}>
                  {isLoading || !idResume ? (
                    <ResumeDescriptionSkeleton />
                  ) : (
                    <>
                      <BackButton
                        isMobile={isMobile}
                        isAsideVisible={isAsideVisible}
                        onGoBack={goBack}
                        nameLink="Карточка резюме"
                        customClassName="goBack_resumes"
                      />
                      {data.length > 0 ? (
                        <ResumeDescription />
                      ) : (
                        <ContentEmptyBlock />
                      )}
                    </>
                  )}
                </div>
              </div>
            ) : (
              <>
                <div className={styles.container}>
                  <aside className={styles.aside}>
                    {isLoading ? (
                      [...Array(n)].map((_, index) => (
                        <ResumeCardSkeleton key={index} />
                      ))
                    ) : (
                      <>
                        {data.length > 0 ? (
                          resumeList.map((item) => {
                            return (
                              <ApplicantCard
                                item={item}
                                key={item.id}
                                onOptionClick={() => setAsideVisible(false)}
                              />
                            );
                          })
                        ) : (
                          <AsideEmptyBlock />
                        )}
                      </>
                    )}
                  </aside>
                </div>
              </>
            )
          ) : (
            //ДЕСКТОП
            <>
              <div className={styles.container}>
                <aside className={styles.aside}>
                  {isLoading ? (
                    [...Array(n)].map((_, index) => (
                      <ResumeCardSkeleton key={index} />
                    ))
                  ) : (
                    <>
                      {data.length > 0 ? (
                        displayResumes.map((item) => {
                          return <ApplicantCard item={item} key={item.id} />;
                        })
                      ) : (
                        <AsideEmptyBlock />
                      )}
                    </>
                  )}
                </aside>
                <div className={styles.content}>
                  {isLoading ? (
                    <ResumeDescriptionSkeleton />
                  ) : !idResume && data.length !== 0 ? (
                    <div className={styles.content__empty}>
                      <div className={styles.content__empty__message}>
                        <p className={styles.content__empty__message__txt}>
                          Выберите резюме, чтобы увидеть больше деталей
                        </p>
                      </div>
                    </div>
                  ) : (
                    <>
                      {data.length > 0 ? (
                        <ResumeDescription />
                      ) : (
                        <ContentEmptyBlock />
                      )}
                    </>
                  )}
                </div>
              </div>
            </>
          )}
        </main>
      )}
    </>
  );
}
