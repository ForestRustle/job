import Cookies from 'js-cookie';

export function useRemoveAllCookies() {
    const cookies = Object.keys(Cookies.get());

    cookies.forEach((cookieName) => {
        Cookies.remove(cookieName);
    });
}
