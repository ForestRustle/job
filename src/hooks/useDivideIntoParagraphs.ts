// для '<p>${p}</p><p>${p}</p><p>${p}</p>' - отправка кодом на бэк
export const useDivideIntoParagraphs = (inputText) => {
    if (!inputText) return null;
    const paragraphs = inputText.split('\n').filter((p) => p.trim() !== '');
    const outputText = paragraphs.map((p) => `<p>${p}</p>`).join('');
    return outputText;
};

export const useDivideIntoInputBr = (inputText) => {
    if (!inputText) return null;
    const formattedText = inputText.replace(/\n/g, '<br/>');
    return formattedText;
};
// для '...\n...\n...\n' - разделение на абзацы в textarea
export const useDivideIntoInputText = (inputText) => {
    if (!inputText) return null;
    const formattedText = inputText
        .split('</p><p>')
        .join('\n')
        .replace('<p>', '')
        .replace('</p>', '')
        .replace('<br/>', '\n');

    return formattedText;
};
// для  кода <p>${p}</p><p>${p}</p><p>${p}</p> - в компонент отображения данных в картах
import parse from 'html-react-parser';

export const parseText = (text) => {
    if (typeof text === 'string') {
        return parse(text);
    }
    return text;
};
