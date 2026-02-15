import { useUserId } from '@/hooks/useUserId';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { getApplicantData, getEmployerData } from '@/store/API/accountUserSlice';
import { switchToApplicant, switchToEmployer } from '@/store/modeSlice';
import { switchToAutorization } from '@/store/authorizationSlice';
import { addAddress } from '@/store/addressSlice';
import Cookies from 'js-cookie';
import { useCookie } from '@/hooks/useCookie';
import { switchToFalseKeys } from '@/store/API/autorizationAndRegistrationSlice';

const UserMode = () => {
    const pathname = usePathname();
    const userData = useSelector((state) => {
        return state.accountUser;
    });
    const keys = useSelector((state) => {
        return state.autorizationAndRegistration.keys;
    });

    const dispatch = useDispatch();

    const [user_id, setUserId] = useState(useUserId('access_token'));
    const currentAddresses = useSelector((state) => state.addresses.addresses);
    const legalAddress = userData.employer.legal_address?.trim();
    useEffect(() => {
        if (keys) {
            if (useCookie('access_token')) {
                setUserId(useUserId('access_token'));
                dispatch(switchToFalseKeys());
            }
        }
    }, [keys]);

    useEffect(() => {
        if (userData.applicant.user.email) {
            Cookies.set('user_mode', 'applicant', {
                expires: 7,
                secure: true,
                sameSite: 'strict',
            });
            dispatch(switchToApplicant());
            dispatch(switchToAutorization());
        } else if (
            userData.employer.user.email &&
            (!pathname.includes('aboutCompany') || !pathname.includes('companyVacancies'))
        ) {
            Cookies.set('user_mode', 'employer', {
                expires: 7,
                secure: true,
                sameSite: 'strict',
            });
            dispatch(switchToEmployer());
            dispatch(switchToAutorization());
        }
    }, [userData.applicant.user.email, userData.employer.user.email, user_id]);

    useEffect(() => {
        if (!legalAddress) return;
        if (!currentAddresses.includes(legalAddress)) {
            dispatch(addAddress(legalAddress));
        }
    }, [legalAddress, currentAddresses, dispatch]);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        if (!user_id || !userData.applicant.user.email) return;

        dispatch(getApplicantData(user_id));
        dispatch(getEmployerData(user_id));

        if (userData.applicant.user.email) {
            Cookies.set('user_mode', 'applicant', {
                expires: 7,
                secure: true,
                sameSite: 'strict',
            });
            dispatch(switchToApplicant());
            dispatch(switchToAutorization());
        } else if (
            userData.employer.user.email &&
            (!pathname.includes('aboutCompany') || !pathname.includes('companyVacancies'))
        ) {
            Cookies.set('user_mode', 'employer', {
                expires: 7,
                secure: true,
                sameSite: 'strict',
            });
            dispatch(switchToEmployer());
            dispatch(switchToAutorization());
        }
    }, [user_id]);

    return null;
};

export default UserMode;
// импортирован в провайдер redux
