import { useCookie } from '@/hooks/useCookie';
import { useUserId } from '@/hooks/useUserId';
import { useDispatch, useSelector } from 'react-redux';
import { useRef, useEffect } from 'react';
import {
  getApplicantData,
  getEmployerData,
} from '@/store/API/accountUserSlice';
import { switchToApplicant, switchToEmployer } from '@/store/modeSlice';
import { switchToAutorization } from '@/store/authorizationSlice';

const UserMode = () => {
  const userData = useSelector((state) => {
    return state.accountUser;
  });
  const dispatch = useDispatch();
  const ACCESS_TOKEN = useCookie('access_token');
  const REFRESH_TOKEN = useCookie('refresh_token');
  const user_id = useUserId('access_token');

  useEffect(() => {
    if (userData.applicant.user.email) {
      dispatch(switchToApplicant());
      dispatch(switchToAutorization());
    }
    if (userData.employer.user.email) {
      dispatch(switchToEmployer());
      dispatch(switchToAutorization());
    }
  }, [userData.applicant.user.email, userData.employer.user.email]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!ACCESS_TOKEN || !REFRESH_TOKEN) {
      return;
    }
    dispatch(getApplicantData(user_id));
    dispatch(getEmployerData(user_id));
  }, [ACCESS_TOKEN, REFRESH_TOKEN]);

  return null;
};

export default UserMode;
// импортирован в провайдер redux
