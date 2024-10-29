'use client';
import { Provider } from 'react-redux';
import { store } from './store';
import TokenRefresh from '@/auth/TokenRefresh';

const ProviderRedux = ({ children }) => {
  return (
    <Provider store={store}>
      {children}
      <TokenRefresh />
    </Provider>
  );
};
export default ProviderRedux;
