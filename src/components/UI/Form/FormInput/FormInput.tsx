'use client';
import { regexPhone } from '@/regex';
import styles from './FormInput.module.scss';
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useFormateINN } from '@/hooks/useFormateINN';
import { formatTelInput } from '@/helpers/formatNumberInput';

function FormInput({
    value,
    limit,
    id,
    label,
    type,
    inputName,
    pattern,
    size,
    accept,
    forFilter,
    min,
    max,
    placeholder,
    disabled,
    isCleanedInput,
    onChange,
    className,
    forModalSign,
}) {
    const filterData = useSelector((state) => state.filter.filterParams);

    const [inputValue, setInputValue] = useState(value || '');
    const [isClean, setIsClean] = useState(isCleanedInput && Boolean(value));
    const [isFocused, setIsFocused] = useState(false);

    const handleKeyPress = (e) => {
        if (
            !/[0-9]/.test(e.key) &&
            e.key !== 'Backspace' &&
            e.key !== 'Delete' &&
            e.key !== 'ArrowLeft' &&
            e.key !== 'ArrowRight'
        ) {
            e.preventDefault();
        }
    };

    useEffect(() => {
        setInputValue(value ?? '');
        if (isCleanedInput) setIsClean(Boolean(value));
    }, [value, isCleanedInput]);

    const handlePaste = (e) => {
        e.preventDefault();
        const pastedText = e.clipboardData.getData('text');
        const numbersOnly = pastedText.replace(/[^0-9]/g, '');
        const input = e.target;
        input.value = numbersOnly;
    };

    const handleInput = (e) => {
        e.target.value = e.target.value.replace(/[^0-9]/g, '');
        if (inputProps.onChange) {
            inputProps.onChange(e);
        }
    };

    const handleInputChange = (e) => {
        let newValue = e.target.value;
        const trimmedValue = newValue.trim();

        if (type === 'email' || inputName === 'email') {
            newValue = newValue.trim();
            if (newValue.length > 0) {
                newValue = newValue.replace(/\s{2,}/g, ' ');
            }
        } else {
            if (trimmedValue === '') {
                newValue = newValue.trim();
            }
            if (newValue.startsWith(' ')) {
                newValue = newValue.slice(1);
            }
        }

        if (type === 'number') {
            newValue = newValue.replace(/\D/g, '');
        }

        // Обработка для типа textsalary
        if (type === 'textsalary') {
            const nums = newValue.replace(/\D/g, '');
            // Форматирование с пробелами
            newValue = nums === '' ? '' : nums.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
        }

        if (type === 'text') {
            if (newValue.length > 0) {
                newValue = newValue.replace(/\s{2,}/g, ' ');
                newValue = newValue[0].toUpperCase() + newValue.slice(1);
            }
        }
        if (type === 'url') {
            if (newValue.length > 0) {
                newValue = newValue.replace(/\s{2,}/g, ' ');
            }
        }

        if (type === 'tel') {
            newValue = formatTelInput(newValue, inputValue);
        }
        if (inputName === 'tux_number') {
            const formattedValue = useFormateINN(newValue);
            setInputValue(formattedValue);

            if (typeof onChange === 'function') {
                onChange({
                    target: { name: inputName, value: formattedValue },
                });
            }

            return;
        }

        setInputValue(newValue);
        setIsClean(trimmedValue !== '' && isCleanedInput);

        if (typeof onChange === 'function') {
            onChange({
                target: {
                    name: inputName,
                    value: type === 'textsalary' ? newValue.replace(/\s/g, '') : newValue,
                },
            });
        }
    };

    const handleFocus = () => {
        setIsFocused(true);
    };

    const handleBlur = () => {
        setIsFocused(false);

        // Проверяем, что inputValue является строкой
        const stringValue = typeof inputValue === 'string' ? inputValue : String(inputValue || '');
        const trimmedValue = stringValue.trimEnd();
        setInputValue(trimmedValue);

        if (inputName === 'tel') {
            setInputValue('');
        }

        if (typeof onChange === 'function' && trimmedValue !== stringValue) {
            onChange({ target: { name: inputName, value: trimmedValue } });
        }
    };

    const handleKeyDownTax = (e) => {
        if (e.key === 'Backspace' && e.target.value.endsWith(')')) {
            const newValue = e.target.value.slice(0, -1);
            setInputValue(newValue);
            e.preventDefault();
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
        }
        if (inputName === 'tux_number') {
            handleKeyDownTax(e);
        }
    };

    const clean = () => {
        setInputValue('');
        setIsClean(false);
        if (typeof onChange === 'function') {
            onChange({ target: { name: inputName, value: '' } });
        }
    };

    const inputProps = {
        className: isClean
            ? `${styles.input} ${styles.padding} ${className} ${
                  (type === 'number' || type === 'textsalary') && styles.number_input
              }`
            : `${styles.input} ${className} ${
                  (type === 'number' || type === 'textsalary') && styles.number_input
              }`,
        id,
        type: type === 'tel' ? 'tel' : type === 'textsalary' ? 'text' : type,
        name: inputName,
        max,
        min,
        pattern: inputName === 'tel' ? regexPhone : pattern,
        size,
        accept,
        placeholder: isFocused && type === 'tel' ? '' : placeholder,
        disabled,
        value: inputValue,
        onChange: handleInputChange,
        onFocus: handleFocus,
        onBlur: handleBlur,
        maxLength: type === 'tel' || type === 'email' ? undefined : 100,
        onKeyDown: handleKeyDown,
        inputMode: type === 'number' || type === 'textsalary',
    };

    useEffect(() => {
        if (forFilter) {
            if (inputName === 'experience_to' && filterData.experience.experience_to === '') {
                setInputValue('');
            }
            if (inputName === 'experience_from' && filterData.experience.experience_from === '') {
                setInputValue('');
            }
            if (inputName === 'salary_from' && filterData.salary_from === '') {
                setInputValue('');
            }
        }
    }, [filterData]);

    return (
        <div className={styles.box}>
            {label && (
                <label
                    htmlFor={id}
                    className={
                        disabled
                            ? `${styles.label} ${styles.disabled} ${
                                  forModalSign && styles.labelModal
                              }`
                            : `${styles.label} ${forModalSign && styles.labelModal}`
                    }
                >
                    {label}
                </label>
            )}
            {limit ? (
                <div className={styles.container}>
                    <input
                        {...inputProps}
                        onKeyPress={
                            type === 'number' || type === 'textsalary' ? handleKeyPress : undefined
                        }
                        onPaste={
                            type === 'number' || type === 'textsalary' ? handlePaste : undefined
                        }
                        onInput={
                            type === 'number' || type === 'textsalary' ? handleInput : undefined
                        }
                        inputMode={type === 'number' ? 'numeric' : undefined}
                        pattern={type === 'number' ? '[0-9]*' : undefined}
                        className={`${inputProps.className} ${styles.inputCustom} ${
                            forFilter && inputName.includes('experience') && styles.experience
                        } ${
                            forFilter && filterData.salary_from?.length === 0 && styles.salary
                        } ${forModalSign && styles.inputModal}`}
                    />
                    <span className={styles.customPlaceholder}>{limit}</span>
                    {isClean && (
                        <button onClick={clean} className={styles.clean}>
                            <img
                                className={styles.clean__img}
                                src="/images/form/clean-input.svg"
                                alt="clean"
                            />
                        </button>
                    )}
                    {type === 'tel' && isFocused && (
                        <p className={styles.hint}>Допустимые символы: цифры, пробелы, +, -, ()</p>
                    )}
                </div>
            ) : (
                <div className={styles.container}>
                    <input
                        {...inputProps}
                        onKeyPress={
                            type === 'number' || type === 'textsalary' ? handleKeyPress : undefined
                        }
                        onPaste={
                            type === 'number' || type === 'textsalary' ? handlePaste : undefined
                        }
                        onInput={
                            type === 'number' || type === 'textsalary' ? handleInput : undefined
                        }
                        inputMode={type === 'number' ? 'numeric' : undefined}
                        pattern={type === 'number' ? '[0-9]*' : undefined}
                        className={`${inputProps.className} ${forModalSign && styles.inputModal}`}
                    />
                    {isClean && (
                        <button onClick={clean} className={styles.clean}>
                            <img src="/images/form/clean-input.svg" alt="clean" />
                        </button>
                    )}
                    {type === 'tel' && isFocused && (
                        <p className={styles.hint}>Допустимые символы: цифры, пробелы, +, -, ()</p>
                    )}
                </div>
            )}
        </div>
    );
}

export default FormInput;
