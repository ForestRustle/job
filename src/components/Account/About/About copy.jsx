// import { useEffect, useState } from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import Notification from '@/components/UI/Notification/Notification';
// import { updatePageApplicant } from '@/store/accountApplicantDataSlice';
// import styles from './About.module.scss';
// import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
// import FormInput from '@/components/UI/Form/FormInput/FormInput';
// import { regexEmail, regexNameSurname, regexPhone } from '@/regex';
// import {
//   errorEmailFormat,
//   errorEmpty,
//   errorMaxSymbols,
//   errorMinSymbols,
//   errorPhoneFormat,
//   errorSymbol,
// } from '@/error';
// import {
//   getApplicantData,
//   patchApplicantData,
//   updateAccountUser,
// } from '@/store/API/accountUserSlice';
// import { useUserId } from '@/hooks/useUserId';

// const About = () => {
//   const dispatch = useDispatch();
//   const accountUserData = useSelector((state) => state.accountUser.applicant);

//   const [formData, setFormData] = useState({
//     first_name: accountUserData.first_name || '',
//     last_name: accountUserData.last_name || '',
//     user: {
//       email: accountUserData.user.email || '',
//       phone: accountUserData.user.phone || '',
//     },
//   });

//   useEffect(() => {
//     console.log(accountUserData);

//     if (accountUserData || formData.user.email === '') {
//       setFormData({
//         first_name: accountUserData.first_name,
//         last_name: accountUserData.last_name,
//         user: {
//           email: accountUserData.user.email,
//           phone: accountUserData.user.phone,
//         },
//       });
//     }
//   }, [accountUserData, formData.user.email]);

//   const [showNotification, setShowNotification] = useState(false);

//   const [errors, setErrors] = useState({});
//   const [isSaving, setIsSaving] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     let updatedValue = value;

//     if (name === 'first_name' || name === 'last_name') {
//       updatedValue = value.replace(/\s{2,}/g, ' ').replace(/^\s+|\s+$/g, '');
//       if (updatedValue.length > 0) {
//         updatedValue = updatedValue
//           .split(' ')
//           .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
//           .join(' ');
//       }
//       if (updatedValue.length > 0) {
//         updatedValue = updatedValue
//           .split('-')
//           .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
//           .join('-');
//       }
//     }
//     if (name === 'email') {
//       updatedValue = updatedValue.trim();
//     }

//     setFormData((prevData) => ({
//       ...prevData,
//       [name]: updatedValue,
//     }));

//     if (errors[name]) {
//       setErrors((prevErrors) => {
//         const { [name]: omitted, ...remainingErrors } = prevErrors;
//         return remainingErrors;
//       });
//     }
//   };

//   const validateForm = () => {
//     let newErrors = {};

//     if (!formData.first_name) {
//       newErrors.first_name = errorEmpty;
//     } else if (!regexNameSurname.test(formData.first_name)) {
//       newErrors.first_name = errorSymbol;
//     } else if (
//       formData.first_name.startsWith('-') ||
//       formData.first_name.endsWith('-')
//     ) {
//       newErrors.first_name = errorSymbol + ': дефис вначале или конце строки';
//     } else if (formData.first_name.length > 30) {
//       newErrors.first_name = errorMaxSymbols(30);
//     }

//     if (!formData.last_name) {
//       newErrors.last_name = errorEmpty;
//     } else if (!regexNameSurname.test(formData.last_name)) {
//       newErrors.last_name = errorSymbol;
//     } else if (
//       formData.last_name.startsWith('-') ||
//       formData.last_name.endsWith('-')
//     ) {
//       newErrors.last_name = errorSymbol + ': дефис вначале или конце строки';
//     } else if (formData.last_name.length > 30) {
//       newErrors.last_name = errorMaxSymbols(30);
//     }
//     if (!formData.user.email) {
//       newErrors.email = errorEmpty;
//     } else if (!regexEmail.test(formData.user.email)) {
//       newErrors.email = errorEmailFormat;
//     } else if (formData.user.email.length > 254) {
//       newErrors.email = errorMaxSymbols(254);
//     }
//     if (formData.user.email.length < 6) {
//       newErrors.email = errorMinSymbols(6);
//     }

