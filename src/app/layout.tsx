import './globals.scss'
import Header from '../components/Header/Header'

export const metadata = {
	title: 'Сервис поиска работы Альфа',
	description: '',
}

export default function RootLayout({ children }) {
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
