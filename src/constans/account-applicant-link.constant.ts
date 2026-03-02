import { ILink } from '@interfaces'

export const accountApplicantLinkConstant: ILink[] = [
	{
		title: 'О себе',
		subtitle: 'Личная информация, контакты',
		link: '/account/applicant/about',
	},
	{
		title: 'Мои Резюме',
		subtitle: 'Резюме и редактирование',
		link: '/account/applicant/resume',
	},
	{
		title: 'Безопасность',
		subtitle: 'Смена пароля',
		link: '/account/applicant/resetpassword',
	},
	{
		title: 'Поддержка',
		subtitle: 'Вопрос или предложение',
		link: '/account/applicant/support',
	},
]