//     if (formData.user.email.trim() === '') {
//       newErrors.email = errorEmpty;
//     } else if (formData.user.email.includes('--')) {
//       newErrors.email = errorSymbol + ': подряд два дефиса';
//     } else if (
//       formData.user.email.includes('——') ||
//       formData.user.email.includes('––')
//     ) {
//       newErrors.email = errorSymbol + ': подряд два тире';
//     } else if (formData.user.email.includes('..')) {
//       newErrors.email = errorSymbol + ': подряд две точки';
//     } else if (formData.user.email.includes('__')) {
//       newErrors.email = errorSymbol + ': подряд два __';
//     } else if (!regexEmail.test(formData.user.email)) {
//       newErrors.email = errorEmailFormat;
//     }
//     if (formData.user.email.length < 6) {
//       newErrors.email = errorMinSymbols(6);
//     }
//     if (formData.user.email.length > 254) {
//       newErrors.email = errorMaxSymbols(254);
//     }

//     if (!formData.user.phone) {
//       newErrors.phone = errorEmpty;
//     } else if (formData.user.phone.length < 18) {
//       newErrors.phone = errorMinSymbols(11);
//     } else if (formData.user.phone.length > 18) {
//       newErrors.phone = errorMinSymbols(11);
//     } else if (!regexPhone.test(formData.user.phone)) {
//       newErrors.phone = errorPhoneFormat;
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (validateForm()) {
//       setIsSaving(true);

//       await new Promise((resolve) => setTimeout(resolve, 1000));
//       setIsSaving(false);
//       setShowNotification(true);
//       // dispatch(updatePageApplicant({ pageIndex: 0, data: formData }));
//       dispatch(
//         patchApplicantData({
//           user_id: useUserId('access_token'),
//           data: formData,
//         })
//       );
//       dispatch(
//         updateAccountUser({
//           user: applicant,
//           data: formData,
//         })
//       );
//     }
//   };
//   useEffect(() => {
//     console.log(formData, errors);
//   }, [formData]);

//   return (
//     <div className={styles.container}>
//       {showNotification && (
//         <div className={styles.notification}>
//           <Notification
//             text="Изменения сохранены"
//             onClose={() => setShowNotification(false)}
//           />
//         </div>
//       )}
//       <div onSubmit={handleSubmit} className={`${styles.form}`} role="form">
//         <div className={styles.formCard}>
//           <div className={styles.formGroup}>
//             <FormInput
//               label="Имя"
//               type="text"
//               id="first_name"
//               inputName="first_name"
//               value={formData.first_name}
//               onChange={handleChange}
//               className={`${styles.input} ${
//                 errors.first_name ? styles.errorBorder : ''
//               }`}
//             />
//             {errors.first_name && (
//               <ErrorMessage
//                 text={errors.first_name === errorEmpty ? '' : errors.first_name}
//               />
//             )}
//           </div>
//           <div className={styles.formGroup}>
//             <FormInput
//               id="last_name"
//               label="Фамилия"
//               type="text"
//               inputName="last_name"
//               value={formData.last_name}
//               onChange={handleChange}
//               className={`${styles.input} ${
//                 errors.last_name ? styles.errorBorder : ''
//               }`}
//             />
//             {errors.last_name && (
//               <ErrorMessage
//                 text={errors.last_name === errorEmpty ? '' : errors.last_name}
//               />
//             )}
//           </div>
//           <div className={styles.formGroup}>
//             <FormInput
//               className={`${styles.formInput} ${
//                 errors.email ? styles.errorBorder : ''
//               }`}
//               type="email"
//               value={formData.user.email}
//               onChange={handleChange}
//               placeholder="example@gmail.com"
//               id="email"
//               label="Email"
//               inputName="email"
//             />
//             {errors.email && (
//               <ErrorMessage
//                 text={errors.email === errorEmpty ? '' : errors.email}
//               />
//             )}
//           </div>
//           <div className={styles.formGroup}>
//             <FormInput
//               id="phone"
//               label="Номер телефона"
//               type="tel"
//               inputName="phone"
//               placeholder="+7 (777) 777 77 77"
//               value={formData.user.phone}
//               onChange={handleChange}
//               className={`${styles.input} ${
//                 errors.phone ? styles.errorBorder : ''
//               }`}
//             />
//             {errors.phone && (
//               <ErrorMessage
//                 text={errors.phone === errorEmpty ? '' : errors.phone}
//               />
//             )}
//           </div>
//         </div>
//         <button
//           type="button"
//           onClick={handleSubmit}
//           className={styles.button}
//           disabled={isSaving}
//         >
//           {'Сохранить'}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default About;

// import { useState, useEffect } from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import Notification from '@/components/UI/Notification/Notification';
// import { updatePageApplicant } from '@/store/accountApplicantDataSlice';
// import styles from './About.module.scss';
// import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
// import FormInput from '@/components/UI/Form/FormInput/FormInput';
// import { regexEmail, regexNameSurname, regexPhone } from '@/regex';
// import {
//   errorEmailFormat,
//   errorEmpty,
//   errorMaxSalary,
//   errorMaxSymbols,
//   errorMinSymbols,
//   errorPhoneFormat,
//   errorSymbol,
// } from '@/error';

// const About = () => {
//   // const applicantDataFromResume = useSelector((state) => state.resumeData);
//   const applicantDataFromAccount = useSelector(
//     (state) => state.accountApplicantData
//   );

//   const dispatch = useDispatch();
//   const dataForThisForm = {
//     name: applicantDataFromAccount.page0.name,
//     surname: applicantDataFromAccount.page0.surname,
//     email: applicantDataFromAccount.page0.email,
//     phone: applicantDataFromAccount.page0.phone,
//   };

//   const [showNotification, setShowNotification] = useState(false);

//   const [formData, setFormData] = useState({
//     name: dataForThisForm.name || 'Анастасия',
//     surname: dataForThisForm.surname || 'Алексеева',
//     email: dataForThisForm.email || 'example@gmail.com',
//     phone: dataForThisForm.phone || '+7 (777) 777 77 77',
//   });

//   const [errors, setErrors] = useState({});
//   const [isSaving, setIsSaving] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     let updatedValue = value;

//     if (name === 'name' || name === 'surname') {
//       let updatedValue = value
//         .replace(/\s{2,}/g, ' ')
//         .replace(/^\s+|\s+$/g, '');
//       if (updatedValue.length > 0) {
//         updatedValue = updatedValue
//           .split(' ')
//           .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
//           .join(' ');
//       }
//       if (updatedValue.length > 0) {
//         updatedValue = updatedValue
//           .split('-')
//           .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
//           .join('-');
//       }
//     }
//     if (name === 'email') {
//       updatedValue = updatedValue.trim();
//     }
//     setFormData((prevData) => ({
//       ...prevData,
//       [name]: updatedValue,
//     }));
//     if (errors[name]) {
//       setErrors((prevErrors) => ({ ...prevErrors, [name]: '' }));
//     }
//   };

//   const validateForm = () => {
//     let newErrors = {};

//     // if (!formData.name) newErrors.name = errorEmpty;
//     if (!formData.name) {
//       newErrors.name = errorEmpty;
//     } else if (!regexNameSurname.test(formData.name)) {
//       newErrors.name = errorSymbol;
//     } else if (formData.name.startsWith('-') || formData.name.endsWith('-')) {
//       newErrors.name = errorSymbol + ': дефис вначале или конце строки';
//     } else if (formData.name.length > 30) {
//       newErrors.name = errorMaxSymbols(30);
//     }
//     // if (!formData.surname) newErrors.surname = errorEmpty;
//     if (!formData.surname) {
//       newErrors.surname = errorEmpty;
//     } else if (!regexNameSurname.test(formData.surname)) {
//       newErrors.surname = errorSymbol;
//     } else if (
//       formData.surname.startsWith('-') ||
//       formData.surname.endsWith('-')
//     ) {
//       newErrors.surname = errorSymbol + ': дефис вначале или конце строки';
//     } else if (formData.surname.length > 30) {
//       newErrors.surname = errorMaxSymbols(30);
//     }
//     if (!formData.email) {
//       newErrors.email = errorEmpty;
//     } else if (!regexEmail.test(formData.email)) {
//       newErrors.email = errorEmailFormat;
//     } else if (formData.email.length > 254) {
//       newErrors.email = errorMaxSymbols(254);
//     }
//     if (formData.email.length < 6) {
//       newErrors.email = errorMinSymbols(6);
//     }

//     if (formData.email.trim() === '') {
//       newErrors.email = errorEmpty;
//     } else if (formData.email.includes('--')) {
//       newErrors.email = errorSymbol + ': подряд два дефиса';
//     } else if (formData.email.includes('——') || formData.email.includes('––')) {
//       newErrors.email = errorSymbol + ': подряд два тире';
//     } else if (formData.email.includes('..')) {
//       newErrors.email = errorSymbol + ': подряд две точки';
//     } else if (formData.email.includes('__')) {
//       newErrors.email = errorSymbol + ': подряд два __';
//     } else if (!regexEmail.test(formData.email)) {
//       newErrors.email = errorEmailFormat;
//     }
//     if (formData.email.length < 6) {
//       newErrors.email = errorMinSymbols(6);
//     }
//     if (formData.email.length > 254) {
//       newErrors.email = errorMaxSymbols(254);
//     }

//     // добавить форму для автозаполнения для номера + что решат дизайнеры и команда, так как есть конфликт между спецификацией и дизайном
//     if (!formData.phone) {
//       newErrors.phone = errorEmpty;
//     } else if (formData.phone.length < 18) {
//       newErrors.phone = errorMinSymbols(11);
//     } else if (formData.phone.length > 18) {
//       newErrors.phone = errorMinSymbols(11);
//     } else if (!regexPhone.test(formData.phone)) {
//       newErrors.phone = errorPhoneFormat;
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (validateForm()) {
//       setIsSaving(true);

//       await new Promise((resolve) => setTimeout(resolve, 1000));
//       setIsSaving(false);
//       setShowNotification(true);
//       dispatch(updatePageApplicant({ pageIndex: 0, data: formData }));
//     }
//   };

//   return (
//     <div className={styles.container}>
//       {showNotification && (
//         <div className={styles.notification}>
//           <Notification
//             text="Изменения сохранены"
//             onClose={() => setShowNotification(false)}
//           />
//         </div>
//       )}
//       <div onSubmit={handleSubmit} className={`${styles.form}`} role="form">
//         <div className={styles.formCard}>
//           <div className={styles.formGroup}>
//             {/* <label htmlFor="name" className={styles.label}>
//               Имя
//             </label>
//             <input
//               type="text"
//               id="name"
//               name="name"
//               value={formData.name}
//               onChange={handleChange}
//               className={`${styles.input} ${
//                 errors.name ? styles.errorBorder : ''
//               }`}
//             /> */}
//             <FormInput
//               label="Имя"
//               type="text"
//               id="name"
//               inputName="name"
//               value={formData.name}
//               onChange={handleChange}
//               className={`${styles.input} ${
//                 errors.name ? styles.errorBorder : ''
//               }`}
//             />
//             {errors.name && (
//               <ErrorMessage
//                 text={errors.name === errorEmpty ? '' : errors.name}
//               />
//               // <div className={styles.errorMessage}>
//               //   <img
//               //     src="/images/modals/error.svg"
//               //     alt="Ошибка"
//               //     className={styles.errorIcon}
//               //   />
//               //   <span className={styles.errorText}>{errors.name}</span>
//               // </div>
//             )}
//           </div>
//           <div className={styles.formGroup}>
//             {/* <label htmlFor="surname" className={styles.label}>
//               Фамилия
//             </label>
//             <input
//               type="text"
//               id="surname"
//               name="surname"
//               value={formData.surname}
//               onChange={handleChange}
//               className={`${styles.input} ${
//                 errors.surname ? styles.errorBorder : ''
//               }`}
//             /> */}

//             <FormInput
//               id="surname"
//               label="Фамилия"
//               type="text"
//               name="surname"
//               value={formData.surname}
//               onChange={handleChange}
//               className={`${styles.input} ${
//                 errors.surname ? styles.errorBorder : ''
//               }`}
//             />
//             {errors.surname && (
//               <ErrorMessage
//                 text={errors.surname === errorEmpty ? '' : errors.surname}
//               />
//               // <div className={styles.errorMessage}>
//               //   <img
//               //     src="/images/modals/error.svg"
//               //     alt="Ошибка"
//               //     className={styles.errorIcon}
//               //   />
//               //   <span className={styles.errorText}>{errors.surname}</span>
//               // </div>
//             )}
//           </div>
//           <div className={styles.formGroup}>
//             {/* <label htmlFor="email" className={styles.label}>
//               Email
//             </label>
//             <input
//               type="email"
//               id="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               className={`${styles.input} ${
//                 errors.email ? styles.errorBorder : ''
//               }`}
//             />{' '} */}
//             <FormInput
//               className={`${styles.formInput} ${
//                 errors.email ? styles.errorBorder : ''
//               }`}
//               type="email"
//               value={formData.email}
//               onChange={handleChange}
//               placeholder="example@gmail.com"
//               id="email"
//               label="Email"
//               inputName="email"
//             />
//             {errors.email && (
//               <ErrorMessage
//                 text={errors.email === errorEmpty ? '' : errors.email}
//               />
//               // <div className={styles.errorMessage}>
//               //   <img
//               //     src="/images/modals/error.svg"
//               //     alt="Ошибка"
//               //     className={styles.errorIcon}
//               //   />
//               //   <span className={styles.errorText}>{errors.email}</span>
//               // </div>
//             )}
//           </div>
//           <div className={styles.formGroup}>
//             {/* <label htmlFor="phone" className={styles.label}>
//               Номер телефона
//             </label>
//             <input
//               type="tel"
//               id="phone"
//               name="phone"
//               value={formData.phone}
//               onChange={handleChange}
//               className={`${styles.input} ${
//                 errors.phone ? styles.errorBorder : ''
//               }`}
//               placeholder="+7 (XXX) XXX XX XX"
//             /> */}
//             <FormInput
//               id="phone"
//               label="Номер телефона"
//               type="tel"
//               inputName="phone"
//               placeholder="+7 (777) 777 77 77"
//               value={formData.phone}
//               onChange={handleChange}
//               className={`${styles.input} ${
//                 errors.phone ? styles.errorBorder : ''
//               }`}
//             />
//             {errors.phone && (
//               <ErrorMessage
//                 text={errors.phone === errorEmpty ? '' : errors.phone}
//               />
//               // <div className={styles.errorMessage}>
//               //   <img
//               //     src="/images/modals/error.svg"
//               //     alt="Ошибка"
//               //     className={styles.errorIcon}
//               //   />
//               //   <span className={styles.errorText}>{errors.phone}</span>
//               // </div>
//             )}
//           </div>
//         </div>
//         <button
//           type="button"
//           onClick={handleSubmit}
//           className={styles.button}
//           disabled={isSaving}
//         >
//           {'Сохранить'}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default About;
// //!

// const About = () => {
//   const dispatch = useDispatch();
//   useEffect(() => {
//     console.log(accountUserData);
//     dispatch(getApplicantData(useUserId('access_token')));
//   }, [dispatch]);
//   const accountUserData = useSelector((state) => state.accountUser.applicant);

//   const [formData, setFormData] = useState({
//     first_name: accountUserData.first_name || '',
//     last_name: accountUserData.last_name || '',
//     user: {
//       email: accountUserData.user.email || '',
//       phone: accountUserData.user.phone || '',
//     },
//     // first_name: '',
//     // last_name: '',
//     // user: {
//     //   email: '',
//     //   phone: '',
//     // },
//   });

//   useEffect(() => {
//     console.log(accountUserData);

//     if (accountUserData || formData.user.email !== '') {
//       setFormData({
//         first_name: accountUserData.first_name,
//         last_name: accountUserData.last_name,
//         user: {
//           email: accountUserData.user.email,
//           phone: accountUserData.user.phone,
//         },
//       });
//     }
//   }, [accountUserData, formData.user.email]);

//   const [showNotification, setShowNotification] = useState(false);

//   const [errors, setErrors] = useState([]);
//   const [isSaving, setIsSaving] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     let updatedValue = value;

//     if (name === 'first_name' || name === 'last_name') {
//       updatedValue = value.replace(/\s{2,}/g, ' ').replace(/^\s+|\s+$/g, '');
//       if (updatedValue.length > 0) {
//         updatedValue = updatedValue
//           .split(' ')
//           .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
//           .join(' ');
//       }
//       if (updatedValue.length > 0) {
//         updatedValue = updatedValue
//           .split('-')
//           .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
//           .join('-');
//       }
//     }
//     if (name === 'email') {
//       updatedValue = updatedValue.trim();
//     }

//     setFormData((prevData) => ({
//       ...prevData,
//       [name]: updatedValue,
//     }));

//     if (errors[name]) {
//       setErrors((prevErrors) => {
//         const { [name]: omitted, ...remainingErrors } = prevErrors;
//         return remainingErrors;
//       });
//     }
//   };

//   const validateForm = () => {
//     let newErrors = [];

//     // проверка поле Имя
//     if (formData.first_name.trim() === '') {
//       newErrors.push({
//         id: 'first_name',
//         text: '',
//       });
//     } else if (
//       !regexNameSurname.test(formData.first_name) ||
//       !regexText.test(formData.first_name)
//     ) {
//       newErrors.push({
//         id: 'first_name',
//         text: errorSymbol,
//       });
//     }
//     if (
//       formData.first_name.startsWith('-') ||
//       formData.first_name.endsWith('-')
//     ) {
//       console.log('-');
//       newErrors.push({
//         id: 'first_name',
//         text: errorSymbol + ': дефис вначале или конце строки', // text: 'Удалите дефисы в начале и конце строки',
//       });
//     }
//     if (formData.first_name.length > 30) {
//       newErrors.push({
//         id: 'first_name',
//         text: errorMaxSymbols(30),
//       });
//     }
//     // проверка поле Фамилия
//     if (formData.last_name.trim() === '') {
//       newErrors.push({
//         id: 'last_name',
//         text: '',
//       });
//     }
//     if (
//       formData.last_name.startsWith('-') ||
//       formData.last_name.endsWith('-')
//     ) {
//       newErrors.push({
//         id: 'last_name',
//         text: errorSymbol + ': дефис в начале или конце',
//       });
//     }
//     if (
//       !regexNameSurname.test(formData.last_name) ||
//       !regexText.test(formData.last_name)
//     ) {
//       newErrors.push({
//         id: 'last_name',

//         text: errorSymbol,
//       });
//     }

//     if (formData.last_name.length > 30) {
//       newErrors.push({
//         id: 'last_name',
//         text: errorMaxSymbols(30),
//       });
//     }
//     //email
//     if (formData.user.email.trim() === '') {
//       newErrors.push({
//         id: 'email',
//         text: '',
//       });
//     } else if (formData.user.email.includes('--')) {
//       newErrors.push({
//         id: 'email',
//         text: errorSymbol + ': подряд два дефиса',
//       });
//     } else if (
//       formData.user.email.includes('——') ||
//       formData.user.email.includes('––')
//     ) {
//       newErrors.push({
//         id: 'email',
//         text: errorSymbol + ': подряд два тире',
//       });
//     } else if (formData.user.email.includes('..')) {
//       newErrors.push({
//         id: 'email',
//         text: errorSymbol + ': подряд две точки',
//       });
//     } else if (formData.user.email.includes('__')) {
//       newErrors.push({
//         id: 'email',
//         text: errorSymbol + ': подряд два __',
//       });
//     } else if (!regexEmail.test(formData.user.email)) {
//       newErrors.push({
//         id: 'email',
//         text: errorEmailFormat,
//       });
//     }
//     if (formData.user.email.length < 6) {
//       newErrors.push({
//         id: 'email',
//         text: errorMinSymbols(6),
//       });
//     }
//     if (formData.user.email.length > 254) {
//       newErrors.push({
//         id: 'email',
//         text: errorMaxSymbols(254),
//       });
//     }
//     //phone
//     if (formData.user.phone === null) {
//       newErrors.push({
//         id: 'phone',
//         text: '',
//       });
//     } else if (formData.user.phone.trim() === '') {
//       newErrors.push({
//         id: 'phone',
//         text: '',
//       });
//     }
//     if (formData.user.phone.length < 18) {
//       newErrors.push({
//         id: 'phone',
//         text: errorMinSymbols(11),
//       });
//     } else if (formData.user.phone.length > 18) {
//       newErrors.push({
//         id: 'phone',
//         text: errorMaxSymbols(11),
//       });
//     }
//     if (!regexPhone.test(formData.user.phone)) {
//       newErrors.push({
//         id: 'phone',
//         text: errorPhoneFormat,
//       });
//     }

//     setErrors(newErrors);
//     return newErrors.length === 0;
//   };
//   const getErrorClass = (fieldId) => {
//     return errors.some((error) => error.id === fieldId)
//       ? styles.errorInput
//       : '';
//   };
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (validateForm()) {
//       setIsSaving(true);

//       await new Promise((resolve) => setTimeout(resolve, 1000));
//       setIsSaving(false);
//       setShowNotification(true);
//       // dispatch(updatePageApplicant({ pageIndex: 0, data: formData }));
//       dispatch(
//         patchApplicantData({
//           user_id: useUserId('access_token'),
//           data: formData,
//         })
//       );
//       dispatch(
//         updateAccountUser({
//           user: applicant,
//           data: formData,
//         })
//       );
//     }
//   };
//   useEffect(() => {
//     console.log(formData, errors);
//   }, [formData]);

//   return (
//     <div className={styles.container}>
//       {showNotification && (
//         <div className={styles.notification}>
//           <Notification
//             text="Изменения сохранены"
//             onClose={() => setShowNotification(false)}
//           />
//         </div>
//       )}
//       <div onSubmit={handleSubmit} className={`${styles.form}`} role="form">
//         <div className={styles.formCard}>
//           <div className={styles.formGroup}>
//             <FormInput
//               label="Имя"
//               type="text"
//               id="first_name"
//               inputName="first_name"
//               value={formData.first_name}
//               onChange={handleChange}
//               className={getErrorClass('first_name')}
//             />
//             {errors.find((error) => error.id === 'first_name') && (
//               <ErrorMessage
//                 text={errors.find((error) => error.id === 'first_name').text}
//               />
//             )}
//           </div>
//           <div className={styles.formGroup}>
//             <FormInput
//               id="last_name"
//               label="Фамилия"
//               type="text"
//               inputName="last_name"
//               value={formData.last_name}
//               onChange={handleChange}
//               className={getErrorClass('last_name')}
//             />
//             {errors.find((error) => error.id === 'last_name') && (
//               <ErrorMessage
//                 text={errors.find((error) => error.id === 'last_name').text}
//               />
//             )}
//           </div>
//           <div className={styles.formGroup}>
//             <FormInput
//               className={getErrorClass('email')}
//               type="email"
//               value={formData.user.email}
//               onChange={handleChange}
//               placeholder="example@gmail.com"
//               id="email"
//               label="Email"
//               inputName="email"
//             />
//             {errors.email && (
//               <ErrorMessage
//                 text={errors.email === errorEmpty ? '' : errors.email}
//               />
//             )}
//           </div>
//           <div className={styles.formGroup}>
//             <FormInput
//               id="phone"
//               label="Номер телефона"
//               type="tel"
//               inputName="phone"
//               placeholder="+7 (777) 777 77 77"
//               value={formData.user.phone}
//               onChange={handleChange}
//               className={getErrorClass('phone')}
//             />
//             {errors.find((error) => error.id === 'phone') && (
//               <ErrorMessage
//                 text={errors.find((error) => error.id === 'phone').text}
//               />
//             )}
//           </div>
//         </div>
//         <button
//           type="button"
//           onClick={handleSubmit}
//           className={styles.button}
//           disabled={isSaving}
//         >
//           {'Сохранить'}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default About;
