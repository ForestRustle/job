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
import { useCookie } from "@/hooks/useCookie";
import { useRouter } from "next/navigation";
import useResponsiveLayout from "@/hooks/useResponsiveLayout";
import FilterForMobile from "@/components/UI/Filter/FilterForMobile/FilterForMobile";
import FilterMobilePage from "@/components/UI/Filter/FilterMobilePage/FilterMobilePage";
import BackButton from "@/components/UI/BackButton/BackButton";

export default function SearchResume() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getResumeList({}));
    dispatch(getReactionList());
    // dispatch(getResumeDetailById(currentCardId));
  }, []);

  const { isAsideVisible, setAsideVisible, isMobile } = useResponsiveLayout();
  const visibleMobileFilter = useSelector(
    (state) => state.filter.visibleMobileFilter
  );
  // let psrsms = {
  //   salary: "",
  //   schedule: "",
  //   work_format: "",
  //   education: "",
  //   job_title: "",
  //   city: "",
  //   experience_from: "",
  //   experience_to: "",
  //   no_experience: "",
  // };
  const isLoading = useSelector((state) => state.resume.isLoading);
  const currentCardId = useSelector((state) => state.resumeCard.currentId);

  const n = 5;
  const router = useRouter();
  // useEffect(() => {
  //   if (!useCookie('access_token') || useCookie('user_mode') === 'applicant') {
  //     router.push('/vacancies');
  //   }
  // }, [useCookie('user_mode'), useCookie('access_token')]);

  const resumeList = useSelector((state) => state.resume.resumeList.results);
  const idResume = useSelector((state) => state.resume.resume.id);
  // !запрос первой карты
  // useEffect(() => {
  //   if (resumeList.length > 0 && !idResume && resumeList[0].id) {
  //     const id = resumeList[0].id;
  //     console.log(id);
  //     dispatch(getResumeDetailById(id));
  //   }
  // }, [resumeList, idResume]);

  const data = resumeList.length > 0 ? resumeList : [];
  const goBack = () => {
    setAsideVisible(true);
  };

  return (
    <>
      {visibleMobileFilter ? (
        <FilterMobilePage forVacancy={false} />
      ) : (
        <main className={styles.main}>
          <div className={styles.filter}>
            {isMobile ? (
              <FilterForMobile forVacancy={false} />
            ) : (
              <Filter isBig={true} forResume={true} />
            )}
          </div>

          {isMobile ? (
            !isAsideVisible ? (
              <div className={styles.container}>
                <div className={styles.content}>
                  {isLoading || !idResume ? (
                    <ResumeDescriptionSkeleton />
                  ) : (
                    // <ResumeDescription />
                    <>
                      <BackButton
                        isMobile={isMobile}
                        isAsideVisible={isAsideVisible}
                        onGoBack={goBack}
                        nameLink="Карточка резюме"
                        customClassName="goBack_resumes"
                      />
                      {data.length > 0 ? <ResumeDescription /> : ""}
                    </>
                  )}
                </div>
              </div>
            ) : (
              <>
                {/* <div className={styles.new}>Новые резюме</div> */}
                <div className={styles.container}>
                  <aside className={styles.aside}>
                    {isLoading ? (
                      [...Array(n)].map((index) => (
                        <ResumeCardSkeleton key={index} />
                      ))
                    ) : (
                      <>
                        <div className={styles.new}>Новые резюме</div>
                        {data.length > 0
                          ? resumeList.map((item) => {
                              return (
                                <ApplicantCard
                                  item={item}
                                  key={item.id}
                                  onOptionClick={() => setAsideVisible(false)}
                                />
                              );
                            })
                          : ""}
                      </>
                    )}
                  </aside>
                </div>
              </>
            )
          ) : (
            //ДЕСКТОП
            <>
              <div className={styles.new}>Новые резюме</div>
              <div className={styles.container}>
                <aside className={styles.aside}>
                  {isLoading ? (
                    [...Array(n)].map((index) => (
                      <ResumeCardSkeleton key={index} />
                    ))
                  ) : (
                    <>
                      {data.length > 0 ? (
                        resumeList.map((item) => {
                          return <ApplicantCard item={item} key={item.id} />;
                        })
                      ) : (""
                        // <div className={styles.aside__empty}>
                        //   <img
                        //     className={styles.aside__empty__img}
                        //     src="/images/card/empty_file.svg"
                        //     alt="empty-file"
                        //   />
                        // </div>
                      )}
                    </>
                  )}
                </aside>
                <div className={styles.content}>
                  {isLoading ? (
                    <ResumeDescriptionSkeleton />
                  ) : (
                    !idResume ? (
                      <div className={styles.content__empty}>
                      <div className={styles.content__empty__message}>
                       <p className={styles.content__empty__message__txt}>Выберите резюме, чтобы увидеть больше деталей</p>
                      </div>
                    </div>) : (
                    <>
                      {data.length > 0 ? (
                        <ResumeDescription />
                      ) : ( ""
                        // <div className={styles.content__empty}>
                        //   <div className={styles.content__empty__box}>
                        //     <p className={styles.content__empty__box__title}>
                        //       По вашему запросу ничего не найдено
                        //     </p>
                        //     <p className={styles.content__empty__box__txt}>
                        //       Попробуйте изменить параметры поиска{" "}
                        //     </p>
                        //   </div>
                        // </div>
                      )}
                    </>
                    )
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
