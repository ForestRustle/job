import { betterAuth } from 'better-auth'
import { nextCookies } from 'better-auth/next-js'

export const auth = betterAuth({
	emailAndPassword: { enabled: true },

	advanced: {
		cookies: {
			accessToken: {
				name: 'accessToken',
				attributes: { httpOnly: true, secure: false },
			},
		},
	},
	plugins: [nextCookies()],
})
