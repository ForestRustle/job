import { useCookie } from '@/hooks/useCookie';
import { useCookieExpirationTime } from '@/hooks/useCookieExpirationTime';
import { useDispatch, useSelector } from 'react-redux';
import { useRef, useEffect, useState } from 'react';
import { postAutorizationRefreshData } from '@/store/API/autorizationAndRegistrationSlice';

const TokenRefresh = () => {
  const dispatch = useDispatch();
  const refreshTimerRef = useRef(null);
  const [refreshToken, setResreshToken] = useState(useCookie('refresh_token'));
  const [accessToken, setAccessToken] = useState(useCookie('access_token'));
  const [accessTokenExpiration, setAccessTokenExpiration] = useState(
    useCookieExpirationTime('access_token')
  );
  const keys = useSelector((state) => {
    return state.autorizationAndRegistration.keys;
  });
  useEffect(() => {
    setResreshToken(useCookie('refresh_token'));
    setAccessToken(useCookie('access_token'));
    setAccessTokenExpiration(useCookieExpirationTime('access_token'));
  }, [keys]);

  const refreshTokens = async () => {
    try {
      if (refreshToken) {
        await dispatch(
          postAutorizationRefreshData({
            refresh: refreshToken,
          })
        ).unwrap();
      }
    } catch (error) {
      console.error('Token refresh failed:', error);
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const setupRefreshTimer = () => {
      if (!accessToken || !refreshToken) {
        return;
      }

      if (refreshTimerRef.current) {
        clearTimeout(refreshTimerRef.current);
      }
      // console.log(accessTokenExpiration.getTime() - Date.now() - 8639400000);
      // console.log(
      //   accessTokenExpiration.getTime() - Date.now(),
      //   accessTokenExpiration,
      //   new Date()
      // );

      const timeUntilRefresh = accessTokenExpiration
        ? accessTokenExpiration.getTime() - Date.now() - 300000 //8639400000  //!заменить после проверки тестировщиками
        : 1000;

      if (timeUntilRefresh > 0) {
        refreshTimerRef.current = setTimeout(refreshTokens, timeUntilRefresh);
      } else {
        refreshTokens();
      }
    };

    setupRefreshTimer();

    const intervalId = setInterval(setupRefreshTimer, 60000);

    return () => {
      if (refreshTimerRef.current) {
        clearTimeout(refreshTimerRef.current);
      }
      clearInterval(intervalId);
    };
  }, [accessToken, refreshToken, accessTokenExpiration]);

  return null;
};

export default TokenRefresh;
