'use client'; // Ensures this is a client-side component
import Image from 'next/image';
import Link from 'next/link';
import { useSelector } from 'react-redux'; // To access Redux state
import styles from './Footer.module.scss'; // Footer styles

const Footer = () => {
  // Get the mode from Redux (true for applicant, false for employer)
  const mode = useSelector(({ mode }) => mode);

  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.column}>
          {/* Logo */}
          <Link href="/">
            <div className={styles.footer__logowrap}>
              <Image
                className={styles.footer__logo}
                src="/images/footer/Logo.png"
                alt="Logo"
                width={76}
                height={32}
              />
            </div>
          </Link>
        </div>

        <div className={styles.column}>
          {/* Conditionally render links based on mode */}
          {mode ? (
            <>
              <Link href="/vacancies">Работодателям</Link>
              <Link href="/profile">Личный кабинет</Link>
              <Link href="/chats">Чаты</Link>
              <Link href="/feedback">Обратная связь</Link>
            </>
          ) : (
            <>
              <Link href="/resumes">Соискателям</Link>
              <Link href="/employers">Личный кабинет</Link>
              <Link href="/chats">Чаты</Link>
              <Link href="/feedback">Обратная связь</Link>
            </>
          )}
        </div>

        <div className={styles.column}>
          {/* App Download and QR Code */}
          <Link href="/download">Скачай приложение</Link>
          <div className={styles.qrCode}>
            <Image src="/images/footer/qr.png" alt="QR-код" width={55} height={55} />
          </div>
        </div>

        <div className={styles.column}>
          {/* Contact information */}
          <a href="tel:+79169999999">+7 (916) 999 99 99</a>
          <a href="mailto:rabota@gmail.com">rabota@gmail.com</a>
        </div>
      </div>

      <div className={styles.footerBottom}>
        {/* Copyright and Privacy Policy */}
        <span className={styles.copyright}>&copy; company 2024</span>
        <div className={styles.privacyPolicyWrapper}>
  <Link href="/privacy" className={styles.privacyPolicy} target="_blank" rel="noopener noreferrer">
    Политика конфиденциальности
  </Link>
</div>
      </div>
    </footer>
  );
};

export default Footer;

