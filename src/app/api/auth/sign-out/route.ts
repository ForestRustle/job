import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { ACCESS_TOKEN, REFRESH_TOKEN, SESSION } from '@constans'

export const POST = async () => {
	const cookie = await cookies()
	cookie.delete(ACCESS_TOKEN)
	cookie.delete(REFRESH_TOKEN)
	cookie.delete(SESSION)
	return NextResponse.next()
}
