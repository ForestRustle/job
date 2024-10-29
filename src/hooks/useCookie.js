import Cookies from 'js-cookie';

export const useCookie = (name) => {
  return Cookies.get(name) || null;
};
