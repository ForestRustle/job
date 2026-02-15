export const regexText = /[A-Za-zА-Яа-яЁё]/;
export const regexUrlSecond =
    /^(https?:\/\/)?([\w\-]+\.)+[\w\-]+(\/[\w\-._~:\/?#[\]@!$&'()*+,;=]*)?$/;
export const regexUrl = /^https?:\/\/([\da-z.-]+)\.([a-z.]{2,6})([\/\w .-]*)*\/?$/;
export const regexINN = /^\d{10}$|^\d{12}$/;
export const regexEmail =
    /^(?!.*\.{2})[a-zA-Z0-9](?:[a-zA-Z0-9._-]*[a-zA-Z0-9])?@[a-zA-Z0-9][a-zA-Z0-9-]*(?:\.[a-zA-Z0-9][a-zA-Z0-9-]*)*\.[a-zA-Z]{2,}$/;
export const regexNameSurname = /^[a-zA-Zа-яА-ЯЁё\s-]*$/;
export const regexCity = /^[a-zA-Zа-яА-ЯЁё0-9\s-]*$/;
export const regexPhone = /^[0-9+()\- ]*$/;
export const regexSalary = /^\d+$/;
export const regexProfessionEducationWork =
    /^[A-Za-zА-Яа-яЁё0-9\s\-,.!@#$%^&*()_+=[\]{};:'"<>?«»–—]*$/;
export const regexLetterNumberSymbol = /^[A-Za-zА-Яа-яЁё0-9\s\-,.!@#$%^&*()_+=[\]{};:'"<>?–—\/№]*$/;
export const regexLetterNumberinAddress = /^[A-Za-zА-Яа-яЁё0-9\s\-.,№"()/]+$/;
export const regexLetterNumberInCompanyName =
    /^[A-Za-zА-Яа-яЁё0-9 '"“”‘’‚‛„«»&+=><*#%$()[\]{}\/!?@~|\-–—_. \u00A0\u202F]+$/u;
export const regexProfessionName =
    /^[A-Za-zА-Яа-яЁё0-9 '"“”‘’‚‛„«»&+=><*#%$()[\]{}\/!?@~|\-–—_. \u00A0\u202F]+$/u;
