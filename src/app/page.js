'use client';
import CookieNoticeContainer from '@/components/UI/CookieNotice/CookieNoticeContainer';
import NavForDev from '@/components/_NavForDev/NavForDev';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import styles from './page.module.scss';
import UserMode from '@/auth/UserMode';

export default function Home() {
  const mode = useSelector(({ mode }) => mode);
  const router = useRouter();
  // useEffect(() => {
  //     mode ? router.push('/vacancies') : router.push('/resumes');
  // }, []);

  return (
    <main className={styles.main}>
      <NavForDev />
      <CookieNoticeContainer />
      <UserMode />
    </main>
  );
}
