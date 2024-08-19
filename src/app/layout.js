import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import './globals.scss';
import ProviderRedux from '@/store/provider';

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
                        <Footer />
                    </div>
                </ProviderRedux>
            </body>
        </html>
    );
}
