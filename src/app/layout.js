import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import './globals.scss';

export const metadata = {
    title: 'Сервис поиска работы Альфа',
    description: '',
};

export default function RootLayout({ children }) {
    return (
        <html lang="ru">
            <body>
                <Header />
                {children}
                <Footer />
            </body>
        </html>
    );
}
