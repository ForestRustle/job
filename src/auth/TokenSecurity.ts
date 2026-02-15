import Cookies from 'js-cookie';

// Проверка валидности JWT токена
export const isTokenValid = (token) => {
    if (!token) return false;

    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const expiration = payload.exp * 1000;
        return Date.now() < expiration;
    } catch {
        return false;
    }
};

// Проверка на возможную XSS атаку в токенах
export const isTokenSafe = (token) => {
    if (!token) return false;

    const suspicious = ['<script>', 'javascript:', 'data:', 'vbscript:', 'on%', '<img'];
    return !suspicious.some((pattern) => token.toLowerCase().includes(pattern));
};

// Комплексная проверка безопасности токенов перед установкой
export const validateTokenSecurityBeforeSet = (token) => {
    return isTokenValid(token) && isTokenSafe(token);
};

// Комплексная проверка безопасности токенов
export const validateTokenSecurity = () => {
    const accessToken = Cookies.get('access_token');
    const refreshToken = Cookies.get('refresh_token');

    if (!accessToken || !refreshToken) {
        return true;
    }

    return (
        isTokenValid(accessToken) &&
        isTokenValid(refreshToken) &&
        isTokenSafe(accessToken) &&
        isTokenSafe(refreshToken)
    );
};

// Для проверки в функциях, где необходимы токены
// if (!validateTokenSecurity()) {
//   return alert('Возникла ошибка связи с сервером! Перезайдите в систему!');
// }
