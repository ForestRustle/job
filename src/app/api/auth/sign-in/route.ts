import { SignInFormData } from '@inputConfigs'
import axios from 'axios'
import { IApplicant, ISession, JwtPayload } from '@interfaces'
import { decodeJwt } from 'jose'
import { NextRequest, NextResponse } from 'next/server'

export const POST = async (request: NextRequest) => {
	try {
		const data: SignInFormData = await request.json()
		const host = 'https://api.test.job.akatosphere.ru'

		// 1. Отправляем запрос на авторизацию
		const res = await axios.post<{
			access: string
			refresh: string
		}>(`${host}/login/`, data)

		let payload: JwtPayload

		// 2. Декодируем JWT
		try {
			payload = decodeJwt(res.data.access)
		} catch (err) {
			return NextResponse.json(
				{ message: 'Не удалось декодировать JWT-токен' },
				{ status: 400 },
			)
		}

		// 3. Получаем данные пользователя
		const userRes = await axios.get<IApplicant>(
			`https://api.test.job.akatosphere.ru/applicant/${payload.user_id}`,
			{ headers: { Authorization: `Bearer ${res.data.access}` } },
		)

		const session: ISession = {
			id: payload.user_id,
			email: userRes.data.user.email,
			role: 'Applicant',
		}

		// 4. Возвращаем успешный ответ
		return NextResponse.json({
			access: res.data.access,
			refresh: res.data.refresh,
			session,
		})
	} catch (error) {
		// 5. Обрабатываем все ошибки
		if (axios.isAxiosError(error)) {
			if (error.response?.status === 401) {
				return NextResponse.json(
					{ message: 'Проверьте логин или пароль' },
					{ status: 401 },
				)
			}
			return NextResponse.json(
				{ message: error.response?.data?.message || 'Ошибка сервера' },
				{ status: error.response?.status || 500 },
			)
		}

		return NextResponse.json(
			{ message: 'Произошла непредвиденная ошибка' },
			{ status: 500 },
		)
	}
}
