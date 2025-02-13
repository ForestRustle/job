'use client';
import { useRouter } from 'next/navigation';
import styles from './page.module.scss';
import UserMode from '@/auth/UserMode';
import { useEffect } from 'react';
import { useCookie } from '@/hooks/useCookie';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.push('/vacancies');
    if (useCookie('user_mode') === 'employer') {
      router.push('/resumes');
    }
  }, []);

  return (
    <main className={styles.main}>
      <UserMode />
    </main>
  );
}
