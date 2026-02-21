import { NextRequest, NextResponse } from 'next/server'

export async function GET(
	request: NextRequest,
): Promise<NextResponse<{ isMobile: boolean }>> {
	const userAgent = request.headers.get('user-agent') || ''
	const isMobile =
		/mobile|android|iphone|ipad|blackberry|iemobile|opera mini/i.test(userAgent)

	return NextResponse.json({ isMobile })
}
