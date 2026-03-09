'use server'
import axios from 'axios'
import { SignInFormData } from '@inputConfigs'
import { ISession } from '@interfaces'
import { setSession } from './set-session'

export const login = async (
	data: SignInFormData,
): Promise<{ id: string; email: string; role: 'Applicant' | 'Employer' }> => {
	try {
		const {
			data: { session, refresh, access },
		} = await axios.post<{
			access: string
			refresh: string
			session: ISession
		}>('http://localhost:3000/api/auth/sign-in', data)
		await setSession(access, refresh, session)
		return { id: session.id, email: session.email, role: session.role }
	} catch (error) {
		if (axios.isAxiosError(error)) {
			const status = error.response?.status
			const message = error.response?.data?.message || error.message
			console.error('Login error:', { status, message })
			throw new Error(`Ошибка авторизации: ${message} (код ${status})`)
		}
		console.error('Unexpected login error:', error)
		throw new Error('Произошла непредвиденная ошибка при авторизации')
	}
}
