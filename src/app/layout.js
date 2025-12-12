import Footer from '@/components/Footer/Footer';
// import Header from '@/components/Header/Header';
import ProviderRedux from '@/store/provider';
import './globals.scss';
import dynamic from 'next/dynamic'
const Header = dynamic(() =>import('@/components/Header/Header'),{ssr: false})
export const metadata = {
  title: 'Сервис поиска работы Альфа',
  description: '',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <ProviderRedux>
          <div className="app">
            <Header />
            {children}
          </div>
          <Footer />
        </ProviderRedux>
      </body>
    </html>
  );
}
