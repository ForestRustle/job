import { useUserId } from '@/hooks/useUserId';
import { useDispatch, useSelector } from 'react-redux';
import { useRef, useEffect } from 'react';
import {
  getApplicantData,
  getEmployerData,
} from '@/store/API/accountUserSlice';
import { switchToApplicant, switchToEmployer } from '@/store/modeSlice';
import { switchToAutorization } from '@/store/authorizationSlice';
import { addAddress } from '@/store/addressSlice';
import Cookies from 'js-cookie';
import { useCookie } from '@/hooks/useCookie';

const UserMode = () => {
  const userData = useSelector((state) => {
    return state.accountUser;
  });
  const authorization = useSelector((state) => {
    return state.authorization;
  });
  const dispatch = useDispatch();
  const ACCESS_TOKEN = useCookie('access_token');
  const REFRESH_TOKEN = useCookie('refresh_token');
  const csrftoken = useCookie('csrftoken');
  const user_id = useUserId('access_token');

  useEffect(() => {
    if (userData.applicant.user.email) {
      Cookies.set('user_mode', 'applicant', {
        expires: 7,
        secure: true,
        sameSite: 'strict',
      });
      dispatch(switchToApplicant());
      dispatch(switchToAutorization());
    }
    if (userData.employer.user.email) {
      Cookies.set('user_mode', 'employer', {
        expires: 7,
        secure: true,
        sameSite: 'strict',
      });
      dispatch(switchToEmployer());
      dispatch(switchToAutorization());
    }
  }, [
    userData.applicant.user.email,
    userData.employer.user.email,
    authorization,
  ]);

  useEffect(() => {
    if (userData.employer.legal_address) {
      dispatch(addAddress(userData.employer.legal_address));
    }
  }, [userData.employer.legal_address]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!ACCESS_TOKEN || !REFRESH_TOKEN) {
      return;
    }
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
    }
    if (userData.employer.user.email) {
      Cookies.set('user_mode', 'employer', {
        expires: 7,
        secure: true,
        sameSite: 'strict',
      });
      dispatch(switchToEmployer());
      dispatch(switchToAutorization());
    }
  }, [authorization, ACCESS_TOKEN, REFRESH_TOKEN, csrftoken]);

  return null;
};

export default UserMode;
// импортирован в провайдер redux
