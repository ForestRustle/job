import { normalizeText } from '@/helpers/normalizeText';

function normalizeEmail(rawEmail) {
    if (!rawEmail) return '';
    let s = normalizeText(rawEmail, {
        mapQuotes: true,
        mapDashes: false,
        mapSlashes: false,
        preserveLineBreaks: false,
        collapseSpaces: true,
        trim: true,
    });
    s = s.replace(/\s+/g, '');
    return s;
}

function normalizeFormText(form) {
    const next = { ...form };
    if (next.company_name != null) next.company_name = normalizeText(next.company_name);
    if (next.first_name != null) next.first_name = normalizeText(next.first_name);
    if (next.last_name != null) next.last_name = normalizeText(next.last_name);
    if (next.email != null) next.email = normalizeEmail(next.email);
    return next;
}

module.exports = { normalizeFormText, normalizeEmail };
