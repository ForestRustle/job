'use client';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Icons.module.scss';
import BurgerMenu from '../Header/BurgerMenu/BurgerMenu';
import { toggleIsBurgerMenuOpen } from '@/store/headerSlice';
import { useDispatch, useSelector } from 'react-redux';
import {
  linkHrefApplicantFav,
  linkHrefApplicantChat,
  linkHrefEmployerChat,
} from '@/Links';

const Icons = ({ selectedMode }) => {
  const dispatch = useDispatch();
  const isBurgerMenuOpen = useSelector(
    (state) => state.header.isBurgerMenuOpen
  );

  const [activeIcon, setActiveIcon] = useState({
    fav: false,
    chat: false,
    account: false,
  });

  const pathname = usePathname();
  useEffect(() => {
    setActiveIcon({
      fav: pathname.includes('favorites'),
      chat: pathname.includes('chat'),
      account: pathname.includes('account'),
    });
  }, [pathname]);

  const hendleToggleBurgerMenu = () => {
    dispatch(toggleIsBurgerMenuOpen());
  };

  return (
    <div className={styles.iconbox}>
      {selectedMode ? (
        <Link href={linkHrefApplicantFav}>
          <button
            className={
              activeIcon.fav
                ? `${styles.btnicon} ${styles.fav} ${styles.active}`
                : `${styles.btnicon} ${styles.fav}`
            }
          >
            <img
              className={styles.btn__item}
              src={
                activeIcon.fav
                  ? '/images/header/fav_active.svg'
                  : '/images/header/fav.svg'
              }
              alt="Favorites"
            />
          </button>
        </Link>
      ) : null}
      <Link
        href={
          selectedMode ? ` ${linkHrefApplicantChat}` : `${linkHrefEmployerChat}`
        }
      >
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
      </Link>
      {/* <Link href={selectedMode ? '/applicant/account' : '/employer/account'}> */}
      <button
        className={
          activeIcon.account
            ? `${styles.btnicon} ${styles.active}`
            : `${styles.btnicon}`
        }
      >
        <img
          className={styles.btn__item}
          src={
            activeIcon.account
              ? '/images/header/account_active.svg'
              : '/images/header/account.svg'
          }
          alt="Account"
          onClick={hendleToggleBurgerMenu}
        />
      </button>
      {isBurgerMenuOpen ? <BurgerMenu /> : ''}
    </div>
  );
};

export default Icons;
