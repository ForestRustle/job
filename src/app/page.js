'use client';
import { useRouter } from 'next/navigation';
import styles from './page.module.scss';
import NavForDev from '@/components/NavForDev/NavForDev';
import { useEffect } from 'react';

export default function Home() {
    // const router = useRouter();
    // useEffect(() => {
    //     router.push('/vacancies');
    // }, []);
    return (
        <main className={styles.main}>
            <NavForDev />
        </main>
    );
}
