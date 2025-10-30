export const getServerPhoneError = (err) => {
    if (!err) return "";

    if (err.user && err.user.phone) {
        const val = err.user.phone;
        if (Array.isArray(val)) {
            return val[0] || "";
        }
        if (typeof val === "string") {
            return val;
        }
    }

    if (err.phone) {
        if (Array.isArray(err.phone)) {
            return err.phone[0] || "";
        }
        if (typeof err.phone === "string") {
            return err.phone;
        }
    }

    return "Ошибка сервера";
};