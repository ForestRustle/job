export interface IApplicant {
	first_name: string
	last_name: string
	user: IUser
	resume_ids: number[]
}

interface IUser {
	email: string
	phone: string
}
