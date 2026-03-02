import { MiddlewareConfig, NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { session } from '@serverActions'
import { ISession } from '@interfaces'
import { SESSION } from '@constans'

export async function proxy(request: NextRequest) {
	const _session: ISession | null = await session()
	const cookie = await cookies()
	if (!_session) {
		cookie.delete(SESSION)
		const loginUrl = new URL('/', request.url)
		return NextResponse.redirect(loginUrl)
	}
	const path = request.nextUrl.pathname
	if (
		_session.role === 'Applicant' &&
		!path.startsWith('/account/applicant/') &&
		path !== '/account/applicant'
	) {
		const applicantUrl = new URL('/account/applicant', request.url)
		return NextResponse.redirect(applicantUrl)
	}
	return NextResponse.next()
}

export const config: MiddlewareConfig = {
	matcher: ['/account/:path*'],
}
