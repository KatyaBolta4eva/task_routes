import { useNavigate } from 'react-router-dom';
import styles from './NotFound.module.css';

export const NotFoundTask = () => {
	const navigate = useNavigate();

	return (
		<div className={styles.notFound}>
			<h1>Задача не найдена</h1>
			<button className={styles.button} onClick={() => navigate('/')}>
				Назад к списку задач
			</button>
		</div>
	);
};
