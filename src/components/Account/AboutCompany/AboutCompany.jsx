"use client";
import styles from "@/components/Account/AboutCompany/AboutCompany.module.scss";
import ErrorMessage from "@/components/UI/ErrorMessage/ErrorMessage";
import FormAddress from "@/components/UI/Form/FormAddress/FormAddress";
import FormAvatar from "@/components/UI/Form/FormAvatar/FormAvatar";
import FormInput from "@/components/UI/Form/FormInput/FormInput";
import Notification from "@/components/UI/Notification/Notification";
import { toUnicode } from 'punycode/';
import {
	errorEmailFormat,
	errorEmpty,
	errorMaxSymbols,
	errorMinSymbols,
	errorPhoneFormat,
	errorSymbol,
	errorInnFormat,
	errorUrlFormat,
	errorSymbolinCompanyName
} from "@/error";
import { useUserId } from "@/hooks/useUserId";
import {
	regexEmail,
	regexPhone,
	regexLetterNumberInCompanyName,
	regexINN,
	regexUrl,
} from "@/regex";
import {
	patchEmployerData,
	updateAccountUser,
} from "@/store/API/accountUserSlice";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useFormateINN } from "@/hooks/useFormateINN";

import FormText from "@/components/UI/Form/FormText/FormText";
import { getServerPhoneError } from "@/helpers/getServerPhoneError";

import {
	useDivideIntoInputText,
	useDivideIntoParagraphs,
} from "@/hooks/useDivideIntoParagraphs";
import { normalizeFormText } from "@/utils/normalizeFormText";
import { normalizeTelForSubmit } from "@/helpers/formatNumberInput";
import { saveCompanyTempForm, clearCompanyTempForm } from "@/store/tempCompanyFormSlice";

