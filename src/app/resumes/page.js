'use client';
import Filter from '@/components/UI/Filter/Filter';
import { useEffect } from 'react';
import styles from './page.module.scss';
import ApplicantCard from '@/components/UI/ApplicantCard/ApplicantCard';
import ResumeDescription from '@/components/UI/Descriptions/ResumeDescriptions/ResumeDescription';
import { useDispatch, useSelector } from 'react-redux';
import { getResumeDetailById, getResumeList } from '@/store/API/resumeSlice';
import ResumeCardSkeleton from '@/components/UI/CardSkeletons/resumeCardSkeletons';
import ResumeDescriptionSkeleton from '@/components/UI/CardSkeletons/resumeDescriptionSkeletons';
import { getReactionList } from '@/store/API/reactionSlice';
import { useCookie } from '@/hooks/useCookie';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import FilterForMobile from '@/components/UI/Filter/FilterForMobile/FilterForMobile';
import FilterMobilePage from '@/components/UI/Filter/FilterMobilePage/FilterMobilePage';
import BackButton from '@/components/UI/BackButton/BackButton';
import { AsideEmptyBlock } from '@/components/UI/EmptyBlocks/AsideEmty';
import { ContentEmptyBlock } from '@/components/UI/EmptyBlocks/ContentEmpty';

export default function SearchResume() {
  const dispatch = useDispatch();
  const n = 5;
  const isLoading = useSelector((state) => state.resume.isLoading);
  const employerData = useSelector((state) => state.accountUser.employer);
  const { isAsideVisible, setAsideVisible, isMobile } = useResponsiveLayout();
  const visibleMobileFilter = useSelector(
    (state) => state.filter.visibleMobileFilter
  );
  const resumeList = useSelector((state) => state.resume.resumeList.results);
  const idResume = useSelector((state) => state.resume.resume.id);
  const data = resumeList.length > 0 ? resumeList : [];
  const goBack = () => {
    setAsideVisible(true);
  };
  console.log("SEARCH RESUME")
  useEffect(() => {
    dispatch(getResumeList({}));
    dispatch(getReactionList());
    // dispatch(getResumeDetailById(currentCardId));
  }, []);

  // useEffect(() => {
  //   if (employerData.user.email) {
  //     dispatch(getResumeList({}));
  //     dispatch(getReactionList());
  //     // dispatch(getResumeDetailById(currentCardId));
  //   }
  // }, [useCookie('user_mode'), employerData]);

  console.log("RESUME LIST", resumeList)

  const currentCardId = useSelector((state) => state.resumeCard.currentId);

  return (
    <>
      {visibleMobileFilter ? (
        <FilterMobilePage forVacancy={false} />
      ) : (
        <main className={styles.main}>
          <div className={styles.filter}>
            {isMobile ? (
              isAsideVisible && <FilterForMobile forVacancy={false} />
            ) : (
              <Filter isBig={true} forResume={true} />
            )}
          </div>
          {!isMobile && <div className={styles.new}>Новые резюме</div>}
          <div className={styles.container}>
            {isMobile ? (
              !isAsideVisible ? (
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
              ) : (
                <>
                  <aside className={styles.aside}>
                    {isLoading ? (
                      [...Array(n)].map((_, index) => (
                        <ResumeCardSkeleton key={index} />
                      ))
                    ) : (
                      <>
                        <div className={styles.new}>Новые резюме</div>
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
                </>
              )
            ) : (
              //ДЕСКТОП
              <>
                <aside className={styles.aside}>
                  {isLoading ? (
                    [...Array(n)].map((_, index) => (
                      <ResumeCardSkeleton key={index} />
                    ))
                  ) : (
                    <>
                      {data.length > 0 ? (
                        resumeList.map((item) => {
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
              </>
            )}
          </div>
        </main>
      )}
    </>
  );
}
