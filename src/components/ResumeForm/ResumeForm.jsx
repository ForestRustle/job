// нерабочий новый код
// 'use client';
// import React from 'react';
// import styles from './ResumeForm.module.scss';
// import { useRef, useEffect } from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import Profession from './Profession/Profession';
// import MainInfo from './MainInfo/MainInfo';
// import Experience from './Experience/Experience';
// import Education from './Education/Education';
// import Additional from './Additional/Additional';
// import PersonalInfo from './PersonalInfo/PersonalInfo';
// import CalendarWithSelect from '../UI/CalendarWithSelect/CalendarWithSelect';
// import {
//   hideCalendar,
//   setDay,
//   setMonth,
//   setYear,
//   setDateStringDoc,
// } from '@/store/calendarSlice';
// import useResponsiveLayout from '@/hooks/useResponsiveLayout';
// import { closePublishModal } from '@/store/formSlice';
// import ModalPublishResume from '@/components/modals/ModalPublish/ModalPublishResume';
// import { resetResume } from '@/store/API/resumeSlice';

//   // const didReset = useRef(false);
  
//   // if (!didReset.current) {
//   //   dispatch(resetResume());
//   //   didReset.current = true;
//   // }
  
// const ResumeForm = () => {
//   const calendarRef = useRef(null);
//   const dispatch = useDispatch();
//   const page = useSelector(({ page }) => page);
//   const calendar = useSelector(({ calendar }) => calendar);
//   const openPublish = useSelector((state) => state.form.openPublish);
//   const { isMobile } = useResponsiveLayout();
  


//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (calendarRef.current && !calendarRef.current.contains(event.target)) {
//         dispatch(hideCalendar());
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, [dispatch]);

//   return (
//     <div className={styles.box}>
//       {isMobile && openPublish && (
//         <>
//           {' '}
//           <ModalPublishResume
//             open={openPublish}
//             handleClose={(e) => {
//               e.preventDefault();
//               dispatch(closePublishModal());
//             }}
//           />
//         </>
//       )}
//       {!openPublish && (
//         <div className={calendar.showCalendar ? `${styles.form_dark} ` : null}>
//           <form
//             className={
//               calendar.showCalendar
//                 ? `${styles.form} ${styles.form_disabled}`
//                 : `${styles.form} `
//             }
//           >

//             {/* <div className={page === 0 ? '' : styles.hidden}>
//               <Profession />
//             </div>
//             <div className={page === 1 ? '' : styles.hidden}>
//               <MainInfo />
//             </div>
//             <div className={page === 2 ? '' : styles.hidden}>
//               <Experience />
//             </div>
//             <div className={page === 3 ? '' : styles.hidden}>
//               <Education /> 
//             </div>
//             <div className={page === 4 ? '' : styles.hidden}>
//               <Additional />
//             </div>
//             <div className={page === 5 ? '' : styles.hidden}>
//               <PersonalInfo />
//             </div> */}
//             {page === 0 ? <Profession /> : null}
//             {page === 1 ? <MainInfo /> : null}
//             {page === 2 ? <Experience /> : null}
//             {page === 3 ? <Education /> : null}
//             {page === 4 ? <Additional /> : null}
//             {page === 5 ? <PersonalInfo /> : null}
//           </form>
//         </div>
//       )}
//       {calendar.showCalendar && (
//         <div ref={calendarRef} className={`${styles.calendarWrapperAll}`}>
//           <CalendarWithSelect />
//         </div>
//       )}
//     </div>
//   );
// };

// export default ResumeForm;

// рабочий старый код
'use client';
import React from 'react';
import styles from './ResumeForm.module.scss';
import { useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Profession from './Profession/Profession';
import MainInfo from './MainInfo/MainInfo';
import Experience from './Experience/Experience';
import Education from './Education/Education';
import Additional from './Additional/Additional';
import PersonalInfo from './PersonalInfo/PersonalInfo';
import CalendarWithSelect from '../UI/CalendarWithSelect/CalendarWithSelect';
import {
  hideCalendar,
  setDay,
  setMonth,
  setYear,
  setDateStringDoc,
} from '@/store/calendarSlice';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import { closePublishModal } from '@/store/formSlice';
import ModalPublishResume from '@/components/modals/ModalPublish/ModalPublishResume';

const ResumeForm = () => {
  const calendarRef = useRef(null);
  const dispatch = useDispatch();
  const page = useSelector(({ page }) => page);
  const calendar = useSelector(({ calendar }) => calendar);
  const openPublish = useSelector((state) => state.form.openPublish);
  const { isMobile } = useResponsiveLayout();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target)) {
        dispatch(hideCalendar());
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dispatch]);

  return (
    <div className={styles.box}>
      {isMobile && openPublish && (
        <>
          {' '}
          <ModalPublishResume
            open={openPublish}
            handleClose={(e) => {
              e.preventDefault();
              dispatch(closePublishModal());
            }}
          />
        </>
      )}
      {!openPublish && (
        <div className={calendar.showCalendar ? `${styles.form_dark} ` : null}>
          <form
            className={
              calendar.showCalendar
                ? `${styles.form} ${styles.form_disabled}`
                : `${styles.form} `
            }
          >
            {page === 0 ? <Profession /> : null}
            {page === 1 ? <MainInfo /> : null}
            {page === 2 ? <Experience /> : null}
            {page === 3 ? <Education /> : null}
            {page === 4 ? <Additional /> : null}
            {page === 5 ? <PersonalInfo /> : null}
          </form>
        </div>
      )}
      {calendar.showCalendar && (
        <div ref={calendarRef} className={`${styles.calendarWrapperAll}`}>
          <CalendarWithSelect />
        </div>
      )}
    </div>
  );
};

export default ResumeForm;
