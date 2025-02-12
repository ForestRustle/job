'use client';
import styles from './page.module.scss';
import ApplicantCard from '@/components/UI/ApplicantCard/ApplicantCard';
import ResumeDescription from '@/components/UI/Descriptions/ResumeDescriptions/ResumeDescription';
import { useDispatch, useSelector } from 'react-redux';
import ResumeCardSkeleton from '@/components/UI/CardSkeletons/resumeCardSkeletons';
import ResumeDescriptionSkeleton from '@/components/UI/CardSkeletons/resumeDescriptionSkeletons';
import { useRouter } from 'next/navigation';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import BackButton from '@/components/UI/BackButton/BackButton';
import { AsideEmptyBlock } from '@/components/UI/EmptyBlocks/AsideEmty';
import { ContentEmptyBlock } from '@/components/UI/EmptyBlocks/ContentEmpty';
import Nav from '@/components/Nav/Nav';
import { linkHrefEmployerChat } from '@/Links';

export default function ApplicantResumeFromChat() {
  const { isAsideVisible, setAsideVisible, isMobile } = useResponsiveLayout();
  const isLoading = useSelector((state) => state.resume.isLoading);
  const router = useRouter();
  const n = 1;
  const resumeList = useSelector((state) => state.resume.resumeList.results);
  const idResume = useSelector((state) => state.resume.resume.id);
  const resume = useSelector((state) => state.resume.resume);
  const data = resumeList.length > 0 ? resumeList : [];
  const goBack = () => {
    setAsideVisible(true);
  };

  return (
    <>
      <main className={styles.main}>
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
                      linkToBack={linkHrefEmployerChat}
                      nameLink="Резюме"
                    />

                    {data.length > 0 ? <ResumeDescription /> : ''}
                  </>
                )}
              </div>
            </div>
          ) : (
            <>
              <nav className={styles.nav}>
                <Nav page="Резюме" isAboutResume={true} />
              </nav>
              <div className={styles.container}>
                <>
                  {/* <BackButton
                    isMobile={isMobile}
                    isAsideVisible={isAsideVisible}
                    onGoBack={goBack}
                    nameLink="Карточка резюме"
                    customClassName="goBack_resumes"
                  /> */}
                  <div className={styles.backBtn}>
                    <BackButton
                      isMobile={isMobile}
                      isAsideVisible={isAsideVisible}
                      linkToBack={linkHrefEmployerChat}
                      nameLink="Карточка резюме"
                    />
                  </div>

                  {data.length > 0 ? <ResumeDescription /> : ''}
                </>
              </div>
            </>
          )
        ) : (
          //ДЕСКТОП
          <>
            <nav className={styles.nav}>
              <Nav page="Резюме" isAboutResume={true} />
            </nav>
            <div className={styles.container}>
              <aside className={styles.aside}>
                {isLoading ? (
                  [...Array(n)].map((_, index) => (
                    <ResumeCardSkeleton key={index} />
                  ))
                ) : (
                  <>
                    <ApplicantCard
                      item={resume}
                      key={resume.id}
                      onOptionClick={() => setAsideVisible(false)}
                    />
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
                    <ResumeDescription />
                  </>
                )}
              </div>
            </div>
          </>
        )}
      </main>
    </>
  );
}
