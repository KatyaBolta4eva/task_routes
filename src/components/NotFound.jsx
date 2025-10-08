import { useNavigate } from 'react-router-dom';
import styles from './NotFound.module.css';

export const NotFound = () => {
	const navigate = useNavigate();

	return (
		<div className={styles.notFound}>
			<h1>Страница не найдена</h1>
			<button className={styles.button} onClick={() => navigate('/')}>
				Назад к списку задач
			</button>
		</div>
	);
};
