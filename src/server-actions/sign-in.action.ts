'use server'
import axios from 'axios'
import { SignInFormData } from '@inputConfigs'
import { ISession } from '@interfaces'
import { redirect } from 'next/navigation'
import { setSession } from './set-session'

export const login = async (data: SignInFormData) => {
	const {
		data: { session, refresh, access },
	} = await axios
		.post<{
			access: string
			refresh: string
			session: ISession
		}>('http://localhost:3000/api/auth/sign-in', data)
		.catch(err => {
			throw new Error(err.message)
		})
	await setSession(access, refresh, session)
	redirect('/account/applicant')
}
