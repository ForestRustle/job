import styles from './page.module.scss'
import axios from 'axios'

export default async function Home() {
	const isMobile = await axios.get<{ isMobile: boolean }>(
		'http://localhost:3000/api/device',
	)
	console.log(isMobile.data)

	// useEffect(() => {
	//   router.push('/vacancies');
	//   if (useCookie('user_mode') === 'employer') {
	//     router.push('/resumes');
	//   }
	// }, []);

	return <main className={styles.main}>{/*<UserMode />*/}</main>
}