const AboutCompany = () => {
	const dispatch = useDispatch();
	const accountUserData = useSelector((state) => state.accountUser.employer);
	const tempForm = useSelector(state => state.tempCompanyForm);
	const accountPatchErrors = useSelector((state) => state.accountUser.responseErrors);
	const [showNotification, setShowNotification] = useState(false);
	const [isSaving, setIsSaving] = useState(false);
	const [errors, setErrors] = useState({
		tux_number: "",
		email: "",
		phone: "",
		company_name: "",
		legal_address: "",
		url: "",
		description: "",
	});
	const [showErrors, setShowErrors] = useState(false);
	const [serverErrors, setServerErrors] = useState({ phone: "" });
	
	const [formData, setFormData] = useState({
		company_name: accountUserData.company_name || null,
		tux_number: accountUserData.tux_number || null,
		logo: accountUserData.logo || null,
		legal_address: accountUserData.legal_address || null,
		url: accountUserData.url || null,
		description: useDivideIntoInputText(accountUserData.description) || "",
		user: {
			email: accountUserData.user.email || null,
			phone: accountUserData.user.phone || null,
		},
	});

	useEffect(() => {
		if (accountPatchErrors && accountPatchErrors[0]) {
			const msg = getServerPhoneError(accountPatchErrors[0]);
			if (msg) {
				setServerErrors(prev => ({ ...prev, phone: msg }));
				setShowErrors(true);
			}
		}
	}, [accountPatchErrors]);

	useEffect(() => {
		if (tempForm && Object.values(tempForm).some(v => v !== "" && v !== null)) {
			setFormData(prev => ({
				...prev,               
				...tempForm,         
			}));
		} else if (accountUserData) {
				setFormData({
					company_name: accountUserData.company_name ?? "",
					tux_number: accountUserData.tux_number ?? "",
					logo: accountUserData.logo ?? "",
					legal_address: accountUserData.legal_address ?? "",
					url: accountUserData.url ?? "",
					description: useDivideIntoInputText(accountUserData.description) ?? "",
					user: {
						email: accountUserData.user.email ?? "",
						phone: accountUserData.user.phone ?? "",
					},
				});
		}
	}, [accountUserData,  tempForm]);

	useEffect(() => {
		return () => {
			dispatch(clearCompanyTempForm());
		};
	}, [dispatch]);

	const phoneErrorToShow = serverErrors.phone || (showErrors ? errors.phone : "");

	const handleChange = (e) => {
		let value = e.target.value;
		const name = e.target.name;
		setErrors((prevErrors) => ({
			...prevErrors,
			[name]: "",
		}));
		setServerErrors(prev => ({
			...prev,
			[name]: "",
		}));
		if (name === "email") {
			value = value.trim();
		}
		if (name === "company_name") {
			let updatedValue = value
				.replace(/\s{2,}/g, "  ")
				.replace(/^\s+|\s+$/g, " ");
			if (updatedValue.length > 0) {
				value = updatedValue[0].toUpperCase() + updatedValue.slice(1);
			}
		}
		if (name === "description") {
			value = value.replace(/\s{2,}/g, " ");
			if (value.startsWith(" ")) {
				value = value.slice(1);
			}
			if (value.length > 0) {
				value = value[0].toUpperCase() + value.slice(1);
			}
		}
		setFormData((prevData) => {
			if (name === "email" || name === "phone") {
				return {
					...prevData,
					user: {
						...prevData.user,
						[name]: value,
					},
				};
			}
			return {
				...prevData,
				[name]: value,
			};
		});
	};

	const handleLogoChange = (imageData) => {
		setFormData((prevData) => {
			return {
				...prevData,
				logo: imageData,
			};
		});
	};

	const validateForm = () => {
		const normalizedData = normalizeFormText(formData);
		const newErrors = {
			company_name: !normalizedData.company_name
				? errorEmpty
				: !regexLetterNumberInCompanyName.test(normalizedData.company_name)
					? errorSymbolinCompanyName
					: normalizedData.company_name.startsWith("-") ||
						normalizedData.company_name.endsWith("-") ||
						normalizedData.company_name.startsWith("—") ||
						normalizedData.company_name.endsWith("—")
						? errorSymbol + ": дефис в начале или конце"
						: normalizedData.company_name.length > 100
							? errorMaxSymbols(100)
							: "",
			tux_number: !normalizedData.tux_number
				? errorEmpty
				: !regexINN.test(normalizedData.tux_number)
					? errorInnFormat
					: normalizedData.tux_number.length < 10
						? errorMinSymbols(10)
						: normalizedData.tux_number.length > 12
							? errorMaxSymbols(12)
							: normalizedData.tux_number.length !== 10 && normalizedData.tux_number.length !== 12
								? errorInnFormat
								: "",
			legal_address:
				!normalizedData.legal_address || normalizedData.legal_address === ""
					? errorEmpty
					: "",
			url: !normalizedData.url
				? ""
				: !regexUrl.test(normalizedData.url)
					? errorUrlFormat
					: "",
			email: !normalizedData.user.email
				? errorEmpty
				: normalizedData.user.email.includes("--")
					? errorSymbol + ": подряд два дефиса"
					: normalizedData.user.email.includes("——")
						? errorSymbol + ": подряд два тире"
						: normalizedData.user.email.includes("––")
							? errorSymbol + ": подряд два тире"
							: normalizedData.user.email.includes("__")
								? errorSymbol + ": подряд два __"
								: normalizedData.user.email.includes("..")
									? errorSymbol + ": подряд две точки"
									: !regexEmail.test(normalizedData.user.email)
										? errorEmailFormat
										: normalizedData.user.email.length < 6
											? errorMinSymbols(6)
											: normalizedData.user.email.length > 254
												? errorMaxSymbols(254)
												: "",
			phone: !normalizedData.user.phone
				? errorEmpty
				: !regexPhone.test(normalizedData.user.phone)
					? errorPhoneFormat
					: "",
			description: !normalizedData.description
				? errorEmpty
				: normalizedData.description.length < 50
					? errorMinSymbols(50)
					: normalizedData.description.length > 3000
						? errorMaxSymbols(3000)
						: "",
		};

		setErrors(newErrors);

		return Object.values(newErrors).some((error) => error !== "");
	};

	const handleFormSubmit = async (e) => {
		e.preventDefault();
		setShowErrors(true);
		if (!validateForm()) {
			setIsSaving(true);
			const normalizedData = normalizeFormText(formData);
			const normalizedTel = normalizeTelForSubmit(normalizedData.user.phone);
			try {
				await dispatch(
					patchEmployerData({
						user_id: useUserId("access_token"),
						data: {
							company_name: normalizedData.company_name,
							tux_number: normalizedData.tux_number,
							logo: normalizedData.logo,
							legal_address: normalizedData.legal_address,
							url: normalizedData.url,
							description: useDivideIntoParagraphs(normalizedData.description.trim()),
							user: {
								email: normalizedData.user.email,
								phone: normalizedTel,
							},
						},
						logo: normalizedData.logo,
					})
				).unwrap();
				dispatch(
					updateAccountUser({
						user: "employer",
						data: normalizedData,
					})
				);
				dispatch(clearCompanyTempForm());
				setShowNotification(true);
			}
			catch (error) {
				const errorMsg = getServerPhoneError(error);
				dispatch(saveCompanyTempForm({
							company_name: formData.company_name,
							legal_address: formData.legal_address,
							url: formData.url,
							description: formData.description,
				}));
				setServerErrors((prevErrors) => ({
					...prevErrors,
					phone: errorMsg,
				}));
				setShowErrors(true);
			} finally {
				setIsSaving(false);
			}
		}
	};

	return (
		<div className={styles.modalContent}>
			{showNotification && (
				<div className={styles.notification}>
					<Notification
						text='Изменения сохранены'
						onClose={() => setShowNotification(false)}
					/>
				</div>
			)}
			<div
				role='form'
				// onSubmit={handleFormSubmit}
				className={styles.formModal}
				noValidate
			>
				<div className={styles.formContainer}>
					<div className={styles.formFields}>
						<div className={styles.formGroup}>
							<FormInput
								className={`${styles.formInput} ${showErrors && errors.company_name ? styles.errorBorder : ""
									}`}
								value={formData.company_name}
								onChange={handleChange}
								id='company_name'
								label='Название компании'
								type='text'
								inputName='company_name'
							/>
							{showErrors && errors.company_name && (
								<ErrorMessage
									text={
										errors.company_name === errorEmpty
											? ""
											: errors.company_name
									}
								/>
							)}
						</div>
						<div className={styles.formGroup}>
							<FormInput
								className={`${styles.formInput} ${showErrors && errors.url ? styles.errorBorder : ""
									}`}
								id='tux_number'
								label='ИНН компании'
								type='text'
								disabled={true}
								inputName='tux_number'
								value={useFormateINN(formData.tux_number)}
								onChange={handleChange}
							/>

							{showErrors && errors.tux_number && (
								<ErrorMessage
									text={
										errors.tux_number === errorEmpty ? "" : errors.tux_number
									}
								/>
							)}
						</div>
						<div className={styles.addressForm}>
							<div className={styles.formGroup}>
								<FormAddress
									id='legal_address'
									onChange={(value) => {
										setFormData((prevData) => {
											return {
												...prevData,
												legal_address: value,
											};
										});
										setErrors((prevErrors) => ({
											...prevErrors,
											legal_address: "",
										}));
									}}
									selectedInfo={tempForm?.legal_address || formData.legal_address}
									className={
										showErrors && errors.legal_address ? styles.errorBorder : ""
									}
								/>
							</div>
							{showErrors && errors.legal_address && (
								<ErrorMessage
									text={
										errors.legal_address === errorEmpty
											? ""
											: errors.legal_address
									}
								/>
							)}
						</div>
						<div className={styles.formGroup}>
							<FormInput
								className={`${styles.formInput} ${showErrors && errors.url ? styles.errorBorder : ""
									}`}
								value={formData.url}
								onChange={handleChange}
								id='url'
								label='Сайт компании'
								type='url'
								inputName='url'
							/>
							{showErrors && errors.url && (
								<ErrorMessage
									text={errors.url === errorEmpty ? "" : errors.url}
								/>
							)}
						</div>
						<div className={styles.formGroup}>
							<FormInput
								className={`${styles.formInput} ${showErrors && errors.email ? styles.errorBorder : ""
									}`}
								type='email'
								value={formData.user.email ? toUnicode(formData.user.email) : ''}
								onChange={handleChange}
								placeholder='example@gmail.com'
								id='email'
								label='Email'
								disabled={true}
								inputName='email'
							/>
							{showErrors && errors.email && (
								<ErrorMessage
									text={errors.email === errorEmpty ? "" : errors.email}
								/>
							)}
						</div>
						<div className={styles.formGroup}>
							<FormInput
								id='phone'
								label='Номер телефона'
								type='tel'
								inputName='phone'
								placeholder='+7 (777) 777 77 77'
								value={formData.user.phone}
								onChange={handleChange}
								className={`${styles.formInput} ${phoneErrorToShow ? styles.errorBorder : ""
									}`}
							/>
							{phoneErrorToShow && (
								<ErrorMessage
									text={phoneErrorToShow}
								/>
							)}
						</div>
						<div className={styles.formGroup}>
							<FormText
								className={`${styles.formInputDescription}  ${showErrors && errors.description ? styles.errorBorder : ""
									}`}
								onChange={handleChange}
								rows={7}
								name='description'
								value={useDivideIntoInputText(formData.description)}
								// value={formData.description}
								id='description'
								label='Описание компании'
								inputName='description'
							/>
							{showErrors && errors.description && (
								<ErrorMessage
									text={
										errors.description === errorEmpty ? "" : errors.description
									}
									noimg={true}
								/>
							)}
						</div>
					</div>
					<div className={styles.logoContainer}>
						<FormAvatar
							id='applicantPhoto'
							nameFile='applicantPhoto'
							accept='.jpg, .jpeg, .png, .bmp'
							onImageChange={handleLogoChange}
							employerAvatar={true}
							storeImage={formData.logo}
						/>
					</div>
				</div>

				<div className={styles.formActions}>
					<button
						type='submit'
						className={styles.nextButton}
						onClick={handleFormSubmit}
						disabled={isSaving}
					>
						Сохранить
					</button>
				</div>
			</div>
		</div>
	);
};

export default AboutCompany;