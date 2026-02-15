'use client';
import { useSelector } from 'react-redux';
import { useCookie } from './useCookie';
import { usePathname } from 'next/navigation';
import { isApplicantRoute, isEmployerRoute } from '@/constants/routes';

/**
 * Единый хук для определения роли пользователя (соискатель или работодатель)
 * Использует несколько источников данных с приоритетом:
 * 1. Данные пользователя из Redux (самый надежный)
 * 2. Cookie user_mode
 * 3. Redux state.mode
 * 4. Pathname (путь страницы)
 *
 * @returns {boolean} isApplicant - является ли пользователь соискателем
 * @returns {boolean} isEmployer - является ли пользователь работодателем
 * @returns {string|null} userMode - режим пользователя ('applicant' | 'employer' | null)
 * @returns {boolean} mode - режим из Redux (true = applicant, false = employer)
 */
export const useUserRole = () => {
    const pathname = usePathname();

    // Получаем данные из разных источников
    const userMode = useCookie('user_mode');
    const mode = useSelector((state) => state.mode);
    const applicantData = useSelector((state) => state.accountUser?.applicant);
    const employerData = useSelector((state) => state.accountUser?.employer);

    // Проверяем наличие данных пользователя (самый надежный способ)
    const hasApplicantData = Boolean(applicantData?.user?.email);
    const hasEmployerData = Boolean(employerData?.user?.email);

    // Проверяем путь
    const isApplicantPath = isApplicantRoute(pathname);
    const isEmployerPath = isEmployerRoute(pathname);

    // Определяем роль с приоритетом:
    // 1. Данные пользователя (самый надежный)
    // 2. Cookie user_mode
    // 3. Redux mode
    // 4. Pathname (если нет других данных)

    let isApplicant = false;
    let isEmployer = false;

    if (hasApplicantData) {
        isApplicant = true;
    } else if (hasEmployerData) {
        isEmployer = true;
    } else if (userMode === 'applicant') {
        isApplicant = true;
    } else if (userMode === 'employer') {
        isEmployer = true;
    } else if (mode === true) {
        isApplicant = true;
    } else if (mode === false) {
        isEmployer = true;
    } else if (isApplicantPath) {
        isApplicant = true;
    } else if (isEmployerPath) {
        isEmployer = true;
    }

    return {
        isApplicant,
        isEmployer,
        userMode, // 'applicant' | 'employer' | null
        mode, // true | false (true = applicant, false = employer)
    };
};

export default useUserRole;
