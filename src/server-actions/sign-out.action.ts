'use server'
import { cookies } from 'next/headers'
import { ACCESS_TOKEN, REFRESH_TOKEN, SESSION } from '@constans'

export const signOut = async (): Promise<{ success: boolean }> => {
	const cookie = await cookies()
	cookie.delete(ACCESS_TOKEN).delete(REFRESH_TOKEN).delete(SESSION)
	return { success: true }
}
