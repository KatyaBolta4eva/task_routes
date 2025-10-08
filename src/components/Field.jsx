import { useRequestAddToDo } from '../hooks';
import styles from './Field.module.css';

export const Field = ({ value, setValue, refreshToDos, ...props }) => {
	const { isCreating, requestAddToDo } = useRequestAddToDo(
		value,
		setValue,
		refreshToDos,
	);
	const handleChange = ({ target }) => {
		setValue(target.value);
	};

	return (
		<div className={styles.fieldContainer}>
			<input
				className={styles.input}
				value={value}
				onChange={handleChange}
				{...props}
			/>
			<button
				className={styles.addButton}
				disabled={isCreating}
				onClick={requestAddToDo}
			>
				Добавить новую задачу
			</button>
		</div>
	);
};
