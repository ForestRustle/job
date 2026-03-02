'use server'
import { cookies } from 'next/headers'
import { ISession, JwtPayload } from '@interfaces'
import { ACCESS_TOKEN, REFRESH_TOKEN, SESSION } from '@constans'
import { decodeJwt } from 'jose'

export const session = async (): Promise<ISession | null> => {
	const cookie = await cookies()
	const access = cookie.get(ACCESS_TOKEN)?.value
	const refresh = cookie.get(REFRESH_TOKEN)?.value
	if (!access && !refresh) {
		return null
	}
	const _session = cookie.get(SESSION)?.value
	if (!_session) return null
	try {
		const session: ISession = JSON.parse(_session)
		const payload: JwtPayload = decodeJwt(refresh)
		if (payload.user_id === session.id) return session
	} catch (err) {
		throw new Error(err)
	}
}
