"use client";
import Account from "@/components/Account/AccountEmployer";
import AsideSteps from "@/components/Account/AsideSteps/AsideSteps";
import { useSelector } from "react-redux";
import Nav from "@/components/Nav/Nav";
import styles from "./page.module.scss";
import {useEffect, useState} from "react";
import useResponsiveLayout from "@/hooks/useResponsiveLayout";
import BackButton from "@/components/UI/BackButton/BackButton";
import { linkHrefCreateVacancy, linkHrefResumes } from "@/Links";
// import LoadingSpinner from "@/components/UI/LoadingSpinner/LoadingSpinner";
import { EditVacancyProvider } from "@/contexts/EditVacancyContext";
import dynamic from "next/dynamic";
const LoadingSpinner = dynamic(() => import('@/components/UI/LoadingSpinner/LoadingSpinner'),{ssr:false})

export default function EmployerAccount() {
  const { isAsideVisible, setAsideVisible, isMobile } = useResponsiveLayout();
  const [currentStepTitle, setCurrentStepTitle] = useState("");
  const [isClient, setIsclient] = useState(false);
  const isLoading = useSelector((state) => state.accountUser.isLoading);
  const page = useSelector((state) => state.pageSave); // находится в pageSliceAccount
  
 
  const goBack = () => {
    setAsideVisible(true);
  };
  useEffect(() => {
    setIsclient(true); // Устанавливаем true только на клиенте после гидратации
  }, []);



  return (
    <EditVacancyProvider>
    <main className={`${page === 1 ? styles.main : styles.main}`}>
      {!isMobile || (isMobile && !isAsideVisible) ? (
        <nav className={styles.nav}>
          <Nav page="Аккаунт" onGoBack={goBack} isMobileAccount={isMobile} />
        </nav>
      ) : null}
      <div className={`${page === 1 ? styles.container_page : styles.container}`}>
        {/* Контент для мобильных устройств */}
        {isMobile ? (
          <div className={page === 1 ? styles.container_vacancies : ''}> {/* Див для "вакансии компании" */}
            {!isAsideVisible ? (
              <>
                <div className={styles.navBtns}>
                  <BackButton
                    isMobile={isMobile}
                    isAsideVisible={isAsideVisible}
                    onGoBack={goBack}
                    currentSection={currentStepTitle || "Назад"}
                  />
                  {page === 1 && (
                    <p className={styles.navBtns__add}>
                      <a className={styles.navBtns__add__link} href={linkHrefCreateVacancy}>
                        Добавить новую
                      </a>
                    </p>
                  )}
                </div>
                <Account isMobile={isMobile} />
              </>
            ) : (
              <aside>
                <div className={styles.sidebarContainer}>
                  <BackButton
                    isMobile={isMobile}
                    isAsideVisible={isAsideVisible}
                    linkToBack={linkHrefResumes}
                    nameLink="Аккаунт"
                  />
                  <AsideSteps
                    onOptionClick={() => setAsideVisible(false)}
                    setCurrentStepTitle={setCurrentStepTitle}
                  />
                </div>
              </aside>
            )}
          </div>
          ) : (
            // Контент для десктопа
            <>
              <aside>
                <div className={styles.sidebarContainer}>
                  <AsideSteps setCurrentStepTitle={setCurrentStepTitle} />
                </div>
              </aside>
              <div>{isClient && isLoading ? <LoadingSpinner /> : <Account isMobile={isMobile} />}</div>
            </>
        )}
      </div>
    </main>
    </EditVacancyProvider>
  );
}
