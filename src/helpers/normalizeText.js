function normalizeText(input, opts) {
    const o = Object.assign(
        {
            form: 'NFKC',
            mapDashes: true,
            mapSlashes: true,
            mapQuotes: true,
            mapSpaces: true,
            removeZeroWidth: true,
            removeControls: true,
            preserveLineBreaks: false,
            collapseSpaces: true,
            trim: true,
        },
        opts || {}
    );

    let s = (input || '').normalize(o.form);
    if (o.mapDashes) {
        s = s.replace(/[\u2010\u2011\u2012\u2013\u2014\u2015\u2212\uFE58\uFE63\uFF0D]/g, '-');
    }
    if (o.mapSlashes) {
        s = s.replace(/[\u2044\u2215\uFF0F]/g, '/');
    }
    if (o.mapQuotes) {
        s = s.replace(/[\u2018\u2019\u201A\u201B]/g, "'");
        s = s.replace(/[\u201C\u201D\u201E\u201F\u00AB\u00BB\u201E]/g, '"');
    }
    s = s.replace(
        /([A-Za-zА-Яа-яЁё])[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]+([A-Za-zА-Яа-яЁё])/g,
        '$1$2'
    );
    if (o.mapSpaces) {
        s = s.replace(/[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g, ' ');
    }
    if (o.removeZeroWidth) {
        s = s.replace(/[\u200B-\u200D\u2060\uFEFF\u180E]/g, '');
    }
    if (o.removeControls) {
        s = s.replace(/[\u0000-\u001F\u007F]/g, '');
    }
    if (o.preserveLineBreaks) {
        s = s.replace(/\r\n?/g, '\n');
        if (o.collapseSpaces) s = s.replace(/ {2,}/g, ' ');
        if (o.trim) {
            s = s
                .split('\n')
                .map(line => line.trim())
                .join('\n')
                .trim();
        }
    } else {
        if (o.collapseSpaces) s = s.replace(/\s+/g, ' ');
        if (o.trim) s = s.trim();
    }

    return s;
}

function normalizeMessageText(message) {
    if (!message) return "";
    let s = message.normalize('NFC').replace(/\r\n?/g, '\n');
    return s;
}

export { normalizeText, normalizeMessageText };