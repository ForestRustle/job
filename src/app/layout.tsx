import './globals.scss'
import { Footer, Header, Icons, LoginButton, MyResumeButton } from '@components'
import { session } from '@serverActions'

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
						{_session?.role === 'Applicant' && <MyResumeButton />}
						{_session?.role === 'Applicant' ? <Icons /> : <LoginButton />}
					</Header>
					{children}
				</div>
				<Footer />
			</body>
		</html>
	)
}
export default RootLayout
