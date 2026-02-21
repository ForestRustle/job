'use client'
import { Provider } from 'react-redux'
import { store } from './store'

const ProviderRedux = ({ children }) => {
	return (
		<Provider store={store}>
			{children}
			{/*<CookieNoticeContainer />*/}
			{/*<TokenRefresh />*/}
			{/*<UserMode />*/}
		</Provider>
	)
}
export default ProviderRedux
