'use server'
import { cookies } from 'next/headers'
import { ISession, JwtPayload } from '@interfaces'
import { ACCESS_TOKEN, REFRESH_TOKEN, SESSION } from '@constans'
import { decodeJwt } from 'jose'

export const setSession = async (
	access: string,
	refresh: string,
	session: ISession,
): Promise<ISession | null> => {
	const cookie = await cookies()
	let payload: JwtPayload
	let payloadRefresh: JwtPayload
	try {
		payload = decodeJwt(access)
		payloadRefresh = decodeJwt(refresh)
	} catch (err) {
		throw new Error('Не удалось декодировать JWT-токен')
	}
	cookie.set(ACCESS_TOKEN, access, {
		httpOnly: true,
		secure: process.env.NODE_ENV === 'production',
		sameSite: 'lax',
		expires: new Date(payload.exp * 1000),
	})
	cookie.set(REFRESH_TOKEN, refresh, {
		httpOnly: true,
		secure: process.env.NODE_ENV === 'production',
		sameSite: 'lax',
		expires: new Date(payloadRefresh.exp * 1000),
	})
	cookie.set(SESSION, JSON.stringify(session), {
		httpOnly: true,
		secure: process.env.NODE_ENV === 'production',
		sameSite: 'lax',
		expires: new Date(payloadRefresh.exp * 1000),
	})
	return
}
