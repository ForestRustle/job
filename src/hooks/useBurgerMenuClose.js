import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { toggleIsBurgerMenuOpen } from '@/store/headerSlice';

/**
 * Хук для закрытия BurgerMenu при клике вне элемента
 * @param {boolean} isBurgerMenuOpen - Открыто ли BurgerMenu
 * @param {string} burgerMenuSelector - CSS селектор для BurgerMenu
 * @param {string} accountButtonSelector - CSS селектор для кнопки аккаунта
 */
export const useBurgerMenuClose = (
  isBurgerMenuOpen, 
  burgerMenuSelector = '[data-burger-menu="true"]',
  accountButtonSelector = '[data-icon-container="true"]'
) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const handleClickOutside = (event) => {
      // Проверяем, что клик был не по элементам меню
      const isBurgerMenu = event.target.closest(burgerMenuSelector);
      const isAccountButton = event.target.closest(accountButtonSelector);
      
      if (isBurgerMenuOpen && !isBurgerMenu && !isAccountButton) {
        dispatch(toggleIsBurgerMenuOpen(false));
      }
    };

    // Добавляем обработчик только если меню открыто
    if (isBurgerMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    // Очистка обработчика
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isBurgerMenuOpen, dispatch, burgerMenuSelector, accountButtonSelector]);
}; 