import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { toggleIsBurgerMenuOpen } from '@/store/headerSlice';

/**
 * Универсальный хук для закрытия BurgerMenu при клике вне элемента
 * @param {boolean} isBurgerMenuOpen - Открыто ли BurgerMenu
 * @param {React.RefObject|React.RefObject[]} refs - Ref или массив ref'ов для отслеживания
 * @param {Function} onClose - Функция закрытия (по умолчанию использует Redux dispatch)
 */
export const useBurgerMenuClose = (isBurgerMenuOpen, refs, onClose = null) => {
    const dispatch = useDispatch();

    useEffect(() => {
        const handleClickOutside = (event) => {
            const refsArray = Array.isArray(refs) ? refs : [refs];

            // Проверяем, был ли клик внутри любого из отслеживаемых элементов
            const isClickInside = refsArray.some(
                (ref) => ref.current && ref.current.contains(event.target)
            );

            if (isBurgerMenuOpen && !isClickInside) {
                onClose();
            }
        };

        if (isBurgerMenuOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isBurgerMenuOpen, dispatch, refs, onClose]);
};
