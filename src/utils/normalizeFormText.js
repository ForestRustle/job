import { normalizeText } from "@/helpers/normalizeText";

function normalizeFormText(form) {
    const next = { ...form };
    if (next.company_name != null) next.company_name = normalizeText(next.company_name);
    if (next.first_name != null) next.first_name = normalizeText(next.first_name);
    if (next.last_name != null) next.last_name = normalizeText(next.last_name);
    return next;
}

module.exports = { normalizeFormText };