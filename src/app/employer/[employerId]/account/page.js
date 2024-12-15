"use client";
import Account from "@/components/Account/AccountEmployer";
import AsideSteps from "@/components/Account/AsideSteps/AsideSteps";
import Nav from "@/components/Nav/Nav";
import styles from "./page.module.scss";
import { useEffect, useState } from "react";

export default function EmployerAccount() {
  const [isAsideVisible, setAsideVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 360) {
        setIsMobile(true);
      } else {
        setIsMobile(false);
        setAsideVisible(true);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const goBack = () => {
    setAsideVisible(true);
  };
  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Nav page="Аккаунт" />
      </nav>
      
      <div className={styles.container}>
        {isMobile ? (
          isAsideVisible ? (
            <aside>
              <div className={styles.sidebarContainer}>
              <AsideSteps
              onOptionClick={() => setAsideVisible(false)}
              />
              </div>
            </aside>
          ) : (
            <div>
              <Account  goBack={goBack}/>
            </div>
          )
        ) : (
          <>
            <aside>
              <div className={styles.sidebarContainer}>
                <AsideSteps
                />
              </div>
            </aside>
            <div>
              <Account  goBack={goBack}/>
            </div>
            </>
        )}
        </div>
    </main>
  );
}
