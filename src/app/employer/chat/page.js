'use client';
import SearchAndMenu from '@/components/Chat/SearchAndMenu/SearchAndMenu';
import ChatWindow from '@/components/Chat/ChatWindow/ChatWindow';
import Nav from '@/components/Nav/Nav';
import styles from './page.module.scss';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import BackButton from '@/components/UI/BackButton/BackButton';

export default function EmployerChat() {
  const { isAsideVisible, setAsideVisible, isMobile } = useResponsiveLayout();
  const goBack = () => {
    setAsideVisible(true);
  };
  const cutText = (text) => {
    if (text.length > 27) {
      return text.slice(0, 23) + '...'; // Обрезаем текст до 23 символов и добавляем "..."
    }}
  return (
    <main className={styles.main}>
      {!isMobile && (
        <nav className={styles.nav}>
          <Nav page="Чат и отклики" />
        </nav>
      )}
      <>
        {isMobile ? (
          !isAsideVisible ? (
            <div className={styles.container__content}>
              <ChatWindow
                isMobile={isMobile}
                isAsideVisible={isAsideVisible}
                onGoBack={goBack}
              />
            </div>
          ) : (
            <div className={styles.container__aside}>
              <SearchAndMenu onOptionClick={() => setAsideVisible(false)} />
            </div>
          )
        ) : (
          <div className={styles.container}>
            <div className={styles.container__aside}>
              <SearchAndMenu />
            </div>
            <div className={styles.container__content}>
              <ChatWindow />
            </div>
          </div>
        )}
      </>
    </main>
  );
}
