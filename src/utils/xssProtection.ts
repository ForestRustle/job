// XSS защита с использованием DOMPurify
let DOMPurify = null;

// Динамическая загрузка DOMPurify только в браузере
const loadDOMPurify = async () => {
    if (typeof window !== 'undefined' && !DOMPurify) {
        try {
            const { default: purify } = await import('dompurify');
            DOMPurify = purify;
            console.log('DOMPurify загружен успешно');
        } catch (error) {
            console.warn('Не удалось загрузить DOMPurify:', error);
        }
    }
    return DOMPurify;
};

export const initXSSProtection = async () => {
    if (typeof window !== 'undefined') {
        await loadDOMPurify();
    }
};

//  Синхронная версия для совместимости
export const hasXSSPatternsSync = (text) => {
    if (!text) return false;

    // Проверяем окружение
    const isClient = typeof window !== 'undefined';
    const isDOMPurifyLoaded = !!DOMPurify;

    //  ПЕРВЫЙ ПУТЬ: Пытаемся использовать DOMPurify
    if (isClient && isDOMPurifyLoaded) {
        try {
            const cleaned = DOMPurify.sanitize(text, { ALLOWED_TAGS: [] });
            return text !== cleaned;
        } catch (error) {
            console.warn('Ошибка DOMPurify, используем базовую проверку:', error);
        }
    }
    const result = hasBasicXSSPatterns(text);
    return result;
};

// Базовая проверка XSS паттернов (fallback)
const hasBasicXSSPatterns = (text) => {
    if (!text) return false;

    const dangerousPatterns = [
        /<script/i, // script теги
        /javascript:/i, // javascript: протокол
        /on\w+\s*=/i, // обработчики событий (onclick, onload и т.д.)
        /<iframe/i, // iframe теги
        /<object/i, // object теги
        /<embed/i, // embed теги
        /eval\s*\(/i, // функция eval
        /expression\s*\(/i, // CSS expression
        /<img[^>]+src[^>]*=[\s]*[\"\'][\s]*javascript:/i, // img с javascript
        /<link[^>]+href[^>]*=[\s]*[\"\'][\s]*javascript:/i, // link с javascript
        /<svg[^>]*onload/i, // SVG onload
        /<details[^>]*ontoggle/i, // HTML5 details
        /<audio[^>]*onerror/i, // Audio onerror
        /<video[^>]*onerror/i, // Video onerror
    ];

    return dangerousPatterns.some((pattern) => pattern.test(text));
};
