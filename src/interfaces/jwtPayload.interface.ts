export interface JwtPayload {
	token_type: 'access' | 'refresh'
	exp: number
	iat: number
	jti: string
	user_id: string
}
