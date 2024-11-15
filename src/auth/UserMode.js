import { useUserId } from '@/hooks/useUserId';
import { useDispatch, useSelector } from 'react-redux';
import { useRef, useEffect, useState } from 'react';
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
  const keys = useSelector((state) => {
    return state.autorizationAndRegistration.keys;
  });
  const dispatch = useDispatch();

  const [user_id, setUserId] = useState(useUserId('access_token'));

  useEffect(() => {
    console.log(keys);
    if (keys) {
      if (useCookie('access_token')) {
        console.log(useCookie('access_token'));
        setUserId(useUserId('access_token'));
      }
    }
  }, [keys]);

  useEffect(() => {
    console.log(user_id);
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
  }, [userData.applicant.user.email, userData.employer.user.email, user_id]);

  useEffect(() => {
    if (userData.employer.legal_address) {
      dispatch(addAddress(userData.employer.legal_address));
    }
  }, [userData.employer.legal_address]);

  useEffect(() => {
    console.log(user_id);
    if (typeof window === 'undefined') return;
    if (!user_id) {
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
  }, [user_id]);

  return null;
};

export default UserMode;
// импортирован в провайдер redux
