import './globals.scss'
import { Header } from '@components'
import { LoginButton } from '@components/Header/LoginButton/LoginButton'
import { session } from '@serverActions'
import { Icons } from '@components/Header/Icons/Icons'

export const metadata = {
	title: 'Сервис поиска работы Альфа',
	description: '',
}

const RootLayout = async ({ children }: { children: React.ReactNode }) => {
	const _session = await session()
	return (
		<html lang='ru'>
			<body>
				<div className='app'>
					<Header>
						{_session?.role === 'Applicant' ? <Icons /> : <LoginButton />}
					</Header>
					{children}
				</div>
				{/*<Footer />*/}
			</body>
		</html>
	)
}
export default RootLayout
