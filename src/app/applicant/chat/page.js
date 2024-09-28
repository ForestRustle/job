import styles from './page.module.scss';

export default function ApplicantChat() {
  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Nav page="Чат и отклики" />
      </nav>
      <div className={styles.container}>
        <SearchAndMenu />
        <ChatWindow />
      </div>
    </main>
  );
}
