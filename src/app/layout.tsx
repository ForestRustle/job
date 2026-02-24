import './globals.scss'
import { Header } from '@components'

export const metadata = {
	title: 'Сервис поиска работы Альфа',
	description: '',
}

const RootLayout = ({ children }: { children: React.ReactNode }) => {
	return (
		<html lang='ru'>
			<body>
				<div className='app'>
					<Header />
					{children}
				</div>
				{/*<Footer />*/}
			</body>
		</html>
	)
}
export default RootLayout
