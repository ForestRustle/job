'use client';

import {
  linkHrefApplicantAccount,
  linkHrefApplicantChat,
  linkHrefApplicantFav,
  linkHrefEmployerAccount,
  linkHrefEmployerChat,
} from '@/Links';
import { toggleIsBurgerMenuOpen } from '@/store/headerSlice';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import BurgerMenu from '../BurgerMenu/BurgerMenu';
import styles from './Icons.module.scss';
import { setCurrentId } from '@/store/favPageSlice';
import { useCookie } from '@/hooks/useCookie';

const Icons = ({ selectedMode, isMobile = false, closeMobileMenu }) => {
  const dispatch = useDispatch();
  const isBurgerMenuOpen = useSelector(
    (state) => state.header.isBurgerMenuOpen
  );
  
  const hendleFavCleanId = () => {
    dispatch(setCurrentId(null));
  };
  const pathname = usePathname();

  const isEmployerPage =
    pathname.includes('employer') ||
    pathname.includes('resumes') ||
    useCookie('user_mode') === 'employer';

  const [activeIcon, setActiveIcon] = useState({
    fav: false,
    chat: false,
    account: false,
  });

  useEffect(() => {
    setActiveIcon({
      fav: pathname.includes('favorites'),
      chat: pathname.includes('chat'),
      account: pathname.includes('account'),
    });
  }, [pathname]);

  // ✅ Закрытие BurgerMenu при клике вне элемента
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Проверяем, что клик был не по элементам меню
      const isBurgerMenu = event.target.closest('[data-burger-menu="true"]');
      const isIconContainer = event.target.closest('[data-icon-container="true"]');
      
      if (isBurgerMenuOpen && !isBurgerMenu && !isIconContainer) {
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
  }, [isBurgerMenuOpen, dispatch]);

  const handleAccountClick = () => {
    if (isMobile) {
      const accountPath = isEmployerPage
        ? linkHrefEmployerAccount
        : linkHrefApplicantAccount;

      window.location.href = accountPath;
    } else {
      dispatch(toggleIsBurgerMenuOpen());
    }
  };
  return (
    <div className={styles.iconbox} >
      {isMobile ? (
        // порядок для мобильной версии: Чаты - Избранное - Аккаунт 
        <>
          <Link
            href={selectedMode ? linkHrefApplicantChat : linkHrefEmployerChat}
            className={styles.link}
          >
            <div className={styles.iconWithText}>
              <button
                onClick={closeMobileMenu}
                className={
                  activeIcon.chat
                    ? `${styles.btnicon} ${styles.active}`
                    : `${styles.btnicon}`
                }
              >
                <img
                  className={styles.btn__item}
                  src={
                    activeIcon.chat
                      ? '/images/header/chat_active.svg'
                      : '/images/header/chat.svg'
                  }
                  alt="Chat"
                />
              </button>
              {isMobile && (
                <span onClick={closeMobileMenu} className={styles.text}>
                  Чаты
                </span>
              )}
            </div>
          </Link>

          {selectedMode && (
            <Link href={linkHrefApplicantFav} className={styles.link}>
              <div className={styles.iconWithText}>
                <button
                  onClick={closeMobileMenu}
                  className={
                    activeIcon.fav
                      ? `${styles.btnicon} ${styles.fav} ${styles.active}`
                      : `${styles.btnicon} ${styles.fav}`
                  }
                >
                  <img
                    className={`${styles.btn__item} 
                    ${isMobile ? styles.iconFavMobile : ''}`}
                    onClick={() => hendleFavCleanId()}
                    src={
                      activeIcon.fav
                        ? '/images/header/fav_active.svg'
                        : '/images/header/fav.svg'
                    }
                    alt="Favorites"
                  />
                </button>
                {isMobile && (
                  <span onClick={closeMobileMenu} className={styles.text}>
                    Избранное
                  </span>
                )}
              </div>
            </Link>
          )}

          <div className={styles.iconWithText}>
            <button
            data-icon-container="true"
              className={
                activeIcon.account
                  ? `${styles.btnicon} ${styles.active}`
                  : `${styles.btnicon}`
              }
              onClick={handleAccountClick}
            >
              <img
                className={styles.btn__item}
                src={
                  activeIcon.account
                    ? '/images/header/account_active.svg'
                    : '/images/header/account.svg'
                }
                alt="Account"
              />
            </button>
            {isMobile && (
              <span onClick={handleAccountClick} className={styles.text}>
                Личный кабинет
              </span>
            )}
          </div>
        </>
      ) : (
        // порядок для десктопной версии: Избранное - Чаты - Аккаунт
        <>
          {selectedMode && (
            <Link href={linkHrefApplicantFav} className={styles.link}>
              <div className={styles.iconWithText}>
                <button
                  className={
                    activeIcon.fav
                      ? `${styles.btnicon} ${styles.fav} ${styles.active}`
                      : `${styles.btnicon} ${styles.fav}`
                  }
                >
                  <img
                    className={styles.btn__item}
                    onClick={() => hendleFavCleanId()}
                    src={
                      activeIcon.fav
                        ? '/images/header/fav_active.svg'
                        : '/images/header/fav.svg'
                    }
                    alt="Favorites"
                  />
                </button>
              </div>
            </Link>
          )}

          <Link
            href={selectedMode ? linkHrefApplicantChat : linkHrefEmployerChat}
            className={styles.link}
          >
            <div className={styles.iconWithText}>
              <button
                className={
                  activeIcon.chat
                    ? `${styles.btnicon} ${styles.active}`
                    : `${styles.btnicon}`
                }
              >
                <img
                  className={styles.btn__item}
                  src={
                    activeIcon.chat
                      ? '/images/header/chat_active.svg'
                      : '/images/header/chat.svg'
                  }
                  alt="Chat"
                />
              </button>
            </div>
          </Link>

          <div className={styles.iconWithText}>
            <button
            data-icon-container="true"
              className={
                activeIcon.account
                  ? `${styles.btnicon} ${styles.active}`
                  : `${styles.btnicon}`
              }
              onClick={handleAccountClick}
            >
              <img
                className={styles.btn__item}
                src={
                  activeIcon.account
                    ? '/images/header/account_active.svg'
                    : '/images/header/account.svg'
                }
                alt="Account"
              />
            </button>
          </div>
        </>
      )}
      {isBurgerMenuOpen && <BurgerMenu />}
    </div>
  );
};

export default Icons;
